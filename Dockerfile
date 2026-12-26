# Stage 1: build the static site with Node.
FROM node:24-slim AS builder
WORKDIR /app
ENV CI=true ASTRO_TELEMETRY_DISABLED=1
RUN corepack enable pnpm

# Copy only the dependency files first, so Docker reuses the install layer
# until a dependency changes.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# Stage 2: the shipped image holds only Caddy and the built files, no Node.
FROM caddy:2-alpine
COPY deploy/site.Caddyfile /etc/caddy/Caddyfile
COPY --from=builder /app/dist /srv
# Published at /version.txt, to tell which commit is live.
ARG COMMIT_SHA=unknown
RUN echo "$COMMIT_SHA" > /srv/version.txt
EXPOSE 8080
