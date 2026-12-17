#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-3000}"
IMAGE="${IMAGE:-substance-app:latest}"
CONTAINER="${CONTAINER:-substance-app}"

if command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then
  docker build -t "$IMAGE" .
  docker rm -f "$CONTAINER" >/dev/null 2>&1 || true
  docker run -d \
    --name "$CONTAINER" \
    -p "${PORT}:3000" \
    -e NODE_ENV=production \
    -e OLLAMA_HOST=http://host.docker.internal:11434 \
    -e OLLAMA_MODEL=qwen3.5:9b \
    --add-host host.docker.internal:host-gateway \
    "$IMAGE"
  echo "Deployed container '${CONTAINER}' on http://localhost:${PORT}"
else
  echo "Docker daemon unavailable; starting local production server on port ${PORT}"
  PORT="$PORT" npm run start
fi
