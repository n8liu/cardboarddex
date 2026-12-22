# Project Context (Single Source of Truth)

## Agent Rules

We are building a Trading Card Price Tracker (similar to PriceCharting).
The backend handles automated ingestion of catalog and market pricing data (Pokémon Price Tracker / PPT), plus direct eBay asking-listing comparisons.

1. NEVER use generic try/except blocks without logging the exact error. We are dealing with messy third-party APIs.
2. The database schema is sacred. Do not modify the `Cards` or `Sets` table without my explicit permission.
3. All eBay title parsing logic MUST reside in `backend/parsers/title_matcher.py` and must include comprehensive Unit Tests testing edge-case titles (e.g., "Charizard PSA 10 proxy").
4. Think step-by-step. Whenever asked to build a new feature, output a markdown plan of the files you intend to change before writing any code. Put the plan in your reply, not in a file.

### File rules

- The ONLY permitted context/memory file in this repository is `./CONTEXT.md`. The only other Markdown file is the root `README.md`.
- NEVER create new `.md` files, logs, summaries, changelogs, or backup context files (e.g., no `CONTEXT_2.md`, `NOTES.md`, or `TODO.md`).
- Whenever you need to record progress, architectural decisions, or state, you MUST read `./CONTEXT.md` first and update it in-place:
  - `Current State` and `Active Task`: overwrite.
  - `Key Decisions`: append bullet points.
- The reference sections below (Architecture, Operations, Lightsail Scripts, eBay Relay) and `README.md` describe how the system works. Edit them in place when behavior changes; never put progress or status in them.

### Frontend

This Next.js version has breaking changes: APIs, conventions and file structure may differ from your training data. Read the relevant guide in `frontend/node_modules/next/dist/docs/` before writing any frontend code. Heed deprecation notices. `agentRules: false` in `frontend/next.config.ts` stops `next dev` from recreating `AGENTS.md` and `CLAUDE.md`.

## Current State

_Last verified: 2026-12-22 00:58 UTC. Production runs release `bbca8b6` (deployed 00:29 UTC, all CI jobs green)._

**Working**

- The site and all public API pages return 200. `/home/stats` and `/cards/live-updates` answer in about a second; before this release they failed after 12–14s.
- Live totals refresh about every minute and Trending every 5–6 minutes, watched from 00:38 to 00:58 UTC. Pokémon volume rebuilt at 00:51.
- CI on `main` tests, builds, deploys and runs the live endpoint checks.

**Broken or degraded**

- **The Trending rebuild has little memory headroom.** In a local reproduction with production limits it peaked at 178 MB of its 192 MB container and was killed at 150 MB. A streaming version (111 MB, same output) is ready locally, not deployed.
- Neither Trending nor live totals refreshed during the `bbca8b6` release or for about ten minutes after it, which matches their failure backoff. Why the release's own rebuilds did not publish is unknown.
- The homepage overview was last rebuilt at 00:07 UTC; its next hourly rebuild has not been observed yet.
- **Ingestion is off on purpose.** The newest PPT and eBay rows are from 2026-11-09. What stopped it that day is unknown, and the pause marker and container state have not been checked on the host.
- **eBay comparisons are empty** (0 matched listings). Matcher `identity-v2` hides older matches until they are re-assessed.
- Grading Profit lists 0 cards and Pokémon volume shows $0.
- The homepage shows "Magnemite" as the strongest sealed product, so a single card is probably classed as sealed.
- Cloudflare is not caching the API (`cf-cache-status: DYNAMIC`), so every visit reaches the host. The Cache Rule in the README still has to be created in the dashboard.

**Not verified:** snapshot refresh time and memory on production-sized PostgreSQL, and 48 hours of stability.

## Active Task

1. Commit the local streaming Trending rebuild and deploy it with `git push origin trending-windowed-views:main`. Not urgent; it adds memory headroom.
2. After that deploy, confirm that Trending, live totals, Pokémon volume and the homepage overview all advance. Read the release log for `Warning:` lines about snapshot seeds.
3. Keep ingestion paused. Check the host marker, containers and memory, and find out what stopped ingestion on November 9.
4. After 48 stable hours, resume at the lower PPT tier. Then fix the sealed "Magnemite" mix-up.

## Key Decisions

**Data and identity**

- PPT is the only market-price provider. tcgapi.dev is retired; its stored rows stay as dated history.
- `Cards` and `Sets` schemas and IDs never change without the owner's permission.
- eBay prices are asking listings, never completed sales. Unknown prices and counts stay unknown.
- A product is sealed when metadata says so; without metadata, a blank rarity means sealed. Movers and Sealed share `sealed_product()`, so they never overlap.
- Uncertain PPT matches are quarantined, not guessed. Only `ambiguous_identity` is re-checked on later scans. Zero padding in card numbers is formatting, not identity.
- eBay title matching is rule-based and lives only in `backend/parsers/title_matcher.py`. Changing its rules means bumping `MATCHER_VERSION`, which hides old matches until they are re-assessed.
- Do not count matched eBay rows incrementally by observation ID: image checks move old assessments to matched later.
- Grading Profit uses a robust asking price: the median of up to 30 matched asks from 30 days, within 3× of the lower median.
- Charts carry the last price forward for display only. Missing days stay missing in the data.

**Serving**

- Public requests never scan full price history. Homepage, live totals, Trending, Movers, Sealed, Grading Profit and Pokémon volume read worker-published snapshots; a missing one returns a fast 503.
- The on-demand fallback flags are for local development only and are forced off in the production Compose file.
- Snapshot builds must do keyed lookups, never one catalog scan per card. The host CPU is slow enough to turn seconds into minutes.
- Snapshot builds must stream catalog rows and keep running totals, never collect all cards in a list. Check peak memory against the 192 MB worker container, not just speed.
- Heavy rebuilds that fail back off for ten minutes. Trending records the backoff before it starts, because the host kills overlong builds outright.
- Windowed Trending ranks by page views from site analytics; "all time" uses the Redis counters. Searches have no dates, so windows ignore them.

**Ingestion**

- PPT spending is paced to 22:00 UTC, because unpaced batches used the whole daily quota within hours.
- `sync_ppt` never ranks cards inline; `build_priority_pool` does it on its own schedule.
- A failing product or page is always backed off and the scheduler turn saved. Selection order is deterministic, so anything else retries one bad item forever.

**Host and deploys**

- The host has 1 GB of RAM. Never run extra Python in the 160 MiB API container; use a worker-budget `run` container.
- Beat needs 128 MiB; it was OOM-killed at 64 MiB on 2026-10-29.
- Every deploy pauses ingestion unless the repository variable `PAUSE_INGESTION` is `false`. Nothing resumes it automatically.
- `release.sh` never migrates. Snapshot seed failures warn but do not roll back, so a release that repairs a publisher can ship.
- The deploy job must not use a GitHub `environment:`; it changes the OIDC subject that the AWS role trusts.
- The API trusts only local proxy addresses for client IPs. Without that, every visitor shares one rate limit.
- I/O wait of 9–15% is normal for this host; the monitor pauses only above 25% for 15 minutes.
- `price_observations` has insert-based autovacuum settings; a stale visibility map made counts slow in October.
- Keep the rollback host and the durable Redis quota and checkpoint data. Deleting either is not authorized.
- The owner makes commits and pushes; agents leave changes uncommitted.

**Documentation**

- This file replaced `PROJECT_CONTEXT.md` on 2026-12-22. The dated history is in git: `git show 5e03649:PROJECT_CONTEXT.md`.
- `AGENTS.md`, `ARCHITECTURE.md`, `OPERATIONS.md`, the Lightsail and eBay relay READMEs and the frontend agent files were merged into this file on 2026-12-22. `README.md` stays separate.

## Architecture

The Next.js frontend reads stored data from FastAPI. Public pricing/catalog requests do not fetch provider prices. Celery performs bounded PPT discovery/refresh work and separate direct eBay asking-listing collection. PostgreSQL stores catalog identities and observations; durable Redis owns quotas, leases and worker progress. Response caches are disposable and separate from quota state.

### Identity and storage

`Cards` and `Sets` retain their schema and existing IDs. PPT mappings live in additive `ppt_products`; uncertain identities are quarantined. Explicit TCGplayer IDs or exact language/set/name/number identify existing cards. New catalog products receive deterministic PPT IDs. Missing set metadata may be enriched without replacing identity.

`ppt_current_quotes` references current observations. `ppt_history` stores dimensioned monthly chunks; `ppt_checkpoints` stores resumable discovery and scheduling. Existing observations, archived provider states, daily market history and image object keys remain intact. Legacy provider identifiers in stored records, indexes and compatibility fields are intentional provenance, not active integrations.

`market_history_transitions` records immutable per-card, language, currency, printing, condition and metric boundaries. Public reads never invent cutovers. Comparable legacy points before the boundary continue into PPT points after it. Unknown conditions stay separate; graded daily averages do not continue asking prices or seven-day medians. Missing days stay missing in the data; charts carry the last price forward for display only. Original PPT backfill remains available independently.

### Price selection

With the public PPT gate enabled, a matched primary raw PPT quote is preferred. A dated last-known raw quote remains available with stale status. Missing or unmapped PPT prices fall back to dated legacy market values. Graded medians require recent source dates; asking listings are not substitutes. Quarantined mappings cannot supply public PPT history.

Catalog projection version 2 materializes current candidates; rebuild and verify it before cutover. Other readers share the source-selection and history services. Binder history uses batched stored inputs and actual dates; incomplete date coverage is exposed through card counts.

### Published snapshots

The API never scans full price history on a request. The worker builds these views and publishes them to the cache Redis; the API only filters, sorts and paginates them. A missing snapshot returns a 503 with `Retry-After`.

| Snapshot | Refresh | Publisher |
|---|---|---|
| Live Comps totals | every minute | `jobs.refresh_live_stats` |
| Trending (24h, 7d, 30d, all time) | every 5 minutes | `jobs.refresh_trending` |
| Pokémon volume | 30 minutes | `jobs.refresh_market_snapshots` |
| Homepage overview | hourly | `jobs.refresh_market_snapshots` |
| Movers, Sealed, Grading Profit | 12 hours | `jobs.refresh_market_snapshots` |

Beat runs these jobs normally. While ingestion is paused, two host timers run them in a separate worker-budget container.

### eBay listing matching

`backend/parsers/title_matcher.py` holds all title rules. A listing must confirm the set, card name and number, and must not look like a lot, proxy, other language, other variant or other product type. Each decision is stored as a `listing_assessments` row tagged with `MATCHER_VERSION`; only matches from the current version are counted or shown. Raw cards also need a photo check. Seller-supplied item specifics can reject a match but never create one.

### Jobs and safety

PPT requests share atomic weighted daily/minute quotas and single-flight leases through scheduled and manual paths. Old provider clients and tasks are inert compatibility entrypoints. Direct eBay retains its parser, evidence screening, quotas and schedule. Validated image downloading uses approved origins and preserves existing objects.

PPT health reports expose mapping, stale/due coverage, quarantine, transition and quota diagnostics without credentials. The deployment pause marker, isolated maintenance containers, backup restoration, rollback host and unchanged public smoke deadlines remain operational requirements. See [Operations](#operations) and [Current State](#current-state).

## Operations

This runbook covers the active stored-data pipeline. See [Current State](#current-state) and [Active Task](#active-task) first; verify the live host before relying on it.

### Data sources and preservation

PPT supplies catalog identities, raw market quotes and graded aggregates. `PPT_INGESTION_ENABLED` controls provider requests; `PPT_PRIMARY_ENABLED` controls public visibility. Direct eBay prices are asking listings, not completed sales. Identity and listing eligibility checks apply before statistics. Preserve Cards/Sets schemas and IDs, observation provenance, image keys, durable quotas and checkpoints. Missing prices and sales counts remain unknown.

The catalog projection (`CATALOG_CURRENT_PRICES_ENABLED=true` in production) must be rebuilt and verified before activation. Run `python -m jobs.catalog_prices --help` for supported rebuild, repair and verify commands. Migrations do not run automatically in `release.sh`; stop writers before a projection backfill. Never use `alembic stamp` to bypass a schema mismatch.

Historical provider cutovers require an off-host restored backup, identity/history preservation audit, verified projection and explicit per-series transitions. The existing transition seeding command is `python -m jobs.seed_market_transitions --help`. Do not reseed production or resume ingestion as a side effect of a UI/API release.

### Stored market snapshots

Movers, Sealed and Grading Profit share a worker snapshot publisher. Beat checks every fifteen minutes; each snapshot rebuilds when missing or twelve hours old. Redis retains a successful snapshot for thirty-six hours so a failed rebuild can continue serving it. Keys separate PPT and legacy visibility; grading also versions the asking-price selection rules.

The same job publishes Pokémon volume every thirty minutes and the homepage overview hourly. The worker mounts the image manifest read-only to select highlights. Live Comps and homepage counters use the minute snapshot; missing totals return a retryable 503 instead of counting history in the API. The separate `/cards/live-updates/feed` remains available without totals.

Movers builds every supported language and period together, keeps up to 1,000 rows per direction and reports full matching totals. Grading snapshots store prices; requested grading fees, filters and sorting remain interactive. Sealed applies filters to stored scores and reads history only for the requested page. These three pages resolve image URLs in the API.

Missing, expired or inaccessible snapshots return 503 with `Retry-After: 60` and `Cache-Control: no-store`. Public requests do not rebuild them. `MARKET_SNAPSHOTS_ON_DEMAND_FALLBACK=true` permits local development fallback when Redis is unreachable; keep it false in production. A reachable but empty Redis needs a seed.

Seed using `python -m jobs.refresh_market_snapshots`; add `--force` only for an intentional rebuild. The command returns nonzero if any snapshot is not ready. Run this inside a separate worker-budget maintenance container, never with `docker exec` in the 160 MiB API container. The release script seeds snapshots before restarting workers.

### Ingestion pauses and maintenance

`/opt/cardboarddex/ingestion.paused` prevents a release from starting worker/Beat. Preserve an existing pause and the rollback host. Removing the marker does not itself start workers; verify actual container state and monitor evidence. The monitor never resumes ingestion automatically. It also pauses after three consecutive failed health samples (for example, Docker not answering), and retries an incomplete stop every minute. A failed Live Comps count or an unfinished Trending build backs off for ten minutes; `python -m jobs.refresh_live_stats` or `python -m jobs.refresh_trending` in a worker-budget container bypasses the backoff.

Every CI deploy sets the pause marker before releasing unless the repository variable `PAUSE_INGESTION` is `false`. Set that variable only once ingestion has resumed and is stable; a deploy never removes an existing marker.

The separate paused-mode timers refresh stored data only:

- `cardboarddex-live-stats.timer`: Live Comps totals every minute; Trending when missing or five minutes old.
- `cardboarddex-market-snapshots.timer`: checks market rankings, Pokémon volume and the homepage overview every fifteen minutes, rebuilding only when due.

If volume or the homepage stops advancing while totals still do, look for a slow Trending rebuild: both timers share one maintenance lock, and a busy lock skips the other's tick.

Install both using [the Lightsail instructions](#lightsail-scripts). They follow the immutable image in the current release, use worker-budget containers and acquire the deployment lock. A shared maintenance mutex allows only one maintenance container at a time; a busy tick skips and retries on its next schedule. A long market rebuild can make a release's 120-second lock wait expire safely; stop the market maintenance service before a planned release rather than deleting the lock file. Neither timer starts provider ingestion. Stop/disable the market timer before rolling back to a release without `jobs.refresh_market_snapshots`.

### Release and verification

1. Record the current release/image digest, schema, pause marker and worker/Beat state. Preserve rollback and backup state.
2. Run isolated local tests, frontend typecheck/build, shell checks and release orchestration tests.
3. If schema changes are included, stop writers and migrate in a worker-budget container. Use `PGOPTIONS='-c statement_timeout=0'` only for the controlled maintenance command when needed. Verify the catalog projection before releasing.
4. Deploy the exact reviewed image/configuration using `scripts/lightsail/release.sh`. Live totals seed before the homepage. Snapshot seed failures print `Warning:` and do not roll back, so read the release log and the post-deploy live tests. A release installs the host scripts and timer units but does not enable the paused-mode timers; enable them once following the Lightsail instructions.
5. Verify readiness and public catalog, homepage, Movers, Sealed, Grading Profit, Trending, Pokémon volume and Live Comps endpoints. Confirm snapshot timestamps advance and warm Movers/Grading reads run no ranking SQL.
6. Observe memory, iowait, refresh times and snapshot bytes. Keep the five-second public SQL and fifteen-second public smoke deadlines. Worker snapshot statements have a separate 120-second limit; this is not evidence that the serving API can run those queries.
7. Confirm provider ingestion separately, only when resumption is authorized. Keep the 48-hour stability check distinct from deployment success.

Production-sized performance checks use an off-host restored PostgreSQL dataset or a separate temporary worker-budget container, read-only transactions, SQL deadlines and memory measurements. Do not run benchmarks inside the serving API. A passing SQLite suite does not establish PostgreSQL latency or memory safety.

### Edge caching

Create the Cloudflare Cache Rule described in [README](README.md#edge-caching-cloudflare) through the authorized account. Origin headers alone do not enable Cloudflare caching. Verify a repeated anonymous request's cache status and age after configuration. Exclude authenticated/admin requests and never cache errors. Snapshot headers allow up to five minutes at the edge while fresh and ten seconds while stale.

### Local checks

From `backend`:

```bash
DATABASE_URL=sqlite:// REDIS_URL=redis://127.0.0.1:1/15 CACHE_REDIS_URL=redis://127.0.0.1:1/15 PPT_PRIMARY_ENABLED=false PPT_INGESTION_ENABLED=false MARKET_HISTORY_ENABLED=false .venv/bin/pytest
```

A local `.env` or exported variables such as `BACKEND_CORS_ORIGINS` can fail tests that pass in CI. One PPT quota test also fails during the last 30 seconds of the UTC day, when the client refuses requests by design.

Deployment scripts, from the repository root: `bash scripts/lightsail/validate.sh` and `pytest scripts/lightsail scripts/images`.

From `frontend`: `npm test`, `npm run typecheck`, and `npm run build`.

PostgreSQL/Redis integration tests require disposable `CACHE_TEST_DATABASE_URL` and `CACHE_TEST_REDIS_URL`; never point them at production. Browser checks should cover desktop/mobile filters, Back navigation, compare, grading toggles and reduced-motion behavior.

## Lightsail Scripts

Paths are relative to `scripts/lightsail/` unless they start with `scripts/` or `deploy/`.

These scripts operate on production only when explicitly invoked with production configuration.

- For the capacity upgrade, use `provision.py --instance-only --apply` to reuse existing backup infrastructure. The initial October 13 restriction was lifted; `cardboarddex-1gb` is now production and `cardboarddex-recovered` is retained with application services stopped. Do not rerun provisioning for the completed migration.
- `provision.py`: preview AWS resources; `--apply` provisions the $7/month dual-stack 1 GB replacement `cardboarddex-1gb` and private backup bucket. It does not cut over production or delete the source. Secrets are written under ignored `.system_generated/lightsail/`, mode 0600, never printed. See [Current State](#current-state) for the active release and rollback requirements.
- `bootstrap.sh`: root-only setup on a clean Ubuntu 24.04 AMD64 instance.
- `wait_for_ssm.sh`: fail deployment before SSH if the managed node stays offline; AWS API errors remain visible.
- `provision.py` waits up to 60 readiness polls (10 seconds apart) after accepted creation, verifies operation success and actual dual-stack 1 GB/40 GB hardware before reporting readiness or configuring backup resources. A timeout leaves the destination intact for inspection; never delete the source to retry.
- `ipv6_preflight.py --relay-url https://<relay-origin> [--url https://<image-origin/path>]`: run on the replacement host and inside its backend container. Forces IPv6, bypasses proxies, verifies TLS across HTTPS redirects, and reports transport separately from application success. Pass public URLs only. It sends no credentials and does not replace authenticated provider, registry-pull, S3 upload/restore, or Tunnel checks.
- `install_zram.sh` / `zram.sh`: install persistent compressed swap on the host without replacing its disk swap.
- `release.sh`: server-side deployment, used by `scripts/deploy_to_lightsail.sh`; never migrates schemas. Waits up to 120 seconds for the exclusive deployment lock because the Live Comps maintenance timer also uses it in shared mode. On timeout, no services are changed. Inspect `sudo lslocks -o PID,COMMAND,MODE,PATH` and `systemctl status cardboarddex-live-stats.service` to identify contention; do not unlink an active lock file. The script explicitly unlocks on success, setup failure, and rollback. It re-checks the pause marker throughout, including rollback. Failed snapshot seeds print `Warning:` and do not roll back.
- `scripts/deploy_to_lightsail.sh`: uploads the release and runs `release.sh`. It creates the pause marker first unless `PAUSE_INGESTION=false`.
- `install_host_ops.sh`: installs the backup, monitor and maintenance scripts and their systemd units. `release.sh` runs it on every release; it never enables timers.
- `cleanup_analytics.sh`: site-analytics retention in a worker-budget container, run by `cardboarddex-analytics-retention.timer`.
- `validate.sh`: shell syntax, rendered Compose limits and production flags; CI runs it before every deploy.
- `monitor_ingestion.py`: minute-by-minute production health/coverage sampling and automatic ingestion pause on regressions; installed with `deploy/lightsail/cardboarddex-ingestion-monitor.{service,timer}`. Review `/var/lib/cardboarddex/ingestion-monitor/latest.json` and its system journal. It never resumes ingestion automatically. It pauses on memory below 150 MB or swap-in above 1 MiB/s for five minutes, on iowait above 25% for fifteen minutes, or after three failed health samples in a row. An incomplete stop is retried every minute. It runs from `/opt/cardboarddex/operations/`; each release reinstalls it there.
- `backup.py`: root systemd backup, `/etc/cardboarddex/backup.env` and `/etc/cardboarddex/app.env`.
- `restore.sh`: refuses existing tables; `RESTORE_CONTAINER` must explicitly name an empty destination.
- `verify_backup.py`: freshness validation; `--restore` verifies downloaded archives on a disposable Docker container.
- `ecr_cleanup.py`: preview unless `--apply`; supply both running and rollback digests using repeated `--protect`.

Never use `docker compose down -v`. The database volume is external and explicitly named. SSH host keys must be verified independently; do not replace verification with `ssh-keyscan` alone.

### Stored snapshots during ingestion pauses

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

See [Stored market snapshots](#stored-market-snapshots) for freshness semantics.

### Delete-first recovery (explicitly authorized maintenance only)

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

## eBay Relay

The IPv6-only Lightsail host cannot reach the IPv4-only eBay API directly.
This Worker forwards only OAuth token POSTs and Browse search GETs to
`https://api.ebay.com`. It requires `X-CardboardDex-Proxy-Key`, strips that
header before forwarding, disables caching, and does not follow redirects.

Deploy with `wrangler deploy --config deploy/ebay-relay/wrangler.toml`, then
set a random `RELAY_KEY` with `wrangler secret put RELAY_KEY --config
deploy/ebay-relay/wrangler.toml`. Configure the same value as `EBAY_RELAY_KEY`
and the Worker's HTTPS origin as `EBAY_RELAY_URL` in the server's protected
environment file. Never put these values in frontend configuration.

eBay credentials and responses pass through this Worker in the owner's
Cloudflare account. Deployment was explicitly approved during the IPv6
migration. Keep request/body logging disabled. The current 500-search/day
application quota fits within the Workers free request allowance.

Run `node --test deploy/ebay-relay/worker.test.mjs` to check access restrictions
and header forwarding. CI tests the Worker but does not automatically publish
changes to its live endpoint.
