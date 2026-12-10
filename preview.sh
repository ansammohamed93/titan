#!/usr/bin/env bash
set -eu
site=$1; shift
port=${HERO_PORT:-4178}
node node_modules/vite/bin/vite.js preview --host localhost --port "$port" --strictPort > /tmp/lighthero-preview-$port.log 2>&1 &
server=$!
trap 'kill "$server" 2>/tmp/lighthero-preview-stop-$port; wait "$server" || true' EXIT
for attempt in {1..25}; do
  if curl -fsS "http://localhost:$port/$site/" -o /tmp/lighthero-ready-$port.html 2>/tmp/lighthero-ready-$port.log; then break; fi
  sleep .3
done
node capture.mjs "$site" "$@"
