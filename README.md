# Snehal Maheshwari — Portfolio

A scroll-driven 3D journey portfolio built with **Nuxt 4**, **Tailwind v4**, **GSAP ScrollTrigger**, and **Lenis**.

The home page pins a full-viewport `<canvas>` and scrubs a 120-frame image sequence ("Code → Intelligence": wireframe UI panels assemble → connect into a living system → dissolve into a neural lattice → converge into a radiant core) in sync with scroll, while glassmorphic chapter cards narrate the work.

## Setup

```bash
npm install
npm run frames   # generate the canvas image sequence (public/sequence/)
npm run dev      # http://localhost:3000
```

Two frame folders: `public/sequence/` holds the **real** (AI-video) frames and is git-tracked; `public/sequence_default/` holds generated placeholders and is gitignored. The generator only ever writes to `sequence_default/` — it will never overwrite your real frames — and the app probes `sequence/` at runtime, falling back to the placeholders automatically. `npm run build` regenerates placeholders via `prebuild` only when neither folder has frames.

## How the scroll journey works

- `sequence.config.mjs` — single source of truth for the sequence (folder, naming, count, size). Shared by the generator script and the app.
- `scripts/generate-frames.mjs` — deterministic placeholder-frame generator (seeded SVG → WebP via sharp).
- `app/plugins/scroll.client.ts` — registers GSAP ScrollTrigger + drives Lenis smooth scrolling from gsap's ticker.
- `app/composables/useFramePreloader.ts` — decodes **all** frames before the scroll scrubber initializes (no flicker), with a progress preloader.
- `app/composables/useCanvasSequence.ts` — DPR-aware cover-fit canvas painting, integer frame snapping.
- `app/components/journey/ScrollJourney.vue` — the pinned section: master timeline (`end: '+=500%'`, `scrub: 0.6`), hero exit, chapter card choreography.
- `app/assets/data/journey.ts` — chapter copy + timeline fractions. **The `career` chapter is placeholder copy — replace it with your real roles.**

Reduced-motion users get a static poster + stacked chapters (no pin, no scrub).

## Replacing the placeholder sequence with AI-generated frames

The placeholder frames are generated procedurally so the site works out of the box. For a cinematic upgrade, generate a video with an AI model and extract frames — **no code changes needed**.

**1. Generate a clip** (Runway Gen-4 / Sora / Kling / Veo — 16:9, 5–8 s, one continuous shot):

> Dark cinematic 3D abstract sequence on a near-black background (#050507). Act 1: thin glowing wireframe user-interface panels and lines of code made of light — sky blue and soft indigo — assemble themselves in dark space, snapping into a clean structured grid like a living application. Act 2: the panels dissolve into hundreds of tiny luminous particles that drift and re-form into a slowly rotating neural network — glowing nodes connected by thin bright edges, like a synthetic brain. Act 3: the network contracts and merges into a single radiant core of light. Slow continuous camera push-in, seamless motion, no cuts, no text, no logos, no hands, elegant minimal dark tech aesthetic, high detail, 16:9.

Tips: append *"starts almost still and ends almost still"* (stable pin entry/exit), generate 2–3 seeds and pick the smoothest, and keep the subject centered — portrait phones crop the sides.

**2. Extract exactly 120 frames** (`DUR` = clip length in seconds, e.g. 6 → `fps=20`):

```bash
ffmpeg -i journey.mp4 -vf "fps=120/DUR,scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900" \
  -frames:v 120 -c:v libwebp -quality 82 public/sequence/frame_%04d.webp
```

**3. Done.** Frames land in the tracked `public/sequence/` folder and the app picks them up automatically. If you keep a different frame count, update `count` in `sequence.config.mjs` — chapter timings are fractions, so nothing else changes.

## Adding your images

- **Project screenshots** → `public/images/projects/<slug>.webp` (e.g. `allernote.webp`) — the home showcase uses them automatically; until a file exists it shows a branded fallback naming the exact path.
- **Company logos** → `public/images/companies/<id>.webp` per `app/assets/data/experience.ts` — initials tiles show until then.

## TODOs left in code

- `app/assets/data/experience.ts` — replace placeholder companies/roles/dates (+ drop logos, above).
- `app/assets/data/journey.ts` — replace the placeholder `career` chapter with real roles/dates.
- `app/layouts/default.vue` — real GitHub/LinkedIn URLs (`GITHUB_URL`, `LINKEDIN_URL`); optionally add `public/resume.pdf`.
- `github-profile/README.md` — copy into your `github.com/<username>/<username>` repo and fill the placeholders (profile README).

## Production

```bash
npm run build
node .output/server/index.mjs
```
