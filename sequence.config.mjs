// Single source of truth for the scroll-journey image sequence.
// Imported by BOTH the Node generator (scripts/generate-frames.mjs) and the
// Nuxt app (composables).
//
// Two folders:
//   folder          → YOUR real frames (AI-video extraction, git-tracked).
//   fallbackFolder  → generated placeholders (gitignored, `npm run frames`).
// The app probes `folder` at runtime and silently falls back, so the site
// works before the real frames land. Drop files into public/sequence/ using
// this naming and update `count` if it differs — nothing else changes
// (chapter ranges are 0–1 fractions).
export const sequenceConfig = {
  folder: '/sequence', // under public/ — your real frames
  fallbackFolder: '/sequence_default', // generated placeholders
  prefix: 'frame_',
  startIndex: 1, // first file number → frame_0001
  padLength: 4,
  extension: 'webp',
  count: 120,
  width: 1600,
  height: 900,
}

/** URL for the i-th frame (0-based) inside `folder` (or an explicit folder). */
export function frameUrl(i, folder = sequenceConfig.folder) {
  const c = sequenceConfig
  return `${folder}/${c.prefix}${String(c.startIndex + i).padStart(c.padLength, '0')}.${c.extension}`
}
