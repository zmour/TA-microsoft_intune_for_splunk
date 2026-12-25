"""Shared runtime helpers for the add-on: accounts, proxy, HTTP, checkpoints, logging.

Pure standard library + solnlib/splunklib shipped in ../lib. Python 3.7+.
"""
import json
import logging
import random
import ssl
import time
import urllib.error
import urllib.parse
import urllib.request

import import_declare_test  # noqa: F401  (puts ../lib on sys.path)
from solnlib import conf_manager, log
from solnlib.modular_input import checkpointer

TRUE_VALUES = ("1", "true", "yes", "y", "t", "on")
USER_AGENT = "splunk-addon/1.0 (+https://splunkbase.splunk.com)"


def is_true(value):
    return str(value).strip().lower() in TRUE_VALUES


def conf_prefix(addon):
    """UCC conf names use restRoot (add-on id with '-' -> '_'), lower case."""
    return addon.replace("-", "_").lower()


def get_logger(addon, name):
    return log.Logs().get_logger("{}_{}".format(conf_prefix(addon), name))


def apply_log_level(logger, session_key, addon):
    try:
        level = conf_manager.get_log_level(
            logger=logger, session_key=session_key, app_name=addon,
            conf_name="{}_settings".format(conf_prefix(addon)))
        logger.setLevel(level)
    except Exception:  # settings not saved yet: keep INFO
        logger.setLevel(logging.INFO)


def _stanza(session_key, addon, conf_name, stanza):
    cfm = conf_manager.ConfManager(
        session_key, addon,
        realm="__REST_CREDENTIAL__#{}#configs/conf-{}".format(addon, conf_name))
    return cfm.get_conf(conf_name).get(stanza)


def get_account(session_key, addon, name):
    """Account stanza with encrypted fields already decrypted by solnlib."""
    return _stanza(session_key, addon, "{}_account".format(conf_prefix(addon)), name)


def get_proxy(session_key, addon):
    """Proxy settings dict, or None when the proxy is not enabled."""
    try:
        proxy = _stanza(session_key, addon, "{}_settings".format(conf_prefix(addon)), "proxy")
    except (conf_manager.ConfStanzaNotExistException, conf_manager.ConfManagerException):
        return None  # Proxy tab never saved. Any other error is raised: never bypass a configured proxy.
    if not proxy or not is_true(proxy.get("proxy_enabled")) or not proxy.get("proxy_url"):
        return None
    return proxy


class HttpError(Exception):
    def __init__(self, status, url, body):
        self.status = status
        self.body = body
        # Never echo query strings: they may carry tokens.
        super(HttpError, self).__init__("HTTP {} on {}: {}".format(
            status, url.split("?")[0], (body or "")[:300]))


class HttpClient(object):
    """urllib client honouring the add-on proxy (http / socks4 / socks5) with retries."""

    def __init__(self, proxy=None, verify_ssl=True, timeout=60, retries=4, logger=None):
        self.timeout = timeout
        self.retries = retries
        self.logger = logger or logging.getLogger(__name__)
        ctx = ssl.create_default_context()
        if not verify_ssl:
            ctx.check_hostname = False
            ctx.verify_mode = ssl.CERT_NONE
        handlers = []
        ptype = (proxy or {}).get("proxy_type", "http") or "http"
        if proxy and ptype.startswith("socks"):
            import socks
            import sockshandler

            class _Socks(sockshandler.SocksiPyHandler):
                def https_open(self, req):  # pass our SSL context to HTTPS tunnels only
                    def build(host, port=None, timeout=0, **kwargs):
                        kwargs["context"] = ctx
                        return sockshandler.SocksiPyConnectionS(*self.args, host=host, port=port,
                                                                timeout=timeout, **kwargs)
                    return self.do_open(build, req)

            handlers.append(_Socks(
                socks.SOCKS5 if ptype == "socks5" else socks.SOCKS4,
                proxy["proxy_url"], int(proxy.get("proxy_port") or 1080),
                is_true(proxy.get("proxy_rdns")),
                proxy.get("proxy_username") or None, proxy.get("proxy_password") or None))
        else:
            handlers.append(urllib.request.HTTPSHandler(context=ctx))
            if proxy:
                auth = ""
                if proxy.get("proxy_username"):
                    auth = "{}:{}@".format(urllib.parse.quote(proxy["proxy_username"], safe=""),
                                           urllib.parse.quote(proxy.get("proxy_password") or "", safe=""))
                url = "http://{}{}:{}".format(auth, proxy["proxy_url"], proxy.get("proxy_port") or 8080)
                handlers.append(urllib.request.ProxyHandler({"http": url, "https": url}))
            else:
                handlers.append(urllib.request.ProxyHandler({}))
        self.opener = urllib.request.build_opener(*handlers)

    def request(self, method, url, headers=None, data=None, params=None):
        """Returns (status, headers_dict, bytes). Retries 429/5xx and network errors."""
        if params:
            url = url + ("&" if "?" in url else "?") + urllib.parse.urlencode(params, doseq=True)
        if isinstance(data, (dict, list)):
            data = json.dumps(data).encode("utf-8")
            headers = dict(headers or {}, **{"Content-Type": "application/json"})
        elif isinstance(data, str):
            data = data.encode("utf-8")
        hdrs = {"User-Agent": USER_AGENT, "Accept": "application/json"}
        hdrs.update(headers or {})
        attempt = 0
        while True:
            attempt += 1
            req = urllib.request.Request(url, data=data, headers=hdrs, method=method)
            try:
                resp = self.opener.open(req, timeout=self.timeout)
                return resp.status, dict(resp.headers.items()), resp.read()
            except urllib.error.HTTPError as e:
                body = e.read().decode("utf-8", "replace")
                if (e.code == 429 or e.code >= 500) and attempt <= self.retries:
                    self._sleep(attempt, e.headers.get("Retry-After"))
                    continue
                raise HttpError(e.code, url, body)
            except (urllib.error.URLError, OSError) as e:
                if attempt <= self.retries:
                    self.logger.warning("Network error on %s (attempt %s): %s", url.split("?")[0], attempt, e)
                    self._sleep(attempt, None)
                    continue
                raise

    def json(self, method, url, **kw):
        status, headers, body = self.request(method, url, **kw)
        return json.loads(body.decode("utf-8")) if body else {}

    def _sleep(self, attempt, retry_after):
        try:
            delay = float(retry_after)
        except (TypeError, ValueError):
            delay = min(60.0, (2 ** attempt) + random.random())
        time.sleep(min(delay, 120.0))


class Checkpoint(object):
    """KV Store checkpoint (works on Splunk Cloud and search head clusters)."""

    def __init__(self, session_key, addon, collection):
        self._ck = checkpointer.KVStoreCheckpointer(collection, session_key, addon)

    def get(self, key):
        return self._ck.get(key)

    def set(self, key, value):
        self._ck.update(key, value)


def iso_utc(epoch):
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(epoch))


def parse_iso(value):
    """Parse RFC3339 timestamps ('2024-01-01T10:00:00.123Z' or with offset) to epoch float."""
    from datetime import datetime, timezone
    v = value.strip().replace("Z", "+00:00")
    if "." in v:
        head, rest = v.split(".", 1)
        frac = ""
        tz = ""
        for i, ch in enumerate(rest):
            if not ch.isdigit():
                frac, tz = rest[:i], rest[i:]
                break
        else:
            frac = rest
        v = "{}.{}{}".format(head, (frac + "000000")[:6], tz)
    dt = datetime.fromisoformat(v)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.timestamp()
