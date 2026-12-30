# MCP Dashboard

A pnpm + Turborepo monorepo containing the Next.js web application and an Express API.

## Repository structure

- `apps/web`: Next.js App Router frontend.
- `apps/server`: Express API and Prisma/PostgreSQL integration point.
- `packages/ui`: shared UI package.
- `packages/shared`: shared types and utilities.
- `packages/config`: shared configuration.
- `docs`: project documentation.

## Requirements

- Node.js 20+
- pnpm 10+

## Getting started

```bash
pnpm install
pnpm dev
```

The web app runs on port 3000 and the API runs on port 4000.

Run one application:

```bash
pnpm dev:web
pnpm dev:server
```

Copy each app's `.env.example` to `.env.local` (web) or `.env` (server) and adjust values as needed.

## Database

The Prisma schema is intentionally empty at this stage. No database models or migrations have been created. Add them only after the data model is agreed.

## Workspace commands

```bash
pnpm build
pnpm lint
pnpm typecheck
```
