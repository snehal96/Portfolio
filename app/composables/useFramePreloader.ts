import { frameUrl, sequenceConfig } from '~~/sequence.config.mjs'

// Preloads the full frame sequence BEFORE the scroll scrubber initializes, so
// scrubbing never hits an undecoded frame (no flicker).
//
// Strategy: decoded HTMLImageElements, NOT createImageBitmap for all frames.
// 120 bitmaps at 1600×900 RGBA would pin ~660 MB of RAM and get the tab killed
// on iOS Safari; decoded <img> elements keep only the ~2.5 MB compressed data
// alive and let the browser manage its decode cache. Escape hatch if fast
// scrub reversals ever jank on Safari: keep a sliding window of ~24
// ImageBitmaps centered on the playhead and draw those instead.
export function useFramePreloader(options?: { concurrency?: number }) {
  const concurrency = options?.concurrency ?? 10
  const total = sequenceConfig.count

  const images = ref<(HTMLImageElement | undefined)[]>(new Array(total).fill(undefined))
  const loadedCount = ref(0)
  const requestedCount = ref(total)
  const done = ref(false)
  const failed = ref<number[]>([])
  // real frames when present, generated placeholders otherwise
  const activeFolder = ref(sequenceConfig.folder)
  const progress = computed(() =>
    requestedCount.value === 0 ? 1 : Math.min(1, loadedCount.value / requestedCount.value),
  )

  let startPromise: Promise<void> | null = null

  async function resolveFolder(): Promise<string> {
    try {
      const res = await fetch(frameUrl(0), { method: 'HEAD' })
      if (res.ok) return sequenceConfig.folder
    } catch {
      // network hiccup — fall through to placeholders
    }
    return sequenceConfig.fallbackFolder
  }

  async function loadOne(index: number) {
    const img = new Image()
    img.decoding = 'async'
    img.src = frameUrl(index, activeFolder.value)
    try {
      await img.decode()
      images.value[index] = img
    } catch {
      // decode() can reject under memory pressure even for valid images —
      // accept anything that actually loaded, only flag real failures
      if (img.complete && img.naturalWidth > 0) {
        images.value[index] = img
      } else {
        failed.value.push(index)
      }
    } finally {
      loadedCount.value++
    }
  }

  /**
   * Kick off preloading (idempotent). Pass `indices` to load a subset — the
   * reduced-motion branch only needs its single poster frame.
   */
  function start(indices?: number[]) {
    if (!import.meta.client) return Promise.resolve()
    if (startPromise) return startPromise

    const queue = indices ?? Array.from({ length: total }, (_, i) => i)
    requestedCount.value = queue.length

    startPromise = (async () => {
      activeFolder.value = await resolveFolder()
      let cursor = 0
      const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
        while (cursor < queue.length) {
          const index = queue[cursor++]
          if (index === undefined) break
          await loadOne(index)
        }
      })
      await Promise.all(workers)

      // a stray 404 must never leave a hole mid-scrub: backfill failed slots
      // with the nearest successfully loaded neighbor
      for (const index of failed.value) {
        for (let offset = 1; offset < total; offset++) {
          const candidate = images.value[index - offset] ?? images.value[index + offset]
          if (candidate) {
            images.value[index] = candidate
            break
          }
        }
      }
      done.value = true
    })()

    return startPromise
  }

  return { images, progress, loadedCount, total, done, failed, start, activeFolder }
}
