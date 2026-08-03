<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experienceEntries } from '~/assets/data/experience'

const rootEl = ref<HTMLElement | null>(null)
const timelineEl = ref<HTMLElement | null>(null)
const lineEl = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

const logoFailed = reactive<Record<string, boolean>>({})
const initials = (company: string) =>
  company
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

onMounted(() => {
  requestAnimationFrame(() => {
    for (const img of rootEl.value?.querySelectorAll<HTMLImageElement>('img[data-logo-id]') ?? []) {
      if (img.complete && img.naturalWidth === 0) logoFailed[img.dataset.logoId!] = true
    }
  })

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = gsap.context(() => {
    // 1. Draw spine line dynamically as user scrolls down the section
    gsap.fromTo(
      lineEl.value,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        transformOrigin: 'top center',
        scrollTrigger: {
          trigger: timelineEl.value,
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: 0.4,
        },
      },
    )

    // 2. Animate each timeline entry (card & glowing dot) when scrolling to it
    const items = gsap.utils.toArray<HTMLElement>('.timeline-item')
    items.forEach((item) => {
      const card = item.querySelector('.timeline-card')
      const dot = item.querySelector('.timeline-dot-inner')

      if (card) {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 50, scale: 0.97 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      }

      if (dot) {
        gsap.fromTo(
          dot,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'back.out(2.2)',
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      }
    })

    ScrollTrigger.refresh()
  }, rootEl.value!)
})

onUnmounted(() => ctx?.revert())
</script>

<template>
  <section id="experience" ref="rootEl" class="border-t border-white/[0.06] px-4 py-20 sm:px-6 md:py-28">
    <div class="container mx-auto max-w-5xl">
      <div class="mb-14 max-w-xl sm:mb-16">
        <p class="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Experience</p>
        <h2 class="mb-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Seven years of shipping at scale</h2>
        <p class="text-xs leading-relaxed text-slate-400 sm:text-sm md:text-[15px]">
          From enterprise banking workflows to commerce surfaces serving ~5M requests a day — leading teams along the way.
        </p>
      </div>

      <div ref="timelineEl" class="relative">
        <!-- Spine: static background track + scroll-drawn gradient -->
        <div class="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-white/[0.08] sm:left-5 lg:left-1/2" aria-hidden="true" />
        <div
          ref="lineEl"
          class="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-sky-400 via-indigo-400 to-sky-400/20 sm:left-5 lg:left-1/2"
          aria-hidden="true"
        />

        <ol class="space-y-12 sm:space-y-16">
          <li
            v-for="(entry, i) in experienceEntries"
            :key="entry.id"
            class="timeline-item relative lg:grid lg:grid-cols-2 lg:gap-0"
          >
            <!-- Timeline dot node on the spine -->
            <div
              class="timeline-dot absolute left-4 top-7 z-10 -translate-x-1/2 sm:left-5 sm:top-8 lg:left-1/2"
              aria-hidden="true"
            >
              <div class="timeline-dot-inner transition-transform duration-300">
                <span class="block h-4 w-4 rounded-full border-2 border-sky-400 bg-surface-0 shadow-[0_0_20px_rgba(56,189,248,0.8)]" />
              </div>
            </div>

            <!-- Role Card -->
            <article
              class="timeline-card ml-10 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-md transition-all duration-300 hover:border-sky-500/30 hover:bg-white/[0.05] sm:ml-12 sm:rounded-3xl sm:p-7 lg:ml-0"
              :class="i % 2 === 0 ? 'lg:col-start-1 lg:mr-12' : 'lg:col-start-2 lg:ml-12'"
            >
              <div class="flex items-start gap-3.5 sm:gap-4">
                <div
                  class="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] sm:h-13 sm:w-13 sm:rounded-2xl"
                >
                  <img
                    v-if="!logoFailed[entry.id]"
                    :src="entry.logo"
                    :alt="`${entry.company} logo`"
                    :data-logo-id="entry.id"
                    class="h-full w-full object-contain p-2"
                    loading="lazy"
                    @error="logoFailed[entry.id] = true"
                  />
                  <span v-else class="bg-gradient-to-br from-sky-400 to-indigo-400 bg-clip-text text-sm font-extrabold text-transparent sm:text-base">
                    {{ initials(entry.company) }}
                  </span>
                </div>

                <div class="min-w-0">
                  <h3 class="text-sm font-semibold leading-snug text-white sm:text-base md:text-lg">{{ entry.role }}</h3>
                  <p class="mt-0.5 text-xs text-sky-300/90 sm:text-sm">{{ entry.company }}</p>
                  <p class="mt-1 font-mono text-[11px] text-slate-500 sm:text-xs">{{ entry.period }}</p>
                </div>
              </div>

              <ul class="mt-4 space-y-2 sm:mt-5 sm:space-y-2.5">
                <li v-for="point in entry.highlights" :key="point" class="flex gap-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  <span class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />
                  {{ point }}
                </li>
              </ul>
            </article>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
