#!/usr/bin/env bash
# Installs host scripts and systemd units from a reviewed release; never enables or starts timers.
set -euo pipefail
[[ $(id -u) == 0 ]] || { echo 'Run as root' >&2; exit 1; }
: "${1:?Path to the reviewed release directory}"
release=$(realpath "$1")
[[ "$release" == /opt/cardboarddex/releases/* ]] || { echo 'Invalid release path' >&2; exit 1; }
install -d -m 0755 /opt/cardboarddex/operations/scripts/lightsail
install -m 0755 "$release/scripts/lightsail/backup.py" "$release/scripts/lightsail/monitor_ingestion.py" /opt/cardboarddex/operations/scripts/lightsail/
install -m 0755 "$release/scripts/lightsail/refresh_live_stats.sh" /usr/local/sbin/cardboarddex-refresh-live-stats
install -m 0755 "$release/scripts/lightsail/refresh_market_snapshots.sh" /usr/local/sbin/cardboarddex-refresh-market-snapshots
install -m 0755 "$release/scripts/lightsail/cleanup_analytics.sh" /usr/local/sbin/cardboarddex-cleanup-analytics
install -m 0644 "$release"/deploy/lightsail/cardboarddex-{backup,ingestion-monitor,analytics-retention}.{service,timer} \
  "$release"/scripts/lightsail/cardboarddex-{live-stats,market-snapshots}.{service,timer} /etc/systemd/system/
systemctl daemon-reload
