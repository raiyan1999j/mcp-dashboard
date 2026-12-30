FROM node:20-alpine
WORKDIR /app
RUN corepack enable
COPY package.json ./
RUN pnpm install --no-frozen-lockfile
COPY . .
RUN pnpm db:generate
RUN pnpm build
ENV NODE_ENV=production
EXPOSE 4000
CMD ["node", "dist/server.js"]