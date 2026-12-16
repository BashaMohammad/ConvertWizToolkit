#!/usr/bin/env bash
# Roll production back to a backup without rewriting history: makes a new commit on main whose
# files equal the backup, then pushes it (Cloudflare redeploys from main).
# Usage: scripts/rollback.sh 1   -> backup/prod-1 (the version before the last publish)
#        scripts/rollback.sh 2   -> backup/prod-2 (two publishes ago)
# Instant alternative: Cloudflare dashboard -> Workers -> convertwiztoolkit -> Deployments -> Rollback.
set -euo pipefail
N=${1:-1}
echo "Now (IST): $(TZ=Asia/Kolkata date '+%Y-%m-%d %H:%M %Z')"
git fetch --quiet origin main
git fetch --quiet origin "backup/prod-$N"; B=$(git rev-parse FETCH_HEAD)
git checkout -q -B "rollback-$N" origin/main
git rm -rq --cached . >/dev/null
git checkout "$B" -- .
git add -A
git commit -q -m "Rollback: restore backup/prod-$N (${B:0:7})" || { echo "Nothing to roll back"; exit 0; }
git -c push.negotiate=true push origin HEAD:main
echo "Main now has the files of backup/prod-$N (${B:0:7})."
