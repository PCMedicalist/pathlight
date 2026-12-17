# Pathlight

A private, local-first web app for coping strategies and de-escalation guidance. It uses an Ollama model running on the same machine and keeps chat sessions in memory only.

## Features

- Chat interface for coping strategies and de-escalation.
- Quick actions for common needs.
- Local support resource page with national crisis lines and how-to-find-help guidance.
- No persistent storage of messages or personal information.
- Optional Ollama model selection via `OLLAMA_MODEL`.

## Companion personality

The chat system prompt is composed from:

- `agent/IDENTITY.md`
- `agent/SOUL.md`
- `agent/AGENT.md`

The agent protocol prioritizes emergency response, then user autonomy and support. It is designed for supportive engagement, not retention lock-in or guilt-based follow-up.

The chat API also includes a deterministic emergency phrase check that returns emergency guidance before calling the model.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Ensure Ollama is running and the model is available:

```bash
ollama serve
ollama pull qwen3.5:9b
```

## Production build

```bash
npm run build
npm run start
```

The app listens on port 3000 by default. Set `PORT` to change it.

## Docker deployment

The Docker setup builds a production image and runs the app. The container talks to Ollama on the host through `host.docker.internal`.

```bash
docker build -t pathlight .
docker run -d --name pathlight -p 3000:3000 \
  -e NODE_ENV=production \
  -e OLLAMA_HOST=http://host.docker.internal:11434 \
  -e OLLAMA_MODEL=qwen3.5:9b \
  --add-host host.docker.internal:host-gateway \
  pathlight
```

Or use Docker Compose:

```bash
docker compose up --build
```

The container listens on port 3000.

> Docker requires access to the Docker daemon. If your user is not in the `docker` group, run the Docker commands with `sudo` or ask an administrator.

## Environment variables

| Variable | Default | Description |
| --- | --- | --- |
| `OLLAMA_HOST` | `http://localhost:11434` | Ollama server URL. |
| `OLLAMA_MODEL` | `qwen3.5:9b` | Ollama model used for chat. |
| `PORT` | `3000` | Port for the Next.js server. |

## Privacy and safety

- Chat history is held in memory and lost when the server restarts.
- The app does not ask for names, addresses, or other personal information.
- This tool is not a substitute for professional medical or emergency care.
- If you or someone else is in immediate danger, call 911 or go to the nearest emergency room.
- For 24/7 crisis support in the U.S., call or text 988.
