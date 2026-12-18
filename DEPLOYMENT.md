# Deployment

Pathlight is designed to run with local inference where possible. The app is a Next.js 16 application; chat requests go to an Ollama server configured by `OLLAMA_HOST`.

## Local development

```bash
npm install
ollama serve
ollama pull qwen3.5:9b
npm run dev
```

Open http://localhost:3000. Ensure Ollama is reachable at `http://localhost:11434` or set `OLLAMA_HOST` in the environment.

## Production with Docker

The included Dockerfile builds a production image and runs `npm start`. The container talks to Ollama on the host through `host.docker.internal`.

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

Docker requires access to the Docker daemon. If your user is not in the `docker` group, use `sudo` or ask an administrator.

## Production without Docker

Build and run the production server directly on a host that can reach Ollama:

```bash
npm ci
npm run build
npm run start
```

Set `PORT` if 3000 is already in use. Keep Ollama running and available to the Next.js process. Do not expose the Next.js server or Ollama without a reverse proxy, TLS, and access controls.

## Vercel and other hosted platforms

Vercel and similar serverless platforms can host the Next.js UI and API routes, but they cannot reliably reach an Ollama server running on your local machine. For a local-first deployment, self-host on a VM or private host with Ollama, or choose a hosted model provider only after an explicit privacy/data-flow review. If you use a hosted model, document what data is sent and update the privacy page.

## Canonical URL, sitemap, and robots

Set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin (for example `https://pathlight.example.com`) before building. Next.js emits `/sitemap.xml` and `/robots.txt` from that origin. Without it, production builds fall back to `http://localhost:3000` and log a warning; do not deploy that way. The sitemap includes the fourteen public routes, including the Spanish versions; `/api/` is disallowed in `robots.txt`.

## Health checks

`GET /api/health` returns `{"status":"ok"}`. Use it for container or load-balancer health checks.

## Offline/PWA

The production build includes a web app manifest and service worker. It caches key pages for offline browsing but does not cache `/api/chat`, because chat requires connectivity and is a POST request. Register the service worker only in production; the current setup does that. If you use a CDN or reverse proxy, make sure `/sw.js`, `/manifest.webmanifest`, and the cached routes are served with appropriate headers and that the service worker scope is `/`.

## Security headers and operations

The app sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` headers. Run `npm run lint`, `npm test`, and `npm run build` before deploying. GitHub Actions runs the same checks on pushes and pull requests. `/api/chat` has a 30-requests/10-minutes-per-IP limit and a 10 KB request-size guard. By default the limit is per-instance in memory. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` to share it across instances; the app fails closed if the shared store is unavailable.

Keep secrets in environment variables or a secret manager. Never commit `.env` files or provider keys. The app itself does not require API keys for local Ollama.

## Data and backups

The app does not store chat messages. Safety plans are encrypted in the user's browser and are not uploaded. There is no server-side user database to back up. If you add persistence later, define encryption, retention, deletion, and access controls before collecting any data.

## Resource data

State and territory agency contacts come from the SAMHSA 2022 National Directory, section “2022 State Substance Abuse Agencies.” The data is a historical snapshot. Verify contacts before relying on them. Local treatment lookups open FindTreatment.gov; municipal and county contacts vary by jurisdiction.