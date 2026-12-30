#!/bin/sh
set -eu

cd "$(dirname "$0")"
branch=gh-pages
npm run build
test -s dist/index.html
test "$(cat dist/CNAME)" = ahemery.dev
touch dist/.nojekyll

# Stage only the build output, leaving the source checkout and index alone.
git fetch --no-tags origin "refs/heads/$branch"
parent=$(git rev-parse FETCH_HEAD)
source=$(git rev-parse --short HEAD)
tmp=$(mktemp -d)
trap 'rm -f "$tmp/index" "$tmp/index.lock"; rmdir "$tmp"' EXIT
export GIT_INDEX_FILE="$tmp/index"
git read-tree --empty
git --work-tree="$PWD/dist" add -f -A -- .
tree=$(git write-tree)
if [ "$tree" = "$(git rev-parse "$parent^{tree}")" ]; then
  echo "No changes to publish."
  exit 0
fi
release=$(git commit-tree "$tree" -p "$parent" -m "Publish site from $source")
git push origin "$release:refs/heads/$branch"
