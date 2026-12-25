"""Microsoft Intune through Microsoft Graph v1.0: managed devices, audit events."""
import time

import entra
import ta_common as tc

ADDON = "TA-microsoft_intune_for_splunk"
DEVICE_FIELDS = ["id", "deviceName", "userPrincipalName", "userDisplayName", "emailAddress", "managedDeviceOwnerType", "operatingSystem",
                 "osVersion", "complianceState", "jailBroken", "managementAgent", "managementState", "enrolledDateTime", "lastSyncDateTime",
                 "isEncrypted", "isSupervised", "model", "manufacturer", "serialNumber", "imei", "azureADDeviceId", "azureADRegistered",
                 "deviceEnrollmentType", "deviceRegistrationState", "wiFiMacAddress", "totalStorageSpaceInBytes", "freeStorageSpaceInBytes",
                 "partnerReportedThreatState", "autopilotEnrolled"]
OVERLAP = 900  # audit events can be published a few minutes late


def devices(graph, stale_days=30, now=None):
    now = now or time.time()
    out = []
    for page in graph.pages("/v1.0/deviceManagement/managedDevices", {"$select": ",".join(DEVICE_FIELDS), "$top": "1000"}):
        for d in page:
            last = d.get("lastSyncDateTime")
            try:
                idle = int((now - tc.parse_iso(last)) // 86400) if last and not last.startswith("0001") else None
            except ValueError:
                idle = None
            d["days_since_sync"] = idle
            d["stale"] = idle is None or idle >= stale_days
            d["record_type"] = "managed_device"
            out.append(d)
    return out


def audit_events(graph, state, start_hours, now=None):
    """Return (events, state); state = {"last": iso, "ids": [ids seen in the overlap window]}."""
    now = now or time.time()
    state = state or {}
    last = state.get("last")
    since = (tc.parse_iso(last) - OVERLAP) if last else now - start_hours * 3600
    seen = set(state.get("ids") or [])
    flt = "activityDateTime gt {}".format(entra.odata_time(since))
    rows = graph.list("/v1.0/deviceManagement/auditEvents", {"$filter": flt})
    new = sorted([r for r in rows if r.get("id") not in seen], key=lambda r: (r.get("activityDateTime") or "", r.get("id") or ""))
    if not rows:
        return [], state or {"last": entra.odata_time(since + OVERLAP) if not last else last, "ids": []}
    newest = max(r.get("activityDateTime") or "" for r in rows)
    cutoff = tc.parse_iso(newest) - OVERLAP
    keep = sorted({r["id"] for r in rows if r.get("id") and tc.parse_iso(r["activityDateTime"]) >= cutoff} |
                  {i for i in seen if i in {r.get("id") for r in rows}})
    return new, {"last": newest, "ids": keep}
