import { sequenceConfig } from '~~/sequence.config.mjs'

export function useCanvasSequence(
  canvasRef: Ref<HTMLCanvasElement | null>,
  images: Ref<(HTMLImageElement | undefined)[]>,
) {
  const currentFrame = ref(0)
  let ctx: CanvasRenderingContext2D | null = null
  let cssWidth = 0
  let cssHeight = 0
  let lastDrawn = -1
  let resizeObserver: ResizeObserver | null = null

  function resize() {
    const canvas = canvasRef.value
    if (!canvas || !ctx) return
    const rect = canvas.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    cssWidth = rect.width
    cssHeight = rect.height
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(cssWidth * dpr)
    canvas.height = Math.round(cssHeight * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    draw(currentFrame.value, true)
  }

  function draw(frame: number, force = false) {
    if (!ctx) return
    const index = Math.min(sequenceConfig.count - 1, Math.max(0, Math.round(frame)))
    if (index === lastDrawn && !force) return

    let img = images.value[index]
    if (!img) {
      for (let offset = 1; offset < sequenceConfig.count && !img; offset++) {
        img = images.value[index - offset] ?? images.value[index + offset]
      }
      if (!img) return
    }

    // Responsive scaling: on narrow portrait screens, adapt scale to prevent severe cropping
    const isMobile = cssWidth < 768
    const scale = isMobile
      ? Math.max(cssWidth / img.naturalWidth, (cssHeight * 0.85) / img.naturalHeight)
      : Math.max(cssWidth / img.naturalWidth, cssHeight / img.naturalHeight)

    const drawWidth = img.naturalWidth * scale
    const drawHeight = img.naturalHeight * scale

    // Opaque background fill
    ctx.fillStyle = '#050507'
    ctx.fillRect(0, 0, cssWidth, cssHeight)

    const drawX = (cssWidth - drawWidth) / 2
    const drawY = (cssHeight - drawHeight) / 2

    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight)

    lastDrawn = index
    currentFrame.value = index
  }

  function init() {
    const canvas = canvasRef.value
    if (!canvas) return
    ctx = canvas.getContext('2d', { alpha: false })
    resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    window.addEventListener('orientationchange', resize)
    resize()
  }

  function destroy() {
    resizeObserver?.disconnect()
    resizeObserver = null
    window.removeEventListener('orientationchange', resize)
    ctx = null
  }

  return { init, draw, currentFrame: readonly(currentFrame), destroy }
}
