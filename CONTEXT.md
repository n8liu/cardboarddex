# Project Context (Single Source of Truth)

## Current State

_Last verified: 2026-12-22 00:05 UTC. Production runs release `3496acc` (deployed 2026-12-21 22:46 UTC, all CI jobs green)._

**Working**

- The site and all public API pages return 200. `/home/stats` and `/cards/live-updates` answer in about a second; before this release they failed after 12–14s.
- Live totals refresh every few minutes from the worker snapshot.
- CI on `main` tests, builds, deploys and runs the live endpoint checks.

**Broken or degraded**

- **Trending is frozen at 2026-12-21 22:13 UTC** and will return 503 from about 22:13 UTC on December 22. Its rebuild rescanned the whole catalog for every viewed card and was killed by the host. Fixed locally, not deployed.
- **Pokémon volume and the homepage overview have not refreshed since about 22:45 UTC.** Likely cause: the stuck Trending rebuild holds the shared maintenance lock.
- **Ingestion is off on purpose.** The newest PPT and eBay rows are from 2026-11-09. What stopped it that day is unknown, and the pause marker and container state have not been checked on the host.
- **eBay comparisons are empty** (0 matched listings). Matcher `identity-v2` hides older matches until they are re-assessed.
- Grading Profit lists 0 cards and Pokémon volume shows $0.
- The homepage shows "Magnemite" as the strongest sealed product, so a single card is probably classed as sealed.
- Cloudflare is not caching the API (`cf-cache-status: DYNAMIC`), so every visit reaches the host. The Cache Rule in the README still has to be created in the dashboard.

**Not verified:** snapshot refresh time and memory on production-sized PostgreSQL, and 48 hours of stability.

## Active Task

1. Commit the local Trending backoff and documentation changes, then deploy with `git push origin trending-windowed-views:main`. This also ships `5e03649`, the Trending speed fix.
2. Confirm that Trending, Pokémon volume and the homepage overview all advance again.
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
