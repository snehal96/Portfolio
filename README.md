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

**2. Extract the frames** (needs ffmpeg on PATH — any build):

```bash
npm run extract -- path/to/journey.mp4
```

The script decodes every frame via ffmpeg as PNG, samples 120 evenly, and converts them to WebP with sharp. (Going through PNG is deliberate: many ffmpeg builds ship without the libwebp encoder and fail with `Unknown encoder 'libwebp'` — PNG output works everywhere.)

**3. Done.** Frames land in the tracked `public/sequence/` folder and the app picks them up automatically. If you change `count` in `sequence.config.mjs`, chapter timings are fractions, so nothing else changes.

## Adding your images

- **Project screenshots** → `public/images/projects/<slug>.webp` (e.g. `allernote.webp`) — the book pages use them automatically; until a file exists a branded fallback names the exact path.
- **Company logos** → `public/images/companies/{tiket,blibli,beautifulcode,volante}.webp` — the timeline shows initials tiles until then.

## Remaining TODOs

- Drop the images above (everything else is real data from the resume).
- Optionally add `public/resume.pdf` and link it from the layout footer.
- `github-profile/README.md` — copy into a repo named `snehal96` for your GitHub profile; fill the portfolio URL once deployed.

## Production

```bash
npm run build
node .output/server/index.mjs
```
