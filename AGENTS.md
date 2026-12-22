# Project Overview
We are building a Trading Card Price Tracker (similar to PriceCharting).
The backend handles automated ingestion of catalog and market pricing data (Pokémon Price Tracker / PPT), plus direct eBay asking-listing comparisons.

# AI Agent Rules
1. NEVER use generic try/except blocks without logging the exact error. We are dealing with messy third-party APIs.
2. The database schema is sacred. Do not modify the `Cards` or `Sets` table without my explicit permission.
3. All eBay title parsing logic MUST reside in `backend/parsers/title_matcher.py` and must include comprehensive Unit Tests testing edge-case titles (e.g., "Charizard PSA 10 proxy").
4. Think step-by-step. Whenever asked to build a new feature, output a markdown plan of the files you intend to change before writing any code. Put the plan in your reply, not in a file.

# CRITICAL FILE RULES
- The ONLY permitted context/memory file in this repository is `./CONTEXT.md`.
- NEVER create new `.md` files, logs, summaries, changelogs, or backup context files (e.g., no `CONTEXT_2.md`, `NOTES.md`, or `TODO.md`).
- Whenever you need to record progress, architectural decisions, or state, you MUST read `./CONTEXT.md` first and update it in-place:
  - `Current State` and `Active Task`: overwrite.
  - `Key Decisions`: append bullet points.
- Existing reference docs (`README.md`, `ARCHITECTURE.md`, `OPERATIONS.md`, `scripts/lightsail/README.md`, `deploy/ebay-relay/README.md`) describe how the system works. Edit them in place when behavior changes; never put progress or status in them.
