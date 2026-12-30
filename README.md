# MCP Dashboard

A pnpm + Turborepo monorepo.

## Workspace

- `apps/web`: Next.js wedding website.
- `packages/ui`: shared React UI components.
- `packages/shared`: shared types, constants, and utilities.
- `packages/config`: shared tooling configuration.

## Requirements

- Node.js 20+
- pnpm 10+

## Getting started

```bash
pnpm install
pnpm dev
```

## Other commands

```bash
pnpm build
pnpm lint
pnpm typecheck
```

Run a command for one workspace:

```bash
pnpm --filter @mcp-dashboard/web dev
```
