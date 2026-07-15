// Placeholder frame generator for the scroll-journey canvas sequence.
//
// Renders the "Code → Intelligence" story as deterministic SVGs and
// rasterizes them to WebP with sharp:
//   Phase A (t 0.00–0.25)  Assemble      — wireframe UI panels draw themselves
//   Phase B (t 0.25–0.50)  Systems       — panels connect, signal pulses flow
//   Phase C (t 0.50–0.75)  Metamorphosis — panels dissolve into a neural lattice
//   Phase D (t 0.75–1.00)  Convergence   — product satellites spiral into a core
//
// Deterministic: a seeded PRNG draws all randomness up front; each frame is a
// pure function of t. Re-run any time with `npm run frames`.
// No SVG filters (librsvg support is patchy) — glow is stacked opacity circles.
// Action stays inside the central ~45% width so portrait crops keep the subject.
//
// Replace these placeholders with AI-generated frames whenever you like — see
// README "Replacing the placeholder sequence".

import { mkdir, writeFile, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { sequenceConfig, frameUrl } from '../sequence.config.mjs'

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
// Placeholders ALWAYS go to the fallback folder — public/sequence/ belongs to
// the user's real (AI-video) frames and is never written by this script.
const OUT_DIR = path.join(ROOT, 'public', sequenceConfig.fallbackFolder.replace(/^\//, ''))
const { count: COUNT, width: W, height: H } = sequenceConfig
const CX = W / 2
const CY = H / 2

// ---------------------------------------------------------------- utilities
function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rand = mulberry32(1402)
const rr = (a, b) => a + rand() * (b - a)
const TAU = Math.PI * 2

const clamp01 = (x) => Math.min(1, Math.max(0, x))
const lerp = (a, b, p) => a + (b - a) * p
const easeInOutCubic = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2)
const easeInCubic = (p) => p * p * p
const easeOutCubic = (p) => 1 - Math.pow(1 - p, 3)
const smoothstep = (a, b, x) => {
  const p = clamp01((x - a) / (b - a))
  return p * p * (3 - 2 * p)
}
const n = (x) => Math.round(x * 100) / 100

const SKY = '#38bdf8'
const INDIGO = '#818cf8'
const HOT = '#e0f2fe'

/** Soft glowing node: three stacked circles, no filters. */
function glow(x, y, r, color, alpha) {
  if (alpha <= 0.004 || r <= 0) return ''
  const a = clamp01(alpha)
  return (
    `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 5)}" fill="${color}" fill-opacity="${n(0.07 * a)}"/>` +
    `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 2.6)}" fill="${color}" fill-opacity="${n(0.22 * a)}"/>` +
    `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${color}" fill-opacity="${n(0.9 * a)}"/>`
  )
}

/** Soft line: wide faint underlay + thin bright core. */
function softLine(x1, y1, x2, y2, color, alpha, w = 1) {
  if (alpha <= 0.004) return ''
  const a = clamp01(alpha)
  const pts = `x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"`
  return (
    `<line ${pts} stroke="${color}" stroke-opacity="${n(0.12 * a)}" stroke-width="${n(w * 3)}" stroke-linecap="round"/>` +
    `<line ${pts} stroke="${color}" stroke-opacity="${n(0.55 * a)}" stroke-width="${n(w)}" stroke-linecap="round"/>`
  )
}

// ------------------------------------------------------------------- panels
// Six wireframe "app" panels composed around center, inside the safe zone.
// [cx, cy] relative to canvas center; w/h full size.
const PANEL_SPECS = [
  { x: -230, y: -130, w: 200, h: 130 },
  { x: 0, y: -160, w: 230, h: 120 },
  { x: 235, y: -120, w: 190, h: 140 },
  { x: -225, y: 105, w: 210, h: 140 },
  { x: 20, y: 150, w: 240, h: 120 },
  { x: 235, y: 110, w: 180, h: 130 },
]

const panels = PANEL_SPECS.map((p, i) => {
  const jx = rr(-10, 10)
  const jy = rr(-8, 8)
  const cx = CX + p.x + jx
  const cy = CY + p.y + jy
  const lines = []
  const lineCount = 3 + Math.floor(rand() * 3) // 3–5 code lines
  for (let l = 0; l < lineCount; l++) {
    lines.push({
      w: rr(0.3, 0.82), // fraction of inner width
      indent: rand() < 0.35 ? rr(0.06, 0.16) : 0,
      color: rand() < 0.6 ? SKY : INDIGO,
    })
  }
  return {
    cx, cy, w: p.w, h: p.h,
    drawStart: 0.02 + i * 0.025,
    drawDur: 0.09,
    floatPhase: rr(0, TAU),
    floatSpeed: rr(0.7, 1.1),
    lines,
    hasChip: rand() < 0.7,
  }
})

/** Sampled perimeter of a rounded rect (for partial "drawing itself" stroke). */
function perimeterPoints(cx, cy, w, h, samples = 56) {
  const hw = w / 2
  const hh = h / 2
  const r = 10
  const pts = []
  // simple rounded-rect walk: 4 straight edges + 4 quarter arcs
  const segs = [
    (p) => [cx - hw + r + (w - 2 * r) * p, cy - hh], // top
    (p) => { const a = -TAU / 4 + (TAU / 4) * p; return [cx + hw - r + Math.cos(a) * r, cy - hh + r + Math.sin(a) * r] },
    (p) => [cx + hw, cy - hh + r + (h - 2 * r) * p], // right
    (p) => { const a = 0 + (TAU / 4) * p; return [cx + hw - r + Math.cos(a) * r, cy + hh - r + Math.sin(a) * r] },
    (p) => [cx + hw - r - (w - 2 * r) * p, cy + hh], // bottom
    (p) => { const a = TAU / 4 + (TAU / 4) * p; return [cx - hw + r + Math.cos(a) * r, cy + hh - r + Math.sin(a) * r] },
    (p) => [cx - hw, cy + hh - r - (h - 2 * r) * p], // left
    (p) => { const a = TAU / 2 + (TAU / 4) * p; return [cx - hw + r + Math.cos(a) * r, cy - hh + r + Math.sin(a) * r] },
  ]
  const per = samples / segs.length
  for (let i = 0; i < samples; i++) {
    const seg = Math.min(segs.length - 1, Math.floor(i / per))
    const p = (i - seg * per) / per
    pts.push(segs[seg](clamp01(p)))
  }
  pts.push(segs[0](0))
  return pts
}
panels.forEach((p) => { p.perimeter = perimeterPoints(p.cx, p.cy, p.w, p.h) })

function panelFloat(p, t) {
  return Math.sin(t * TAU * p.floatSpeed + p.floatPhase) * 5
}
/** Panel visibility: draws in during A, dissolves at start of C. */
function panelAlpha(p, t) {
  const drawn = easeOutCubic(clamp01((t - p.drawStart) / p.drawDur))
  return drawn * (1 - smoothstep(0.5, 0.57, t))
}

// Connections between panels (phase B)
const PANEL_EDGES = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [1, 3]]
const panelEdges = PANEL_EDGES.map(([a, b], i) => ({
  a, b,
  growStart: 0.26 + i * 0.008,
  pulse: i < 5 ? { speed: rr(1.6, 2.6), phase: rr(0, 1) } : null,
}))

// ------------------------------------------------------------------ lattice
// Fibonacci sphere → evenly spread 3D points, projected with perspective.
const N = 110
const LATTICE_R = 230
const FOCAL = 1000
const spherePts = []
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2
  const rad = Math.sqrt(1 - y * y)
  const theta = i * Math.PI * (3 - Math.sqrt(5))
  spherePts.push([Math.cos(theta) * rad, y, Math.sin(theta) * rad])
}
/** Projected screen position + depth scale of lattice point i at time t. */
function latticePos(i, t) {
  const rot = 0.4 + t * 2.4
  const [x0, y0, z0] = spherePts[i]
  const x = x0 * Math.cos(rot) + z0 * Math.sin(rot)
  const z = -x0 * Math.sin(rot) + z0 * Math.cos(rot)
  const s = FOCAL / (FOCAL + z * LATTICE_R)
  return { x: CX + x * LATTICE_R * s, y: CY + y0 * LATTICE_R * s * 0.92, depth: s }
}
// k-nearest-neighbor edges in 3D (rotation preserves neighborhoods)
const latticeEdges = []
{
  const seen = new Set()
  for (let i = 0; i < N; i++) {
    const d = spherePts
      .map((q, j) => [j, (q[0] - spherePts[i][0]) ** 2 + (q[1] - spherePts[i][1]) ** 2 + (q[2] - spherePts[i][2]) ** 2])
      .filter(([j]) => j !== i)
      .sort((a, b) => a[1] - b[1])
    for (const [j] of d.slice(0, 2)) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`
      if (!seen.has(key)) { seen.add(key); latticeEdges.push([i, j]) }
    }
  }
}
const latticePulses = Array.from({ length: 6 }, () => ({
  edge: latticeEdges[Math.floor(rand() * latticeEdges.length)],
  speed: rr(1.4, 2.4),
  phase: rr(0, 1),
}))

// ---------------------------------------------------------------- particles
// Every particle carries a position for each layout; the frame lerps between
// them so phase boundaries are perfectly continuous.
const CLUSTERS = 5
const clusterCounts = new Array(CLUSTERS).fill(0)
const particles = []
for (let i = 0; i < N; i++) {
  const panel = panels[i % panels.length]
  // anchor on the panel: perimeter point or a code-line position
  let anchor
  if (rand() < 0.55) {
    anchor = panel.perimeter[Math.floor(rand() * panel.perimeter.length)]
  } else {
    const li = Math.floor(rand() * panel.lines.length)
    const innerW = panel.w - 28
    anchor = [
      panel.cx - innerW / 2 + rand() * innerW * panel.lines[li].w,
      panel.cy - panel.h / 2 + 34 + li * ((panel.h - 44) / panel.lines.length),
    ]
  }
  const cluster = i % CLUSTERS
  particles.push({
    scatter: [CX + rr(-560, 560), CY + rr(-330, 330)],
    driftPhase: rr(0, TAU),
    driftAmp: rr(8, 26),
    arriveStart: 0.015 + rand() * 0.13, // A: fly to panel
    anchor,
    panel,
    mig: rand(), // C: migration stagger
    lattice: i,
    cluster,
    clusterRank: clusterCounts[cluster]++,
    size: rr(1.6, 3.1),
    color: rand() < 0.62 ? SKY : INDIGO,
    tw: rr(0, TAU), // twinkle phase
  })
}

/** Cluster center at time t (pentagon orbit that spirals into the core). */
function clusterCenter(c, t) {
  const spiral = easeInCubic(smoothstep(0.84, 0.965, t))
  const R = 210 * (1 - spiral)
  const ang = (c / CLUSTERS) * TAU - 0.35 + (t - 0.75) * 1.1 + spiral * 1.6
  return [CX + Math.cos(ang) * R, CY + Math.sin(ang) * R * 0.88]
}

/** Particle position + alpha at time t — one continuous piecewise journey. */
function particleAt(pt, t) {
  const drift = [
    pt.scatter[0] + Math.sin(t * TAU * 0.6 + pt.driftPhase) * pt.driftAmp,
    pt.scatter[1] + Math.cos(t * TAU * 0.5 + pt.driftPhase) * pt.driftAmp,
  ]
  const fy = panelFloat(pt.panel, t)
  const anchored = [pt.anchor[0], pt.anchor[1] + fy]

  // A → sit on panel
  const arrive = easeInOutCubic(clamp01((t - pt.arriveStart) / 0.11))
  let x = lerp(drift[0], anchored[0], arrive)
  let y = lerp(drift[1], anchored[1], arrive)
  let alpha = lerp(0.45, 0.8, arrive)
  let size = pt.size

  // C → migrate to lattice
  const migStart = 0.5 + pt.mig * 0.14
  const mig = easeInOutCubic(clamp01((t - migStart) / 0.1))
  if (mig > 0) {
    const lp = latticePos(pt.lattice, t)
    x = lerp(x, lp.x, mig)
    y = lerp(y, lp.y, mig)
    alpha = lerp(alpha, 0.9 * lerp(0.55, 1, (lp.depth - 0.8) / 0.5), mig)
    size = lerp(size, pt.size * lerp(0.75, 1.25, (lp.depth - 0.8) / 0.5), mig)
  }

  // D → gather into product clusters, then spiral into the core
  const toCluster = easeInOutCubic(smoothstep(0.75, 0.84, t))
  if (toCluster > 0) {
    const [ccx, ccy] = clusterCenter(pt.cluster, t)
    const spiral = easeInCubic(smoothstep(0.84, 0.965, t))
    const ringR = lerp(42, 7, spiral)
    const ringAng = (pt.clusterRank / Math.max(1, clusterCounts[pt.cluster])) * TAU + (t - 0.75) * 2.2
    const cx2 = ccx + Math.cos(ringAng) * ringR
    const cy2 = ccy + Math.sin(ringAng) * ringR
    x = lerp(x, cx2, toCluster)
    y = lerp(y, cy2, toCluster)
    // merge into the core glow near the end
    alpha = lerp(alpha, lerp(0.9, 0.3, spiral), toCluster)
    size = lerp(size, pt.size * lerp(1, 0.65, spiral), toCluster)
  }

  // gentle twinkle throughout
  alpha *= 0.88 + 0.12 * Math.sin(t * TAU * 1.3 + pt.tw)
  return { x, y, alpha, size }
}

// ------------------------------------------------------------ frame render
function renderFrame(idx) {
  const t = COUNT === 1 ? 0 : idx / (COUNT - 1)
  const parts = []

  // background: near-black with a faint blue-black radial center
  parts.push(
    `<rect width="${W}" height="${H}" fill="#050507"/>`,
    `<ellipse cx="${CX}" cy="${CY}" rx="${W * 0.55}" ry="${H * 0.62}" fill="url(#bgGlow)"/>`,
  )
  // dim static stars (outside the action, outside the zoom group)
  for (let i = 0; i < 10; i++) {
    const sx = (i * 0.618 + 0.07) % 1
    const sy = (i * 0.377 + 0.13) % 1
    parts.push(`<circle cx="${n(80 + sx * (W - 160))}" cy="${n(50 + sy * (H - 100))}" r="1.1" fill="#7dd3fc" fill-opacity="0.12"/>`)
  }

  const zoom = 1 + 0.08 * t
  const g = []

  // --- panels (A/B) -------------------------------------------------------
  for (const p of panels) {
    const a = panelAlpha(p, t)
    if (a <= 0.004) continue
    const fy = panelFloat(p, t)
    const drawP = easeOutCubic(clamp01((t - p.drawStart) / p.drawDur))
    const dis = 1 - smoothstep(0.5, 0.57, t)
    // partial perimeter polyline — the panel "draws itself"
    const upto = Math.max(2, Math.floor(drawP * p.perimeter.length))
    const pts = p.perimeter.slice(0, upto).map(([x, y]) => `${n(x)},${n(y + fy)}`).join(' ')
    g.push(
      `<polyline points="${pts}" fill="none" stroke="${SKY}" stroke-opacity="${n(0.5 * a)}" stroke-width="1.4" stroke-linejoin="round"/>`,
      `<polyline points="${pts}" fill="none" stroke="${SKY}" stroke-opacity="${n(0.1 * a)}" stroke-width="4" stroke-linejoin="round"/>`,
    )
    const left = p.cx - p.w / 2
    const top = p.cy - p.h / 2 + fy
    if (drawP > 0.5) {
      const ha = (drawP - 0.5) * 2 * a
      g.push(`<rect x="${n(left + 8)}" y="${n(top + 8)}" width="${n(p.w - 16)}" height="14" rx="4" fill="${SKY}" fill-opacity="${n(0.16 * ha)}"/>`)
      g.push(`<circle cx="${n(left + 16)}" cy="${n(top + 15)}" r="2.6" fill="${SKY}" fill-opacity="${n(0.7 * ha)}"/>`)
      g.push(`<circle cx="${n(left + 25)}" cy="${n(top + 15)}" r="2.6" fill="${INDIGO}" fill-opacity="${n(0.6 * ha)}"/>`)
    }
    // code lines appear one by one once the outline is half drawn
    const innerW = p.w - 28
    p.lines.forEach((ln, li) => {
      const la = clamp01((drawP - 0.55 - li * 0.09) / 0.1) * a * dis
      if (la <= 0.004) return
      const ly = top + 34 + li * ((p.h - 44) / p.lines.length)
      g.push(`<rect x="${n(left + 14 + ln.indent * innerW)}" y="${n(ly)}" width="${n(innerW * ln.w * la)}" height="6" rx="3" fill="${ln.color}" fill-opacity="${n(0.4 * la)}"/>`)
    })
    if (p.hasChip && drawP > 0.9) {
      g.push(`<rect x="${n(left + p.w - 46)}" y="${n(top + p.h - 26)}" width="32" height="12" rx="6" fill="${INDIGO}" fill-opacity="${n(0.3 * a)}"/>`)
    }
  }

  // --- panel connections + signal pulses (B) ------------------------------
  for (const e of panelEdges) {
    const growP = easeInOutCubic(clamp01((t - e.growStart) / 0.06))
    const fade = 1 - smoothstep(0.48, 0.55, t)
    const a = growP * fade
    if (a <= 0.004) continue
    const pa = panels[e.a]
    const pb = panels[e.b]
    const A = [pa.cx, pa.cy + panelFloat(pa, t)]
    const B = [pb.cx, pb.cy + panelFloat(pb, t)]
    const Bx = lerp(A[0], B[0], growP)
    const By = lerp(A[1], B[1], growP)
    g.push(softLine(A[0], A[1], Bx, By, SKY, 0.5 * a, 1))
    if (e.pulse && growP >= 1 && t > 0.3) {
      for (let k = 0; k < 3; k++) {
        const pp = ((t * e.pulse.speed + e.pulse.phase) % 1) - k * 0.035
        if (pp < 0 || pp > 1) continue
        g.push(glow(lerp(A[0], B[0], pp), lerp(A[1], B[1], pp), 2.6 - k * 0.6, HOT, a * (1 - k * 0.3)))
      }
    }
  }

  // --- lattice edges + pulses (C) ------------------------------------------
  const latticeIn = smoothstep(0.6, 0.72, t) * (1 - smoothstep(0.78, 0.86, t))
  if (latticeIn > 0.004) {
    for (const [i, j] of latticeEdges) {
      const A = latticePos(i, t)
      const B = latticePos(j, t)
      const depth = ((A.depth + B.depth) / 2 - 0.8) / 0.5
      g.push(softLine(A.x, A.y, B.x, B.y, rand01Static(i * 31 + j) < 0.6 ? SKY : INDIGO, latticeIn * lerp(0.16, 0.5, depth), 0.8))
    }
    for (const pl of latticePulses) {
      const A = latticePos(pl.edge[0], t)
      const B = latticePos(pl.edge[1], t)
      const pp = (t * pl.speed + pl.phase) % 1
      g.push(glow(lerp(A.x, B.x, pp), lerp(A.y, B.y, pp), 2.4, HOT, latticeIn))
    }
  }

  // --- cluster scaffolding (D) ---------------------------------------------
  const clusterIn = smoothstep(0.76, 0.84, t) * (1 - smoothstep(0.9, 0.955, t))
  if (clusterIn > 0.004) {
    for (let c = 0; c < CLUSTERS; c++) {
      const [ccx, ccy] = clusterCenter(c, t)
      g.push(softLine(ccx, ccy, CX, CY, INDIGO, 0.3 * clusterIn, 0.8))
      g.push(glow(ccx, ccy, 3.4, SKY, 0.5 * clusterIn))
    }
  }

  // --- the core (D) ---------------------------------------------------------
  const core = smoothstep(0.85, 0.965, t)
  if (core > 0.004) {
    const pulse = t > 0.94 ? 1 + 0.015 * Math.sin((t - 0.94) * 40) : 1
    g.push(
      `<circle cx="${CX}" cy="${CY}" r="${n(300 * core * pulse)}" fill="url(#coreFar)"/>`,
      `<circle cx="${CX}" cy="${CY}" r="${n(150 * core * pulse)}" fill="url(#coreMid)"/>`,
      `<circle cx="${CX}" cy="${CY}" r="${n(56 * core * pulse)}" fill="url(#coreHot)"/>`,
    )
    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * TAU + t * 5
      const rad = 46 + k * 9
      g.push(glow(CX + Math.cos(ang) * rad, CY + Math.sin(ang) * rad * 0.85, 1.8, k % 2 ? SKY : HOT, core * 0.8))
    }
  }

  // --- particles (every phase) ----------------------------------------------
  for (const pt of particles) {
    const { x, y, alpha, size } = particleAt(pt, t)
    g.push(glow(x, y, size, pt.color, alpha))
  }

  parts.push(`<g transform="translate(${CX} ${CY}) scale(${n(zoom)}) translate(${-CX} ${-CY})">${g.join('')}</g>`)

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<radialGradient id="bgGlow"><stop offset="0%" stop-color="#0a0f1e"/><stop offset="100%" stop-color="#050507" stop-opacity="0"/></radialGradient>
<radialGradient id="coreHot"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="55%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></radialGradient>
<radialGradient id="coreMid"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.55"/><stop offset="100%" stop-color="#6366f1" stop-opacity="0"/></radialGradient>
<radialGradient id="coreFar"><stop offset="0%" stop-color="#6366f1" stop-opacity="0.22"/><stop offset="100%" stop-color="#050507" stop-opacity="0"/></radialGradient>
</defs>
${parts.join('\n')}
</svg>`
}

// deterministic per-index hash for edge color choice (stable across frames)
function rand01Static(i) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

// -------------------------------------------------------------------- main
async function main() {
  const ifMissing = process.argv.includes('--if-missing')
  if (ifMissing) {
    const allExist = (folder) =>
      Array.from({ length: COUNT }, (_, i) =>
        existsSync(path.join(ROOT, 'public', frameUrl(i, folder).replace(/^\//, ''))),
      ).every(Boolean)
    if (allExist(sequenceConfig.folder)) {
      console.log(`[frames] real frames present in public${sequenceConfig.folder} — skipping placeholder generation.`)
      return
    }
    if (allExist(sequenceConfig.fallbackFolder)) {
      console.log(`[frames] placeholders already present — skipping (remove public${sequenceConfig.fallbackFolder} to regenerate).`)
      return
    }
  }

  await mkdir(OUT_DIR, { recursive: true })
  console.log(`[frames] rendering ${COUNT} frames (${W}×${H}) → ${path.relative(ROOT, OUT_DIR)}`)
  const t0 = Date.now()
  const CHUNK = 8
  for (let start = 0; start < COUNT; start += CHUNK) {
    await Promise.all(
      Array.from({ length: Math.min(CHUNK, COUNT - start) }, (_, k) => {
        const idx = start + k
        const file = path.join(ROOT, 'public', frameUrl(idx, sequenceConfig.fallbackFolder).replace(/^\//, ''))
        return sharp(Buffer.from(renderFrame(idx)), { density: 96 })
          .webp({ quality: 82 })
          .toFile(file)
      }),
    )
    process.stdout.write(`\r[frames] ${Math.min(start + CHUNK, COUNT)}/${COUNT}`)
  }
  process.stdout.write('\n')

  let total = 0
  let min = Infinity
  let max = 0
  for (let i = 0; i < COUNT; i++) {
    const s = await stat(path.join(ROOT, 'public', frameUrl(i, sequenceConfig.fallbackFolder).replace(/^\//, '')))
    total += s.size
    min = Math.min(min, s.size)
    max = Math.max(max, s.size)
  }
  const kb = (b) => `${Math.round(b / 1024)} KB`
  console.log(`[frames] done in ${((Date.now() - t0) / 1000).toFixed(1)}s — ${COUNT} files, ${kb(min)}–${kb(max)}/frame, total ${(total / 1024 / 1024).toFixed(1)} MB`)
  if (total > 12 * 1024 * 1024) console.warn('[frames] WARNING: sequence exceeds 12 MB — consider lowering quality or size.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
