import { frameUrl, sequenceConfig } from '~~/sequence.config.mjs'

export function useFramePreloader(options?: { concurrency?: number }) {
  const concurrency = options?.concurrency ?? 8
  const total = sequenceConfig.count

  const images = ref<(HTMLImageElement | undefined)[]>(new Array(total).fill(undefined))
  const loadedCount = ref(0)
  const requestedCount = ref(total)
  const done = ref(false)
  const failed = ref<number[]>([])
  const activeFolder = ref(sequenceConfig.folder)
  const progress = computed(() =>
    requestedCount.value === 0 ? 1 : Math.min(1, loadedCount.value / requestedCount.value),
  )

  let startPromise: Promise<void> | null = null

  async function resolveFolder(): Promise<string> {
    return new Promise((resolve) => {
      const img = new Image()
      const timer = setTimeout(() => resolve(sequenceConfig.folder), 500)
      img.onload = () => {
        clearTimeout(timer)
        resolve(sequenceConfig.folder)
      }
      img.onerror = () => {
        clearTimeout(timer)
        resolve(sequenceConfig.fallbackFolder)
      }
      img.src = frameUrl(0, sequenceConfig.folder)
    })
  }

  async function loadOne(index: number) {
    const img = new Image()
    img.decoding = 'async'
    img.src = frameUrl(index, activeFolder.value)
    try {
      await img.decode()
      images.value[index] = img
    } catch {
      if (img.complete && img.naturalWidth > 0) {
        images.value[index] = img
      } else {
        failed.value.push(index)
      }
    } finally {
      loadedCount.value++
    }
  }

  function start(indices?: number[]) {
    if (!import.meta.client) return Promise.resolve()
    if (startPromise) return startPromise

    const queue = indices ?? Array.from({ length: total }, (_, i) => i)
    requestedCount.value = queue.length

    startPromise = new Promise<void>((resolve) => {
      // Safety timeout: ensure site UI & canvas reveal within 1200ms max even on slow mobile connections
      const maxTimer = setTimeout(() => {
        done.value = true
        resolve()
      }, 1200)

      ;(async () => {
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

        for (const index of failed.value) {
          for (let offset = 1; offset < total; offset++) {
            const candidate = images.value[index - offset] ?? images.value[index + offset]
            if (candidate) {
              images.value[index] = candidate
              break
            }
          }
        }
        clearTimeout(maxTimer)
        done.value = true
        resolve()
      })()
    })

    return startPromise
  }

  return { images, progress, loadedCount, total, done, failed, start, activeFolder }
}
