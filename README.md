Microsoft Intune Add-on for Splunk

**Download:** [TA-microsoft_intune_for_splunk-1.2.0.tgz](https://github.com/zmour/TA-microsoft_intune_for_splunk/releases/latest)
==================================
Version 1.2.0 - Author: Ali Zemour (ali.zemour@gmail.com) - License: Apache 2.0

Collects Microsoft Intune data through Microsoft Graph v1.0:
  * Managed devices: inventory and compliance - device name, user, OS and version, compliance state,
    encryption, jailbreak/root, management agent, owner type (company/personal), enrollment and last
    check-in dates, days since check-in, stale flag, model, manufacturer, serial number, Entra device ID.
  * Audit events: who created, changed, assigned or deleted policies, apps, configurations, and which
    remote actions were run on devices (wipe, retire, sync...).

Compatibility: Splunk Enterprise and Splunk Cloud 9.0+, Python 3.9 to 3.13.

Where to install
  * Heavy forwarder / Inputs Data Manager / Splunk Cloud search head (Victoria): data collection
  * Search heads: props, eventtypes, tags

Setup
  1. Microsoft Entra ID > App registrations: register an application, create a client secret, add
     the Microsoft Graph APPLICATION permissions DeviceManagementManagedDevices.Read.All and
     DeviceManagementApps.Read.All (audit events), then grant admin consent.
  2. Configuration > Proxy (optional): http, socks4 or socks5 proxy used for every call.
  3. Configuration > Tenant: tenant ID, client ID, client secret (stored encrypted), national cloud.
  4. Inputs > Create New Input:
       Managed devices (hourly by default)   sourcetype intune:device   (snapshot)
       Audit events (every 5 minutes)        sourcetype intune:audit    (incremental)

How collection works
  * Devices: GET /deviceManagement/managedDevices with $select and paging; each run writes a snapshot
    (use | dedup id over the last run for the current state).
  * Audit events: $filter=activityDateTime gt <checkpoint - 15 min>; events already written in the
    15-minute overlap are skipped by id (KV Store collection ta_intune_checkpoints): late events are
    not lost and nothing is duplicated.
  * 429 and 5xx responses are retried with Retry-After.

CIM
  eventtype intune_audit_change -> change (user, src, object, object_category, action, status)
  eventtype intune_device -> inventory, system (dest, user, os, serial, vendor, model, compliance)

Example searches
  sourcetype=intune:device | dedup id | stats count by operatingSystem complianceState
  sourcetype=intune:device | dedup id | where stale="true" | table deviceName userPrincipalName lastSyncDateTime days_since_sync
  eventtype=intune_audit_change action=deleted | table _time user activity object object_category status

Troubleshooting
  index=_internal source=*ta_microsoft_intune_for_splunk_* (ERROR OR WARNING)
  403: missing Graph permission or admin consent.

Security: read-only Graph permissions; the client secret is stored encrypted and never logged.

Release notes
-------------
1.2.0
- New icon and logo.
- Proxy: if the proxy settings cannot be read, the collection now stops and logs the error instead of silently going out without the proxy.

## License

Apache-2.0. Bundled libraries keep their own license.

## Release notes 1.2.2

- Fixed: the bundled Python libraries now work with both Python 3.9 and Python 3.13. Version 1.2.0 failed to start on Python 3.9.
- Includes the fix of 1.2.1: the Managed devices input no longer asks Microsoft Graph for the property autopilotEnrolled.

## Screenshots

The values are samples.

![Inputs](.github/screenshots/1_inputs.png)

![New input](.github/screenshots/2_new_input.png)

![Account](.github/screenshots/3_account.png)

![New account](.github/screenshots/4_new_account.png)

![Proxy](.github/screenshots/5_proxy.png)
