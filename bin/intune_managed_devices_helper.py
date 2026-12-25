"""Intune managed devices -> intune:device (snapshot)."""
import json
import time

import import_declare_test  # noqa: F401
from splunklib import modularinput as smi

import entra
import intune_common as ic
import ta_common as tc

ADDON = ic.ADDON


def validate_input(definition):
    if not 1 <= int(definition.parameters.get("stale_days") or 30) <= 9999:
        raise ValueError("Stale after (days) must be between 1 and 9999.")


def stream_events(inputs, event_writer):
    for input_name, item in inputs.inputs.items():
        name = input_name.split("://")[-1]
        logger = tc.get_logger(ADDON, name)
        try:
            session_key = inputs.metadata["session_key"]
            tc.apply_log_level(logger, session_key, ADDON)
            account = tc.get_account(session_key, ADDON, item["account"])
            client = tc.HttpClient(proxy=tc.get_proxy(session_key, ADDON), logger=logger)
            now = time.time()
            rows = ic.devices(entra.Graph(client, account), int(item.get("stale_days") or 30), now)
            for d in rows:
                d["tenant_id"] = account["tenant_id"]
                event_writer.write_event(smi.Event(data=json.dumps(d, ensure_ascii=False, separators=(",", ":")), time="%.3f" % now,
                                                   index=item.get("index"), sourcetype="intune:device", source="intune:managedDevices:" + name))
            logger.info("input=%s devices=%s noncompliant=%s stale=%s", name, len(rows),
                        sum(1 for d in rows if d.get("complianceState") == "noncompliant"), sum(1 for d in rows if d["stale"]))
        except Exception:
            logger.exception("input=%s collection failed", name)
