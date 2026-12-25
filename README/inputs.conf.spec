[intune_managed_devices://<name>]
account = Account configured in Configuration > Account.
index = (Default: default)
interval = Time interval of the input, in seconds. (Default: 3600)
stale_days = Devices without check-in for this many days are flagged stale. (Default: 30)

[intune_audit_events://<name>]
account = Account configured in Configuration > Account.
index = (Default: default)
interval = Time interval of the input, in seconds. (Default: 300)
start_hours = On first run, collect audit events from the last N hours. (Default: 24)
