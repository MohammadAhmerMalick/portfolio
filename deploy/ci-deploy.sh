#!/usr/bin/env bash
# The only thing the GitHub Actions SSH key can run. The server forces it with
# this line in ~/.ssh/authorized_keys:
#
#   restrict,command="/home/malick/portfolio/deploy/ci-deploy.sh" ssh-ed25519 ...
#
# Whatever the client asks to run arrives as text in SSH_ORIGINAL_COMMAND. It is
# never executed, only checked to be a commit ID.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

commit="${SSH_ORIGINAL_COMMAND:-}"
if [[ ! $commit =~ ^[0-9a-f]{40}$ ]]; then
  echo "This key can only deploy a full 40-character commit ID." >&2
  exit 1
fi

# Run the deploy in its own session, writing to a file instead of the SSH
# connection. If the connection drops, the deploy still finishes.
log="$(mktemp /tmp/portfolio-deploy.XXXXXX)"
setsid ./deploy/redeploy.sh "$commit" >"$log" 2>&1 </dev/null &
pid=$!

# Show the log live until the deploy ends, then return its result.
tail -n +1 -f --pid="$pid" "$log"
status=0
wait "$pid" || status=$?
rm -f "$log"
exit "$status"
