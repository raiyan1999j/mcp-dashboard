FROM node:20-alpine AS base
WORKDIR /app
RUN corepack enable

FROM base AS dependencies
COPY package.json ./
RUN pnpm install --no-frozen-lockfile

FROM dependencies AS build
COPY . .
RUN pnpm build

FROM base AS runner
ENV NODE_ENV=production
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
EXPOSE 3000
CMD ["pnpm", "start"]