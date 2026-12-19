# Pathlight

A private, local-first web app for coping strategies and de-escalation guidance. It uses an Ollama model running on the same machine and keeps chat sessions in memory only.

## Features

- Chat interface for coping strategies and de-escalation.
- Voice input with the browser speech recognizer and spoken English responses with the browser speech synthesizer, preferring a female English voice when available.
- Quick actions for common needs.
- Coping toolkit with grounding, breathing, urge surfing, reaching out, state change, and relapse-prevention exercises.
- Spanish coping content, clearly marked as a draft pending clinical and lived-experience review.
- Spanish safety-plan draft, clearly marked as pending clinical and lived-experience review.
- Spanish privacy and offline pages, clearly marked as drafts pending legal and plain-language review.
- Installable PWA basics with an offline fallback and cached static pages.
- Calm motion mode with reduced-motion-aware transitions and an in-app calm toggle.
- Local support resource page with national crisis lines, a state/territory agency lookup, a ZIP-based FindTreatment.gov lookup, and local municipal help guidance.
- Persistent navigation with a crisis-help bar, responsive mobile menu, and current-page highlighting.
- Municipal resource pilot with official public health agency pages and general contact lines for eighteen selected U.S. cities and counties.
- Spanish local resources page, clearly marked as a draft pending clinical and plain-language review.
- Spanish municipal resource pilot, clearly marked as a draft pending review.
- Private browser-encrypted safety plan with warning signs, coping steps, contacts, reasons to keep going, and emergency steps.
- No persistent server-side storage of messages or personal information. Chat is held in memory only, and the safety plan is encrypted in the browser and stored only in that browser's local storage.
- Optional Ollama model selection via `OLLAMA_MODEL`.

## Voice input and spoken responses

The home page includes a **Mic** button for browser speech-to-text and a **Voice responses** toggle. When voice responses are on, assistant replies are spoken through the browser's speech synthesizer using an English female voice when one is available; if not, it uses the first English voice or the system default. The initial welcome message is not spoken automatically, and each assistant message has a **Listen** button for manual playback. **Stop voice** interrupts playback.

Speech recognition and synthesis run entirely in the browser. The app does not upload audio to Pathlight. Microphone access is requested only when you press **Mic**. Support depends on the browser and operating system; if speech input is unavailable, typing still works. Voice selection depends on the voices installed on the device.

## Companion personality

The chat system prompt is composed from:

- `agent/IDENTITY.md`
- `agent/SOUL.md`
- `agent/AGENT.md`

The agent protocol prioritizes emergency response, then user autonomy and support. It is designed for supportive engagement, not retention lock-in or guilt-based follow-up.

The chat API also includes a deterministic emergency phrase check that returns emergency guidance before calling the model.

## Emergency handling

The chat includes a deterministic emergency phrase check before calling the model. Detected overdose, self-harm, suicide, threats to others, or severe withdrawal with physical risk returns a fixed reply directing the user to call emergency services now (911 in the U.S.; 988 for U.S. crisis support) and not to stay in the chat instead of calling. Detection is intentionally conservative but not complete; it is not a substitute for emergency services or clinical supervision.

## Navigation

A persistent header links to Chat, Coping, Resources, Safety Plan, Content status, and Privacy, with current-page highlighting. On small screens it collapses into a Menu/Close panel that also includes Offline and a Spanish draft link. A blue crisis bar above the header points to emergency and 988 help and links to `/resources`.

## Resource data coverage

`/resources` includes national contacts, a state and territory single-state-agency lookup, a ZIP-based FindTreatment.gov treatment lookup, and local municipal help guidance. The state lookup contains 59 entries: the 50 states, the District of Columbia, and eight U.S. territories. Source: SAMHSA's 2022 National Directory of Drug and Alcohol Abuse Treatment Facilities, section “2022 State Substance Abuse Agencies,” retrieved 2026-12-17.

Local municipal and county contacts vary by jurisdiction. The page uses 211 and FindTreatment.gov ZIP search as the current local lookup paths instead of a static list of every city and town. Verify contact details before relying on them.

`/resources/municipalities` is a pilot directory of eighteen official public health agency pages and general department contact lines: Baltimore, Chicago, Houston, Los Angeles County, New York City, Philadelphia, Seattle/King County, Bernalillo County, Denver, San Francisco, Austin, Phoenix, Minneapolis, Atlanta, Boston, San Diego, Nashville, and Columbus. It is a start-point directory, not an exhaustive list of every city, county, or local provider. Each entry includes the agency page, a general line when available, and the date it was verified. Verify hours, eligibility, and current details before relying on them.

## Coping toolkit

`/coping` provides self-paced exercises for hard moments: 5-4-3-2-1 grounding, slow box breathing, urge surfing, reaching out, changing state, and a relapse-prevention check. It includes a print button and links to the safety plan and local resources. The page states that these are general coping skills, not a substitute for medical or mental health care.

## Spanish content

`/coping/es` is a Spanish draft of the coping toolkit. It includes the same exercise set, emergency guidance, and links to the safety plan and local resources. It is explicitly labeled as pending clinical and lived-experience review. Treat it as a working translation, not a clinically reviewed clinical protocol.

## Spanish safety plan

`/safety-plan/es` is a Spanish draft of the private safety-plan form. It uses the same local-only encrypted storage key as the English form, so an English plan can be unlocked on the Spanish page with the same passphrase. The form is labeled as pending clinical and lived-experience review. The encryption logic is shared in `lib/safety-plan-crypto.ts`.

## Spanish privacy and offline

`/privacy/es` is a Spanish draft of the privacy page. It includes the same no-accounts, chat-memory, browser-local safety-plan, no-location/no-tracking, server-log, and deletion guidance, with a pending legal/plain-language review note.

`/offline/es` is a Spanish draft of the offline page. It explains that chat needs connectivity while cached pages and a browser-saved safety plan may still be available, and keeps the 911/988 emergency guidance.

Both pages are linked from the English `/privacy` and `/offline` pages and are included in `/content`.

## Spanish local resources

`/resources/es` is a Spanish draft of the local resources page. It translates the national contact lines, treatment/housing/harm-reduction guidance, how-to-find-local-help steps, and the SAMHSA 2022 data-coverage note. It links to the Spanish safety plan and coping toolkit, and links to the English-only municipal resource pilot with a verification reminder. The page is labeled as pending clinical and plain-language review.

The Spanish privacy and offline pages are linked from the English `/privacy` and `/offline` pages and are included in `/content`. `/resources/es` is linked from `/resources` and is also included in `/content`.

## Spanish municipal pilot

`/resources/municipalities/es` is a Spanish draft of the municipal resource pilot. It translates the guidance and notes for all 18 entries while keeping agency names and official pages as published. It links back to the English pilot, `/resources/es`, and the Spanish safety plan. It is labeled as pending review and warns that agency names/official pages may remain in English.

## Content review status

`/content` is a public status view for what has been reviewed and what remains pending. It lists the app's main pages, their status, review notes, a review checklist, and placeholder sign-off fields. It is not a formal clinical or legal review record. Treat the Spanish drafts and the resource-data refresh as open work until a named reviewer records approval.

## Offline/PWA basics

Pathlight includes a web app manifest and a service worker. In production, the service worker caches the app shell and key pages (`/`, `/coping`, `/privacy`, `/resources`, `/safety-plan`, `/offline`) so they can open from cache when the network is unavailable. Chat is not cached: `/api/chat` is a POST and requires connectivity. The `/offline` page explains what may still work and directs users to emergency services when needed.

The service worker is registered only in production builds. It is additive: if registration or caching fails, the app still works online. The app includes a 180x180 apple-touch-icon and safe-area-aware top/bottom padding so a standalone home-screen experience can account for notches and home indicators.

## Motion and calm mode

Pathlight uses short, purposeful motion to show state changes and next steps. A Calm motion toggle in the footer and mobile menu reduces animation, transitions, and hover lifts. The setting is persisted in the browser; OS-level reduced motion always wins. Motion is never the only carrier of essential information, and emergency guidance stays static.

## Brand assets

The abstract hero artwork was generated locally with the installed FLUX.2 Klein 4B / ComfyUI stack, then composited with Pillow and Lato. The AI source files contain no text or people; all lettering is rendered so copy stays crisp and reviewable.

- Source artwork: `assets/brand/generated/` — landscape, square, and portrait masters.
- Exports: `assets/brand/exports/` — OG variants, social square/portrait cards, logo lockups, icon sizes, and Android adaptive icons.
- Web copies: `public/og.png`, `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png`, `app/apple-icon.png`, `app/favicon.ico`, and `public/brand/`.
- Generator: `scripts/generate-brand-assets.py`. It requires Pillow and the source artwork in `assets/brand/generated/`.
- Preview: `assets/brand/previews/contact-sheet.png`.
- Manifest: `assets/brand/MANIFEST.md` records the model, dimensions, prompts, and export list.

The icon set and logos are vector-like Pillow assets, not AI generations; they are sized for favicons, app icons, and maskable/PWA use. The AI artwork is abstract and hopeful, with no people or clinical claims. Review it before public use. The app currently uses the default OG image, icon set, and manifest icons; the social cards and logo exports are staged for the next visual/social pass.

## Tests and CI

Run `npm test` for emergency-detection, rate-limit, voice, and resource-dataset regression tests. Run `npm run lint` and `npm run build` before pushing. GitHub Actions runs lint, tests, and build on pushes and pull requests.

The `/api/health` endpoint returns `{"status":"ok"}` for health checks. The app sets basic security headers on responses. `/api/chat` is limited to 30 requests per 10 minutes per IP and rejects requests over 10 KB. It also caps model time at 120 seconds and caps in-memory chat sessions at 500 per instance. By default the limiter is per-instance in memory. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` to share the limit across instances; the app uses an Upstash Redis pipeline and fails closed if the shared store is unavailable.

## Safety plan

`/safety-plan` lets a user create a private plan with warning signs, coping steps, people/places to reach, reasons to keep going, and emergency steps. The plan is encrypted in the browser with Web Crypto (PBKDF2-SHA-256 + AES-GCM) and stored only in `localStorage` under a passphrase. It is not uploaded to the server. If the passphrase is lost, the saved plan cannot be recovered. The page also includes a delete action and print support.

## Tests

Run `npm test` for emergency-detection regression tests. The tests cover explicit emergency language and ordinary support requests.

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
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Public origin used for canonical URLs, Open Graph URLs, and the sitemap/robots files. Set this to your HTTPS origin in production (for example `https://pathlight.example.com`). |

See [DEPLOYMENT.md](DEPLOYMENT.md) for Docker, direct production, Vercel limitations, health checks, and operations notes.

## Privacy and safety

- Chat history is held in memory and lost when the server restarts.
- The chat does not ask for names, addresses, or other personal information. The optional safety plan asks you to fill in your own coping steps and contacts; that plan stays in your browser and is not uploaded.
- This tool is not a substitute for professional medical or emergency care.
- If you or someone else is in immediate danger, call 911 or go to the nearest emergency room.
- For 24/7 crisis support in the U.S., call or text 988.

## Review status

Pathlight is an early-support tool, not a clinically reviewed or legally cleared product. Clinical, lived-experience, and legal review are pending; `/content` lists the public status. Spanish content is draft. This tool is not a substitute for professional care or emergency services.

## Scope

Pathlight is a supportive coping and navigation tool. It is not medical care, emergency services, a crisis center, or a substitute for professional advice. It does not diagnose, prescribe, or guarantee outcomes. The safety plan is a private planning aid, not an emergency service.
