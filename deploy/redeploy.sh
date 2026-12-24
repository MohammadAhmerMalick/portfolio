#!/usr/bin/env bash
# Pull the latest code and redeploy the portfolio. Run on the server.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

git pull --ff-only

# The old container keeps serving during the build. If the build fails, the
# script stops here and the live site is untouched.
docker compose build
docker compose up -d --wait

# Pick up changes to the proxy config. An invalid config is rejected and the
# running one stays active.
docker compose -f deploy/edge/compose.yaml exec -T caddy \
  caddy reload --config /etc/caddy/Caddyfile

echo "Deployed $(git rev-parse --short HEAD)"
