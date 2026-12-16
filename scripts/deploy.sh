#!/usr/bin/env bash
# Publish the current branch to production (main) with two rollback points.
# Usage: scripts/deploy.sh   (run from the tested branch)
# 1. Prints the date/time in IST, so dated content can be checked against today.
# 2. Rolls the backup branches: backup/prod-2 <- old backup/prod-1, backup/prod-1 <- current main.
# 3. Fast-forwards main to this branch (never force-pushes main).
set -euo pipefail
echo "Now (IST): $(TZ=Asia/Kolkata date '+%Y-%m-%d %H:%M %Z')"
git fetch --quiet origin main
git merge-base --is-ancestor origin/main HEAD || { echo "ERROR: branch is not ahead of origin/main; rebase first"; exit 1; }
CUR=$(git rev-parse origin/main)
if git fetch --quiet origin backup/prod-1 2>/dev/null; then
  OLD1=$(git rev-parse FETCH_HEAD)
  [ "$OLD1" != "$CUR" ] && git push --quiet -f origin "$OLD1:refs/heads/backup/prod-2"
fi
git push --quiet -f origin "$CUR:refs/heads/backup/prod-1"
echo "Backups: backup/prod-1=${CUR:0:7} backup/prod-2=${OLD1:0:7}"
git -c push.negotiate=true push origin "HEAD:main"
echo "Published $(git rev-parse --short HEAD) to main. Roll back with: scripts/rollback.sh 1   (or 2)"
