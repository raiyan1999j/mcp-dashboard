# Architecture

## Applications

### Web — `apps/web`

Owns presentation and browser-side interaction. It communicates with the API through HTTP and reads the API base URL from `NEXT_PUBLIC_API_URL`.

### Server — `apps/server`

Owns API routes, validation, business logic, and database access. Feature code will be organized under `src/modules/<feature>`, with route, controller, service, and validation files separated by responsibility.

The request flow for future modules is:

`route → middleware → controller → service → Prisma`

### Shared packages

- `packages/ui`: reusable React UI.
- `packages/shared`: framework-independent shared types and utilities.
- `packages/config`: shared tooling configuration.

## Boundaries

- The web app must not access Prisma or the database directly.
- The server must not import frontend components.
- Apps communicate through the server API.
- Shared code belongs in packages only when it is genuinely used by both sides.

## Current scope

This commit establishes workspace and application scaffolding only. It does not introduce product features, database models, migrations, or production deployment configuration.
