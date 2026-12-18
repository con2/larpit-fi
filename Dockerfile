FROM node:26.15.1 AS deps
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:26.15.1 AS builder
WORKDIR /usr/src/app
ENV NEXT_TELEMETRY_DISABLED=1
ENV PRISMA_DISABLE_TELEMETRY=1
COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY package.json package-lock.json next.config.ts tsconfig.json eslint.config.mjs prisma.config.ts ./
COPY src src
COPY migrations migrations
RUN npm run build

# Init container that applies migrations. Installs only the ORM engine packages (pinned in
# package.json) instead of the full `prisma` CLI, which pulls in ~1 GB of deployment tooling.
FROM node:26.15.1-slim AS migrate
WORKDIR /usr/src/app
ENV PRISMA_DISABLE_TELEMETRY=1
COPY package.json ./
RUN node -e ' \
  const p = require("./package.json"); \
  const keep = ["@prisma/cli-engine", "@prisma/orm-family-sql", "@prisma/orm-framework", "@prisma/orm-postgres", "@prisma/orm-target-postgres", "@prisma/orm-toolchain", "dotenv", "pg", "temporal-polyfill"]; \
  const all = { ...p.dependencies, ...p.devDependencies }; \
  const dependencies = Object.fromEntries(keep.map((k) => [k, all[k]])); \
  require("fs").writeFileSync("package.json", JSON.stringify({ name: "larpit-fi-migrate", private: true, type: "module", dependencies })); \
  ' && npm install --no-audit --no-fund --ignore-scripts && npm cache clean --force
COPY prisma.config.ts ./
COPY src/prisma src/prisma
COPY src/bin/migrate.mjs src/bin/deploy-migrate.sh src/bin/
COPY migrations migrations
CMD ["sh", "src/bin/deploy-migrate.sh"]

FROM node:26.15.1 AS runner
WORKDIR /usr/src/app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
COPY --from=builder /usr/src/app/.next/standalone ./
COPY --from=builder /usr/src/app/.next/static .next/static
CMD ["node", "server.js"]
