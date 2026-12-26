#!/usr/bin/env bash
# Switch the live site back to an image that is still on the server. No rebuild.
#
#   ./deploy/rollback.sh             list the versions you can go back to
#   ./deploy/rollback.sh <commit>    switch to that version (short ID is fine)
#
# The next deploy replaces it, so also revert the bad commit on main.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

versions="$(docker image ls portfolio --format '{{.CreatedAt}}|{{.Tag}}' | sort -r |
  cut -d '|' -f 2 | grep -E '^[0-9a-f]{40}$' || true)"

if [[ $# -eq 0 ]]; then
  echo "Live now: $(docker compose exec -T portfolio cat /srv/version.txt || echo unknown)"
  echo "Available, newest first:"
  for version in $versions; do
    git log -1 --format='  %h  %cs  %s' "$version"
  done
  exit 0
fi

if [[ ! $1 =~ ^[0-9a-f]{7,40}$ ]]; then
  echo "Expected a commit ID of 7 to 40 characters." >&2
  exit 1
fi
commit="$(grep "^$1" <<<"$versions" || true)"
if [[ ! $commit =~ ^[0-9a-f]{40}$ ]]; then
  echo "No single image matches $1. Run this script without a commit to list them." >&2
  exit 1
fi

# Same lock as redeploy.sh.
exec 9>.git/deploy.lock
flock -w 600 9 || { echo "Another deploy is still running." >&2; exit 1; }

docker tag "portfolio:$commit" portfolio:latest
docker compose up -d --wait --wait-timeout 120

echo "Rolled back to ${commit:0:7}. Now revert the bad commit on main."
