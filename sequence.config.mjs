// Single source of truth for the scroll-journey image sequence.
// Imported by BOTH the Node generator (scripts/generate-frames.mjs) and the
// Nuxt app (composables). To swap in AI-generated frames, drop files into
// public/sequence/ using this naming and update `count` if it differs —
// nothing else in the app needs to change (chapter ranges are 0–1 fractions).
export const sequenceConfig = {
  folder: '/sequence', // under public/
  prefix: 'frame_',
  startIndex: 1, // first file number → frame_0001
  padLength: 4,
  extension: 'webp',
  count: 120,
  width: 1600,
  height: 900,
}

/** URL for the i-th frame (0-based). */
export function frameUrl(i) {
  const c = sequenceConfig
  return `${c.folder}/${c.prefix}${String(c.startIndex + i).padStart(c.padLength, '0')}.${c.extension}`
}
