"""Intune audit events -> intune:audit (incremental, overlap window de-duplicated by id)."""
import json

import import_declare_test  # noqa: F401
from splunklib import modularinput as smi

import entra
import intune_common as ic
import ta_common as tc

ADDON = ic.ADDON


def validate_input(definition):
    if not 1 <= int(definition.parameters.get("start_hours") or 24) <= 9999:
        raise ValueError("Initial lookback must be between 1 and 9999 hours.")


def stream_events(inputs, event_writer):
    for input_name, item in inputs.inputs.items():
        name = input_name.split("://")[-1]
        logger = tc.get_logger(ADDON, name)
        try:
            session_key = inputs.metadata["session_key"]
            tc.apply_log_level(logger, session_key, ADDON)
            account = tc.get_account(session_key, ADDON, item["account"])
            client = tc.HttpClient(proxy=tc.get_proxy(session_key, ADDON), logger=logger)
            ckpt = tc.Checkpoint(session_key, ADDON, "ta_intune_checkpoints")
            key = "audit_" + name
            events, state = ic.audit_events(entra.Graph(client, account), ckpt.get(key), int(item.get("start_hours") or 24))
            for ev in events:
                ev["tenant_id"] = account["tenant_id"]
                event_writer.write_event(smi.Event(data=json.dumps(ev, ensure_ascii=False, separators=(",", ":")),
                                                   time="%.3f" % tc.parse_iso(ev["activityDateTime"]), index=item.get("index"),
                                                   sourcetype="intune:audit", source="intune:auditEvents:" + name))
            ckpt.set(key, state)
            logger.info("input=%s audit_events=%s last=%s", name, len(events), state.get("last"))
        except Exception:
            logger.exception("input=%s collection failed", name)
