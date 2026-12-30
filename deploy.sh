#!/bin/sh
set -eu

cd "$(dirname "$0")"
if [ "$(git branch --show-current)" != master ]; then
  echo "Switch to master before publishing." >&2
  exit 1
fi
if [ -n "$(git status --porcelain)" ]; then
  echo "Commit or set aside local edits before publishing." >&2
  exit 1
fi

npm run build -- --outDir docs
test -s docs/index.html
test "$(cat docs/CNAME)" = ahemery.dev
touch docs/.nojekyll
git add -A -- docs
if ! git diff --cached --quiet -- docs; then
  git commit -m "Rebuild GitHub Pages site" -- docs
fi
git push origin HEAD:refs/heads/master
