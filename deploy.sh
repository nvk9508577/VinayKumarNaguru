#!/usr/bin/env bash
# Puts this new site on a separate branch of your existing website repo.
# Your live site does not change until you merge that branch.
# Usage: ./deploy.sh <repo address>
set -euo pipefail
repo="${1:?Usage: ./deploy.sh <address of your website repo>}"
branch="redesign"
here="$(cd "$(dirname "$0")" && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

echo "Building first, to be sure the site works..."
(cd "$here" && npm ci && npm run build)

git clone "$repo" "$work/repo"
cd "$work/repo"
if git ls-remote --exit-code --heads origin "$branch" >/dev/null; then
  git switch "$branch"
else
  git switch -c "$branch"
fi
git rm -rq --ignore-unmatch .
tar -C "$here" --exclude=node_modules --exclude=dist --exclude=.astro --exclude=.env --exclude=.git -cf - . | tar -xf -
git add -A
if git diff --cached --quiet; then echo "Nothing new to push."; exit 0; fi
git commit -qm "Redesign website with Astro"
git push -u origin "$branch"
echo "Done. Open the repo on GitHub and create a pull request from '$branch' to go live."
