# Project Overview

This repository is a pnpm monorepo that benchmarks time-series SQL against unpartitioned and pg_partman-partitioned PostgreSQL tables using pgTyped, a TypeScript API, and a SvelteKit + ECharts dashboard.

## Tech Stack

- pnpm workspaces (`apps/*`)
- Node.js with TypeScript
- NestJS with Express adapter for backend API
- PostgreSQL via `pg`
- pgTyped for generated typed query wrappers from `.sql` files
- SvelteKit + ECharts frontend for benchmark visualization

## Repository Layout

- Root `package.json` orchestrates workspace scripts with `pnpm --filter`.
- `apps/backend-pg-typed/` contains the benchmark API and pgTyped query/type generation:
	- `src/main.ts` bootstraps the NestJS API.
	- `src/app.module.ts` wires controllers, services, and providers.
	- `src/repositories/*.repository.ts` is the backend boundary for pgTyped query execution.
	- `src/queries/*.sql` contains hand-authored SQL (including CTE-based benchmark queries).
	- `src/types/*.types.ts` contains generated pgTyped outputs.
- `apps/setup/` contains Docker/PostgreSQL lifecycle scripts.
- `apps/setup/db/init/*.sql` bootstraps schema, large-volume seed data, and pg_partman setup.
- `apps/frontend/` contains the SvelteKit + ECharts application.

## Data Model Notes

- `public.time_series_data` is the unpartitioned benchmark table.
- `public.time_series_data_partman` is the range-partitioned table managed by pg_partman.
- Both tables are loaded from the same unlogged staging table to ensure identical dataset contents.
- Seed generation targets high volume for realistic benchmark behavior.

## Authoring Rules

- Use NestJS modules/controllers/services for backend features; avoid ad-hoc route wiring.
- Keep pgTyped query execution in repository files (`src/repositories/*.repository.ts`) and keep services focused on orchestration/business logic.
- Keep SQL in `apps/backend-pg-typed/src/queries/*.sql` and avoid embedding long SQL strings in TypeScript.
- Treat `apps/backend-pg-typed/src/types/*.types.ts` as generated files. Regenerate via pgTyped instead of manual edits.
- Prefer CTE-based SQL for analytical benchmark queries to keep plans readable.
- Keep API responses frontend-friendly by returning both timing metrics and query plan payloads.

## Commands

- `pnpm install` installs all workspace dependencies.
- `pnpm db:up` starts Docker PostgreSQL.
- `pnpm db:reset` recreates the volume and reruns bootstrap scripts.
- `pnpm backend:type:gen` regenerates pgTyped outputs.
- `pnpm backend:start` starts the benchmark API.
- `pnpm frontend:dev` runs the SvelteKit dashboard.

## Frontend Guidelines

- For database-related frontend data fetching, use SvelteKit remote functions: https://svelte.dev/docs/kit/remote-functions
- Use ECharts for all charting and data visualization in the frontend.
- Use typed Svelte Context API patterns for shared state management.
- Use Svelte 5 runes syntax only; avoid legacy Svelte 3/4 reactive patterns.
- Implement sane chart interactions, including subtle micro-animations where they improve readability.
- Use Tailwind CSS for styling and use `tailwind-merge` to compose/merge utility classes safely.

## Copilot Guidance

- Always preserve parity between partitioned and unpartitioned benchmark data.
- Prefer performance-oriented SQL and benchmarking changes over unrelated abstractions.
- Keep benchmark and explain-plan output shapes stable for frontend charting.
- Trust these instructions first and only search the repository when information is missing.