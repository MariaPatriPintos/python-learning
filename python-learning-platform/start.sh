#!/usr/bin/env zsh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

PORT="${1:-8080}"

echo "Starting Python From Scratch platform on http://127.0.0.1:${PORT}"
python3 -m http.server "$PORT"
