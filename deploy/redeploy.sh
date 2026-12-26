#!/usr/bin/env bash
# Deploy the portfolio. Run on the server.
#
#   ./deploy/redeploy.sh             deploy the latest main
#   ./deploy/redeploy.sh <commit>    deploy that exact commit (full 40-character ID)
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

if [[ $# -gt 0 && ! $1 =~ ^[0-9a-f]{40}$ ]]; then
  echo "Expected a full 40-character commit ID." >&2
  exit 1
fi

# One deploy or rollback at a time. The lock is released when the script ends.
exec 9>.git/deploy.lock
flock -w 600 9 || { echo "Another deploy is still running." >&2; exit 1; }

git fetch origin main
commit="${1:-$(git rev-parse origin/main)}"
if ! git merge-base --is-ancestor "$commit" origin/main; then
  echo "$commit is not on main." >&2
  exit 1
fi

git merge --ff-only "$commit"
if [[ $(git rev-parse HEAD) != "$commit" ]]; then
  echo "The server already has a newer commit. Use deploy/rollback.sh to go back." >&2
  exit 1
fi

# Give the running image a name, so it can be put back if the new one won't start.
container="$(docker compose ps -q portfolio)"
if [[ -n $container ]]; then
  docker tag "$(docker inspect --format '{{.Image}}' "$container")" portfolio:previous
fi

# The old container keeps serving during the build. If the build fails, the
# script stops here and the live site is untouched.
COMMIT_SHA="$commit" docker compose build

if ! docker compose up -d --wait --wait-timeout 120; then
  docker compose logs --tail 30 || true
  if [[ -n $container ]]; then
    echo "The new version did not start. Putting the previous one back." >&2
    docker tag portfolio:previous portfolio:latest
    docker compose up -d --wait --wait-timeout 120
  fi
  exit 1
fi

# Keep the last 5 working images for deploy/rollback.sh.
docker tag portfolio:latest "portfolio:$commit"
docker image ls portfolio --format '{{.CreatedAt}}|{{.Tag}}' | sort -r | cut -d '|' -f 2 |
  { grep -E '^[0-9a-f]{40}$' || true; } | tail -n +6 |
  while read -r tag; do docker image rm "portfolio:$tag"; done

# Pick up changes to the proxy config. An invalid config is rejected and the
# running one stays active.
docker compose -f deploy/edge/compose.yaml exec -T caddy \
  caddy reload --config /etc/caddy/Caddyfile

echo "Deployed $(git rev-parse --short HEAD)"
