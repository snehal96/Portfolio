import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Registers GSAP's ScrollTrigger once and drives Lenis (smooth scroll) from
// gsap's ticker so both share one rAF and ScrollTrigger stays in sync.
export default defineNuxtPlugin((nuxtApp) => {
  // prevent browser from restoring scroll position on reload
  if (history.scrollRestoration !== 'manual') history.scrollRestoration = 'manual'
  // reset scroll to top for clean page reload
  window.scrollTo(0, 0)

  gsap.registerPlugin(ScrollTrigger)
  // iOS URL-bar show/hide fires resize events that would thrash pin measurements
  ScrollTrigger.config({ ignoreMobileResize: true })

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let lenis: Lenis | null = null

  if (!reduced) {
    lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 1,
      // keep native touch scrolling on mobile — synthetic touch fights pinch/momentum
      syncTouch: false,
    })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis!.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
  }

  nuxtApp.hook('page:finish', () => {
    const hash = window.location.hash
    if (hash && document.querySelector(hash)) {
      lenis?.scrollTo(hash, { offset: -80, force: true })
    }
    ScrollTrigger.refresh()
  })

  // pin distances shift when the display font swaps in
  document.fonts?.ready.then(() => ScrollTrigger.refresh())

  // dev-only handle for debugging trigger positions from the console
  if (import.meta.dev) (window as unknown as Record<string, unknown>).__ST = ScrollTrigger

  return { provide: { gsap, ScrollTrigger, lenis } }
})
