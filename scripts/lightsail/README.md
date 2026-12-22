These scripts operate on production only when explicitly invoked with production configuration.

- For the capacity upgrade, use `provision.py --instance-only --apply` to reuse existing backup infrastructure. The initial October 13 restriction was lifted; `cardboarddex-1gb` is now production and `cardboarddex-recovered` is retained with application services stopped. Do not rerun provisioning for the completed migration.
- `provision.py`: preview AWS resources; `--apply` provisions the $7/month dual-stack 1 GB replacement `cardboarddex-1gb` and private backup bucket. It does not cut over production or delete the source. Secrets are written under ignored `.system_generated/lightsail/`, mode 0600, never printed. See [CONTEXT.md](../../CONTEXT.md) for the active release and rollback requirements.
- `bootstrap.sh`: root-only setup on a clean Ubuntu 24.04 AMD64 instance.
- `wait_for_ssm.sh`: fail deployment before SSH if the managed node stays offline; AWS API errors remain visible.
- `provision.py` waits up to 60 readiness polls (10 seconds apart) after accepted creation, verifies operation success and actual dual-stack 1 GB/40 GB hardware before reporting readiness or configuring backup resources. A timeout leaves the destination intact for inspection; never delete the source to retry.
- `ipv6_preflight.py --relay-url https://<relay-origin> [--url https://<image-origin/path>]`: run on the replacement host and inside its backend container. Forces IPv6, bypasses proxies, verifies TLS across HTTPS redirects, and reports transport separately from application success. Pass public URLs only. It sends no credentials and does not replace authenticated provider, registry-pull, S3 upload/restore, or Tunnel checks.
- `install_zram.sh` / `zram.sh`: install persistent compressed swap on the host without replacing its disk swap.
- `release.sh`: server-side deployment, used by `../deploy_to_lightsail.sh`; never migrates schemas. Waits up to 120 seconds for the exclusive deployment lock because the Live Comps maintenance timer also uses it in shared mode. On timeout, no services are changed. Inspect `sudo lslocks -o PID,COMMAND,MODE,PATH` and `systemctl status cardboarddex-live-stats.service` to identify contention; do not unlink an active lock file. The script explicitly unlocks on success, setup failure, and rollback. It re-checks the pause marker throughout, including rollback. Failed snapshot seeds print `Warning:` and do not roll back.
- `../deploy_to_lightsail.sh`: uploads the release and runs `release.sh`. It creates the pause marker first unless `PAUSE_INGESTION=false`.
- `install_host_ops.sh`: installs the backup, monitor and maintenance scripts and their systemd units. `release.sh` runs it on every release; it never enables timers.
- `cleanup_analytics.sh`: site-analytics retention in a worker-budget container, run by `cardboarddex-analytics-retention.timer`.
- `validate.sh`: shell syntax, rendered Compose limits and production flags; CI runs it before every deploy.
- `monitor_ingestion.py`: minute-by-minute production health/coverage sampling and automatic ingestion pause on regressions; installed with `deploy/lightsail/cardboarddex-ingestion-monitor.{service,timer}`. Review `/var/lib/cardboarddex/ingestion-monitor/latest.json` and its system journal. It never resumes ingestion automatically. It pauses on memory below 150 MB or swap-in above 1 MiB/s for five minutes, on iowait above 25% for fifteen minutes, or after three failed health samples in a row. An incomplete stop is retried every minute. It runs from `/opt/cardboarddex/operations/`; each release reinstalls it there.
- `backup.py`: root systemd backup, `/etc/cardboarddex/backup.env` and `/etc/cardboarddex/app.env`.
- `restore.sh`: refuses existing tables; `RESTORE_CONTAINER` must explicitly name an empty destination.
- `verify_backup.py`: freshness validation; `--restore` verifies downloaded archives on a disposable Docker container.
- `ecr_cleanup.py`: preview unless `--apply`; supply both running and rollback digests using repeated `--protect`.

Never use `docker compose down -v`. The database volume is external and explicitly named. SSH host keys must be verified independently; do not replace verification with `ssh-keyscan` alone.

## Stored snapshots during ingestion pauses

Both host timers require `/opt/cardboarddex/ingestion.paused`. The scripts also
check the current `app` Compose project: **either** an active worker **or** Beat
skips the tick, even if the monitor has already written the marker. A failed
container query fails the service without starting maintenance. If skips persist,
check the monitor journal and actual container state; pausing PPT alone does not
mean Celery is stopped. Neither timer starts provider ingestion.

- `cardboarddex-live-stats.timer`: refresh Live Comps totals every minute.
  Rebuild Trending on the first available tick when any timeframe is missing
  or five minutes old. A successful release seed counts. A failed or killed
  rebuild waits ten minutes before retrying. The service timeout is 110 seconds.
- `cardboarddex-market-snapshots.timer`: check Movers, Sealed, Grading Profit,
  Pokémon volume and the homepage overview every fifteen minutes; rebuild only
  missing or due snapshots.
  The 840-second service timeout exceeds the 120-second deployment lock wait.
  Stop a running market rebuild before a planned release; never unlink the lock.

Both scripts take the shared deployment lock and the same exclusive maintenance
lock as analytics cleanup. Busy ticks skip. They use the current release's
immutable image and a separate worker-budget container. Never seed via `docker
exec` in the API: the extra Python process caused an OOM on October 18.

`release.sh` installs the scripts and units via `install_host_ops.sh` but does
not enable these timers. Enable them once per host, from the current release
directory:

```bash
sudo bash scripts/lightsail/install_host_ops.sh "$PWD"  # also installs other host operations
sudo systemctl enable --now cardboarddex-{live-stats,market-snapshots}.timer
systemctl list-timers 'cardboarddex-*.timer'
```

Inspect `journalctl -u cardboarddex-live-stats.service -u cardboarddex-market-snapshots.service`
and check that `generated_at` at `/cards/live-updates/stats` and `updated_at`
at `/cards/trending` advance while paused. Before starting Celery manually,
stop both timers and wait for any active maintenance to finish. Restart the
timers after the handoff so future pauses are covered. Before rollback to an
incompatible image, disable the timers and stop both services:

```bash
sudo systemctl disable --now cardboarddex-{live-stats,market-snapshots}.timer
sudo systemctl stop cardboarddex-{live-stats,market-snapshots}.service
```

See [the tracked operations runbook](../../OPERATIONS.md) for freshness semantics.

## Delete-first recovery (explicitly authorized maintenance only)

`delete_first_migration.py` handles the AWS deletion/restore phase, not host quiescing
or application readiness. Its default is preview. Before calling it, stop writers,
create a final backup, verify both archives using `verify_backup.py --restore
--manifest-key <exact-key> --report <private-receipt.json>`, stop the data services,
mask Docker startup, stop the instance, and create an available manual snapshot.
Prepare reviewed launch data that keeps Docker masked and registers a fresh SSM
identity; activation credentials belong only in a private ignored file.

Supply `--state <private-checkpoint.json> --snapshot <manual-snapshot-name>
--receipt <private-receipt.json> --bootstrap <private-bootstrap.sh>` to preview.
Add `--apply` only for the authorized deletion. The guard requires the exact
stopped source ARN, 20 GB snapshot created after restore verification, expected
backup bucket, and PostgreSQL/Redis restore receipt less than two hours old.
It retains the snapshot and records intent before each AWS mutation.

If creation explicitly rejects the target, repeat with `--apply --fallback` to
restore `cardboarddex-recovered` on the original dual-stack `nano_3_0` bundle.
Ambiguous API errors, interrupted deletion, or a partially created target stop
automation: inspect operation IDs and inventory before advancing the checkpoint.
Never repeat a create request blindly. This command does not automatically delete
a failed replacement, switch traffic, or restore stale data after production writes.
After restoration, verify hardware, fresh SSM and SSH identity, data counts, local
readiness, dependencies, and public endpoints before declaring recovery complete.

Use `bash scripts/lightsail/recover_services.sh /opt/cardboarddex/current` after
unmasking/enabling Docker to recover infrastructure/API. Add `--traffic` only when
ready to reopen public access. This exports the exact release `image.txt` digest,
overriding potentially stale `BACKEND_IMAGE` in the protected env file, verifies
the running image and readiness, and starts no ingestion services. Do not run a
plain Compose recovery using the env file alone: it selected an obsolete image
without `/ready` during the October 8 recovery. Lightsail launch data must explicitly
invoke Bash because Lightsail prepends an `sh` initialization script; the migration
command now wraps launch data accordingly.

`verify_backup.py --restore` now restores Redis in an isolated networkless
container as well as PostgreSQL. Expired Redis keys may disappear on load; the
report contains counts only, never keys or values. All restore receipts are
non-secret operator evidence, not cryptographically signed attestations.
