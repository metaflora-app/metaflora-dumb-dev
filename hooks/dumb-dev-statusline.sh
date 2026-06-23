#!/usr/bin/env bash
set -euo pipefail

state="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/.metaflora-dumb-dev-active"

if [[ -f "$state" ]]; then
  mode="$(cat "$state")"
  printf "[dumb-dev:%s]" "$mode"
fi

