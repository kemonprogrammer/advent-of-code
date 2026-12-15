#!/usr/bin/env bash
set -euo pipefail

export $(grep -v "^#" "$(git rev-parse --show-toplevel)"/.env | xargs)

if [[ -z "${SESSION_KEY:-}" ]]; then
  echo "Error: SESSION_KEY is not set." >&2
  exit 1
fi

YEAR="${YEAR:-$(date +%Y)}"

if [[ $# -ge 1 ]]; then
  DAY="$1"
else
  # Strip leading zero via 10# and cap at 12
  RAW_DAY=$((10#$(date +%d)))
  DAY=$(( RAW_DAY > 12 ? 12 : RAW_DAY ))
fi

if ! [[ "$DAY" =~ ^[0-9]+$ ]] || (( DAY < 1 || DAY > 12 )); then
  echo "Error: DAY must be between 1 and 12 (got '$DAY')." >&2
  exit 1
fi

curl -fsSL \
  -H "Cookie: session=${SESSION_KEY}" \
  "https://adventofcode.com/${YEAR}/day/${DAY}/input" > "$DAY".in
