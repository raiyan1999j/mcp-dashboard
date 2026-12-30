# MCP Dashboard

A repository with two independent applications: a Next.js frontend and an Express.js backend.

## Repository structure

```text
mcp-dashboard/
├── clientside/   # Next.js App Router frontend
├── serverside/   # Express.js + Prisma + PostgreSQL backend
├── README.md
└── .gitignore
```

## Requirements

- Node.js 20+
- pnpm

## Frontend

```bash
cd clientside
pnpm install
cp .env.example .env.local
pnpm dev
```

The frontend runs at http://localhost:3000.

## Backend

```bash
cd serverside
pnpm install
cp .env.example .env
```

Set your PostgreSQL connection string in `.env`, then run:

```bash
pnpm db:generate
pnpm dev
```

The API runs at http://localhost:4000. Health check: `GET /api/health`.

## Build and typecheck

Run these commands separately from each application directory:

```bash
pnpm typecheck
pnpm build
```

## Database

The Prisma schema currently defines the PostgreSQL datasource but intentionally has no models or migrations. Database design will be added in a separate step.

## Architecture rules

- `clientside/` contains frontend code only.
- `serverside/` contains API, business logic, validation, and database access.
- The frontend communicates with the backend through HTTP APIs.
- No shared workspace, shared package, or cross-application imports are used.
