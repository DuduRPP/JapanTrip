#!/usr/bin/env bash
set -eo pipefail

if [[ -z "$BASE_SHA" || "$BASE_SHA" == 0000000000000000000000000000000000000000 ]]; then
  BASE_SHA=$(git hash-object -t tree /dev/null)
fi
git diff --check "$BASE_SHA" "$GITHUB_SHA"
