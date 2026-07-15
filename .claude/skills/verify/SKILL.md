---
name: verify
description: Build, launch, and drive this portfolio to verify changes — dev server, scroll-journey behaviors, prod build.
---

# Verifying the portfolio

## Launch

```bash
npm run frames                  # only if public/sequence/ is missing (gitignored)
npm run dev                     # NOTE: port 3000 is often taken → server falls back to 3001; read the log
npm run build && PORT=3002 node .output/server/index.mjs   # prod
```

## SSR smoke (no browser)

All journey chapter copy must be in the HTML payload (SEO requirement — the pinned section is deliberately not `<ClientOnly>`):

```bash
curl -s http://localhost:3001/ | grep -o "AI-native experiences\|LLM pipelines people actually trust"
curl -s http://localhost:3001/ | grep -o '<html[^>]*>'    # must contain class="dark"
curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/sequence/frame_0060.webp
```

## Browser drive (the scroll journey only exists at runtime)

Playwright works headless (install in a scratch dir, `npx playwright install chromium`). The key flows:

1. Wait for the preloader (`text=Preparing the experience`) to **detach** — scrubbing is inert until all 120 frames decode.
2. Scroll with `page.mouse.wheel` (NOT `window.scrollTo` — Lenis owns wheel input; scrollTo fights it).
   Pin distance = 500% of viewport height; chapter fractions in `app/assets/data/journey.ts` map to scrollY = fraction × 5 × vh.
3. Assert frames advance: hash `canvas.toDataURL()` at each stop — every stop must yield a unique signature, both directions.
4. Probes that matter here: reverse scrub mid-pin, resize mid-pin, route to /projects and back (ghost ScrollTriggers), header "Get in touch" click (must Lenis-scroll to `#contact` with −80 offset — only works after preloader is gone; clicks during preload are ignored because Lenis is stopped).
5. Reduced-motion context (`reducedMotion: 'reduce'`): expect **zero** `<canvas>`, one `/sequence/` poster `<img>`, chapters stacked in flow.
6. Mobile viewport (390×844): cards bottom-centered, `document.documentElement.scrollWidth <= clientWidth`.

## Known noise (dev only — not app bugs)

- `[Vue warn] Extraneous non-props attributes … z-index: 999999` → Nuxt DevTools overlay.
- `requestfailed …/_nuxt/… ERR_ABORTED` during fast navigation → Vite HMR module aborts.
- `allernote.com` iframe refuses to render (`X-Frame-Options: deny`) on its case-study page — pre-existing; the page shows a fallback link.
