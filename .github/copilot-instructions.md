# Project Overview

This repository demonstrates benchmarking time-series SQL against unpartitioned and pg_partman-partitioned PostgreSQL tables using pgTyped, a TypeScript API, and a SvelteKit + ECharts dashboard.

## Tech Stack

- Node.js with TypeScript
- PostgreSQL via `pg`
- pgTyped for generated typed query wrappers from `.sql` files
- Express API for benchmark endpoints
- SvelteKit + ECharts frontend for benchmark visualization

## Repository Layout

- `src/index.ts` starts the API and exposes benchmark endpoints.
- `src/queries/*.sql` contains hand-authored SQL (including CTE-based benchmark queries).
- `src/types/*.types.ts` contains generated pgTyped outputs.
- `db/init/*.sql` bootstraps schema, large-volume seed data, and pg_partman setup.
- `frontend/` contains the SvelteKit + ECharts application.

## Data Model Notes

- `public.time_series_data` is the unpartitioned benchmark table.
- `public.time_series_data_partman` is the range-partitioned table managed by pg_partman.
- Both tables are loaded from the same unlogged staging table to ensure identical dataset contents.
- Seed generation targets high volume for realistic benchmark behavior.

## Authoring Rules

- Keep SQL in `src/queries/*.sql` and avoid embedding long SQL strings in TypeScript.
- Treat `src/types/*.types.ts` as generated files. Regenerate via pgTyped instead of manual edits.
- Prefer CTE-based SQL for analytical benchmark queries to keep plans readable.
- Keep API responses frontend-friendly by returning both timing metrics and query plan payloads.

## Commands

- `npm run db:up` starts Docker PostgreSQL.
- `npm run db:reset` recreates the volume and reruns bootstrap scripts.
- `npm run db:type:gen` regenerates pgTyped outputs.
- `npm run start` starts the benchmark API.
- `npm run frontend:install` installs frontend dependencies.
- `npm run frontend:dev` runs the SvelteKit dashboard.

## Copilot Guidance

- Always preserve parity between partitioned and unpartitioned benchmark data.
- Prefer performance-oriented SQL and benchmarking changes over unrelated abstractions.
- Keep benchmark and explain-plan output shapes stable for frontend charting.
- Trust these instructions first and only search the repository when information is missing.