// Turns your AI-generated video into the canvas frame sequence.
//
//   npm run extract -- path/to/journey.mp4
//
// Why not ffmpeg straight to webp? Many ffmpeg builds (including Apple's and
// some Homebrew variants) ship WITHOUT the libwebp encoder ("Unknown encoder
// 'libwebp'"). PNG output is built into every ffmpeg, so we extract every
// frame as PNG, sample `sequenceConfig.count` of them evenly, and convert to
// WebP with sharp (already a dev dependency). No duration math needed either.

import { spawn } from 'node:child_process'
import { mkdtemp, readdir, rm, mkdir, stat } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { sequenceConfig, frameUrl } from '../sequence.config.mjs'

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const { count: COUNT, width: W, height: H } = sequenceConfig
const OUT_DIR = path.join(ROOT, 'public', sequenceConfig.folder.replace(/^\//, ''))

const video = process.argv[2]
if (!video) {
  console.error('Usage: npm run extract -- path/to/journey.mp4')
  process.exit(1)
}

function runFfmpeg(args) {
  return new Promise((resolve, reject) => {
    const proc = spawn('ffmpeg', args, { stdio: ['ignore', 'ignore', 'pipe'] })
    let stderr = ''
    proc.stderr.on('data', (d) => {
      stderr += d
    })
    proc.on('error', (err) => {
      if (err.code === 'ENOENT') {
        reject(new Error('ffmpeg not found on PATH. Install it first (macOS: `brew install ffmpeg`).'))
      } else {
        reject(err)
      }
    })
    proc.on('close', (code) => {
      if (code === 0) resolve(undefined)
      else reject(new Error(`ffmpeg exited with code ${code}:\n${stderr.split('\n').slice(-12).join('\n')}`))
    })
  })
}

async function main() {
  const tmp = await mkdtemp(path.join(os.tmpdir(), 'journey-frames-'))
  try {
    console.log(`[extract] decoding every frame of ${video} → PNG (${W}×${H} cover-crop)…`)
    await runFfmpeg([
      '-i', video,
      '-vf', `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}`,
      '-fps_mode', 'passthrough',
      path.join(tmp, 'all_%05d.png'),
    ])

    const all = (await readdir(tmp)).filter((f) => f.endsWith('.png')).sort()
    if (all.length === 0) throw new Error('ffmpeg produced no frames — is the input a valid video?')
    if (all.length < COUNT) {
      console.warn(
        `[extract] WARNING: video has only ${all.length} frames but the sequence needs ${COUNT} — frames will repeat. A ${Math.ceil(COUNT / 24)}s+ clip at 24fps avoids this.`,
      )
    }
    console.log(`[extract] ${all.length} frames decoded — sampling ${COUNT} evenly and converting to WebP…`)

    await mkdir(OUT_DIR, { recursive: true })
    const CHUNK = 8
    for (let start = 0; start < COUNT; start += CHUNK) {
      await Promise.all(
        Array.from({ length: Math.min(CHUNK, COUNT - start) }, (_, k) => {
          const i = start + k
          const srcIndex = COUNT === 1 ? 0 : Math.round((i * (all.length - 1)) / (COUNT - 1))
          const dest = path.join(ROOT, 'public', frameUrl(i).replace(/^\//, ''))
          return sharp(path.join(tmp, all[srcIndex])).webp({ quality: 82 }).toFile(dest)
        }),
      )
      process.stdout.write(`\r[extract] ${Math.min(start + CHUNK, COUNT)}/${COUNT}`)
    }
    process.stdout.write('\n')

    let total = 0
    for (let i = 0; i < COUNT; i++) {
      total += (await stat(path.join(ROOT, 'public', frameUrl(i).replace(/^\//, '')))).size
    }
    console.log(`[extract] done — ${COUNT} frames in public${sequenceConfig.folder}, total ${(total / 1024 / 1024).toFixed(1)} MB`)
    if (total > 15 * 1024 * 1024) {
      console.warn('[extract] WARNING: over 15 MB — consider lowering quality in this script or trimming the clip.')
    }
    console.log('[extract] the app picks these up automatically (real frames win over placeholders).')
  } finally {
    await rm(tmp, { recursive: true, force: true })
  }
}

main().catch((err) => {
  console.error(`\n[extract] ${err.message}`)
  process.exit(1)
})
