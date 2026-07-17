<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journeyChapters } from '~/assets/data/journey'
import { frameUrl, sequenceConfig } from '~~/sequence.config.mjs'
import ChapterCard from './ChapterCard.vue'
import JourneyHero from './JourneyHero.vue'
import SequencePreloader from './SequencePreloader.vue'

// The pinned scroll journey: a canvas image sequence scrubbed by
// GSAP ScrollTrigger, with the hero and glassmorphic chapter cards overlaid.
//
// SSR note: this section is deliberately NOT <ClientOnly> — the hero headline
// and every chapter's copy render on the server for SEO. Initial hidden states
// are applied post-mount while the opaque preloader overlay covers the screen.

const POSTER_FRAME = Math.floor(sequenceConfig.count * 0.75)
// reduced-motion poster: try the real frames, fall back to placeholders on 404
const posterSrc = ref(frameUrl(POSTER_FRAME))
function onPosterError() {
  const fallback = frameUrl(POSTER_FRAME, sequenceConfig.fallbackFolder)
  if (posterSrc.value !== fallback) posterSrc.value = fallback
}

const rootEl = ref<HTMLElement | null>(null)
const canvasEl = ref<HTMLCanvasElement | null>(null)
const hintEl = ref<HTMLElement | null>(null)
const heroRef = ref<InstanceType<typeof JourneyHero> | null>(null)
const preloaderRef = ref<InstanceType<typeof SequencePreloader> | null>(null)
const cardRefs = ref<InstanceType<typeof ChapterCard>[]>([])

const reduced = ref(false)
const preloaderGone = ref(false)

const preloader = useFramePreloader()
const sequence = useCanvasSequence(canvasEl, preloader.images)

let matchMedia: gsap.MatchMedia | null = null

function setCardRef(component: unknown, index: number) {
  if (component) cardRefs.value[index] = component as InstanceType<typeof ChapterCard>
}

/** Static positioning per side — applied to the card's outer (non-tweened) wrapper. */
function cardPositionClass(side: 'left' | 'right') {
  const mobile = 'inset-x-0 bottom-16 flex justify-center px-4'
  return side === 'left'
    ? `${mobile} md:inset-x-auto md:bottom-auto md:block md:px-0 md:left-[6%] md:top-1/2 md:-translate-y-1/2`
    : `${mobile} md:inset-x-auto md:bottom-auto md:block md:px-0 md:right-[6%] md:top-1/2 md:-translate-y-1/2`
}

function buildTimeline() {
  matchMedia = gsap.matchMedia()
  matchMedia.add(
    { mobile: '(max-width: 767.98px)', desktop: '(min-width: 768px)' },
    (context) => {
      const { mobile } = context.conditions as { mobile: boolean }
      const cards = cardRefs.value.map((c) => c.el).filter(Boolean) as HTMLElement[]
      const heroEl = heroRef.value?.el

      const playhead = { frame: 0 }
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: rootEl.value,
          start: 'top top',
          end: '+=500%', // ~5 viewports of scroll for 120 frames
          pin: true,
          scrub: 0.6, // frames chase the scrollbar with slight inertia; use `true` for strict 1:1
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // Normalized master timeline (duration 1): every position below is a
      // fraction of the pinned distance, matching journey.ts ranges.
      tl.to(
        playhead,
        {
          frame: sequenceConfig.count - 1,
          duration: 1,
          // draw() snaps to integers and only repaints on frame change
          onUpdate: () => sequence.draw(playhead.frame),
        },
        0,
      )

      if (heroEl) tl.to(heroEl, { autoAlpha: 0, y: -40, scale: 0.96, duration: 0.08, ease: 'power1.in' }, 0.02)
      if (hintEl.value) tl.to(hintEl.value, { autoAlpha: 0, duration: 0.03, ease: 'power1.in' }, 0.02)

      journeyChapters.forEach((chapter, i) => {
        const el = cards[i]
        if (!el) return
        const fromX = mobile ? 0 : chapter.side === 'left' ? -48 : 48
        tl.fromTo(
          el,
          { autoAlpha: 0, x: fromX, y: 32 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.05, ease: 'power2.out' },
          chapter.range.in,
        )
        tl.to(el, { autoAlpha: 0, y: -24, duration: 0.05, ease: 'power1.in' }, chapter.range.out)
      })

      // dim into the unpin so the handoff to the next section reads as an ending
      if (canvasEl.value) tl.to(canvasEl.value, { filter: 'brightness(0.55)', duration: 0.06 }, 0.94)
    },
  )
}

onMounted(async () => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduced.value) {
    // static branch: no preloading, no pin — just reveal the page
    preloaderGone.value = true
    return
  }

  // reset scroll to top immediately for clean reload
  window.scrollTo(0, 0)

  const { $lenis } = useNuxtApp()
  $lenis?.stop() // scroll locked until every frame is decoded

  // hide all journey content while the opaque preloader covers the screen
  const cards = cardRefs.value.map((c) => c.el).filter(Boolean) as HTMLElement[]
  if (canvasEl.value) gsap.set(canvasEl.value, { autoAlpha: 0 })
  if (heroRef.value?.el) gsap.set(heroRef.value.el, { autoAlpha: 0 })
  if (hintEl.value) gsap.set(hintEl.value, { autoAlpha: 0 })
  if (cards.length) gsap.set(cards, { autoAlpha: 0 })

  await preloader.start()

  sequence.init()
  sequence.draw(0, true)
  heroRef.value?.play()

  const overlay = preloaderRef.value?.$el as HTMLElement | undefined
  const tl = gsap.timeline({
    onComplete: async () => {
      preloaderGone.value = true
      await nextTick()
      buildTimeline()
      // triggers refresh in CREATION order by default — sections mounted
      // before this pin (book flip, timeline) would measure their start
      // while this pin's spacer is reverted and go permanently stale.
      // sort() switches refresh to document order.
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      $lenis?.start()
    },
  })

  // fade out preloader and fade in journey content in parallel
  tl.to(overlay ?? {}, { autoAlpha: 0, duration: 0.6, ease: 'power1.inOut' }, 0.15)
  tl.to(canvasEl.value ?? {}, { autoAlpha: 1, duration: 0.5, ease: 'power1.inOut' }, 0.2)
  tl.to(heroRef.value?.el ?? {}, { autoAlpha: 1, duration: 0.5, ease: 'power1.inOut' }, 0.2)
  tl.to(hintEl.value ?? {}, { autoAlpha: 1, duration: 0.5, ease: 'power1.inOut' }, 0.3)
})

onUnmounted(() => {
  matchMedia?.revert()
  matchMedia = null
  sequence.destroy()
})
</script>

<template>
  <!-- motion branch: pinned canvas scrub -->
  <section
    v-if="!reduced"
    ref="rootEl"
    class="relative isolate h-[100svh] overflow-hidden bg-[#050507]"
    aria-label="A scroll journey through Snehal's work"
  >
    <canvas
      ref="canvasEl"
      class="absolute inset-0 h-full w-full"
      :style="{ opacity: preloaderGone ? 1 : 0, pointerEvents: preloaderGone ? 'auto' : 'none' }"
      aria-hidden="true"
    />

    <!-- seam into the next section -->
    <div class="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-24 bg-gradient-to-t from-surface-0 to-transparent" />

    <div :style="{ opacity: preloaderGone ? 1 : 0, pointerEvents: preloaderGone ? 'auto' : 'none' }">
      <JourneyHero ref="heroRef" />

      <ChapterCard
        v-for="(chapter, i) in journeyChapters"
        :key="chapter.id"
        :ref="(el) => setCardRef(el, i)"
        :chapter="chapter"
        :class="cardPositionClass(chapter.side)"
      />
    </div>

    <div
      ref="hintEl"
      class="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-500"
      :style="{ opacity: preloaderGone ? 1 : 0, pointerEvents: preloaderGone ? 'auto' : 'none' }"
    >
      <span class="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
      <span class="scroll-hint-track relative block h-8 w-px overflow-hidden bg-white/15">
        <span class="scroll-hint-dot absolute left-0 top-0 h-2 w-px bg-sky-400" />
      </span>
    </div>

    <SequencePreloader
      v-if="!preloaderGone"
      ref="preloaderRef"
      :progress="preloader.progress.value"
      :done="preloader.done.value"
    />
  </section>

  <!-- reduced-motion branch: static poster + stacked chapters, no pin, no scrub -->
  <section v-else class="relative overflow-hidden bg-[#050507]" aria-label="A journey through Snehal's work">
    <div class="relative flex min-h-[80svh] items-center justify-center">
      <img
        :src="posterSrc"
        alt=""
        class="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
        @error="onPosterError"
      />
      <JourneyHero />
    </div>
    <div class="relative mx-auto max-w-3xl space-y-10 px-6 pb-28 pt-8">
      <ChapterCard v-for="chapter in journeyChapters" :key="chapter.id" :chapter="chapter" stacked />
    </div>
  </section>
</template>

<style scoped>
.scroll-hint-dot {
  animation: hint-drop 1.8s ease-in-out infinite;
}
@keyframes hint-drop {
  0% {
    transform: translateY(-8px);
    opacity: 0;
  }
  40% {
    opacity: 1;
  }
  100% {
    transform: translateY(32px);
    opacity: 0;
  }
}
</style>
