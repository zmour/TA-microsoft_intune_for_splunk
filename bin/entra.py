"""Microsoft Entra ID client credentials + Microsoft Graph paging (shared by the Microsoft add-ons)."""
import time
import urllib.parse

CLOUDS = {
    # name: (login authority, Microsoft Graph)
    "public": ("https://login.microsoftonline.com", "https://graph.microsoft.com"),
    "usgov": ("https://login.microsoftonline.us", "https://graph.microsoft.us"),
    "china": ("https://login.chinacloudapi.cn", "https://microsoftgraph.chinacloudapi.cn"),
}
CLOUD_OPTIONS = [("public", "Global (commercial, GCC)"), ("usgov", "US Government (GCC High, DoD)"),
                 ("china", "China (21Vianet)")]


def token(client, account, scope):
    """Access token for scope (e.g. https://graph.microsoft.com/.default)."""
    login = CLOUDS.get(account.get("cloud") or "public", CLOUDS["public"])[0]
    body = urllib.parse.urlencode({"grant_type": "client_credentials", "client_id": account["client_id"],
                                   "client_secret": account["client_secret"], "scope": scope})
    tok = client.json("POST", "{}/{}/oauth2/v2.0/token".format(login, account["tenant_id"]), data=body,
                      headers={"Content-Type": "application/x-www-form-urlencoded"})
    return tok["access_token"]


class Graph(object):
    def __init__(self, client, account):
        self.client = client
        self.base = CLOUDS.get(account.get("cloud") or "public", CLOUDS["public"])[1]
        self.headers = {"Authorization": "Bearer " + token(client, account, self.base + "/.default"),
                        "ConsistencyLevel": "eventual"}

    def get(self, path, params=None):
        url = path if path.startswith("http") else self.base + path
        return self.client.json("GET", url, headers=self.headers, params=params)

    def pages(self, path, params=None):
        """Yield every page's 'value' list, following @odata.nextLink."""
        body = self.get(path, params)
        yield body.get("value") or []
        while body.get("@odata.nextLink"):
            body = self.get(body["@odata.nextLink"])
            yield body.get("value") or []

    def list(self, path, params=None):
        out = []
        for page in self.pages(path, params):
            out.extend(page)
        return out


def odata_time(epoch):
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(epoch))
