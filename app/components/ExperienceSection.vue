<script setup lang="ts">
import gsap from 'gsap'
import { experienceEntries } from '~/assets/data/experience'

// Vertical career timeline: a gradient spine that draws itself as you
// scroll, with role cards alternating sides on desktop.
const rootEl = ref<HTMLElement | null>(null)
const timelineEl = ref<HTMLElement | null>(null)
const lineEl = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

// logos that 404 fall back to an initials tile
const logoFailed = reactive<Record<string, boolean>>({})
const initials = (company: string) =>
  company
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

onMounted(() => {
  // images whose 404 fired before hydration never emit @error to Vue —
  // sweep for already-failed loads once mounted
  requestAnimationFrame(() => {
    for (const img of rootEl.value?.querySelectorAll<HTMLImageElement>('img[data-logo-id]') ?? []) {
      if (img.complete && img.naturalWidth === 0) logoFailed[img.dataset.logoId!] = true
    }
  })

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = gsap.context(() => {
    // the spine draws in sync with scroll
    gsap.fromTo(
      lineEl.value,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        transformOrigin: 'top center',
        scrollTrigger: { trigger: timelineEl.value, start: 'top 72%', end: 'bottom 60%', scrub: true },
      },
    )
    for (const card of gsap.utils.toArray<HTMLElement>('.timeline-card')) {
      gsap.from(card, {
        autoAlpha: 0,
        y: 44,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: card, start: 'top 85%' },
      })
    }
    for (const dot of gsap.utils.toArray<HTMLElement>('.timeline-dot')) {
      gsap.from(dot, {
        scale: 0,
        duration: 0.5,
        ease: 'back.out(2.5)',
        scrollTrigger: { trigger: dot, start: 'top 85%' },
      })
    }
  }, rootEl.value!)
})
onUnmounted(() => ctx?.revert())
</script>

<template>
  <section id="experience" ref="rootEl" class="border-t border-white/[0.06] px-5 py-24 sm:px-6 md:py-32">
    <div class="container mx-auto max-w-5xl">
      <div class="mb-16 max-w-xl">
        <p class="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Experience</p>
        <h2 class="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">Seven years of shipping at scale</h2>
        <p class="text-[15px] leading-relaxed text-slate-400">
          From enterprise banking workflows to commerce surfaces serving ~5M requests a day — leading teams along the way.
        </p>
      </div>

      <div ref="timelineEl" class="relative">
        <!-- spine: static track + scroll-drawn gradient -->
        <div class="absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-white/[0.08] lg:left-1/2" aria-hidden="true" />
        <div
          ref="lineEl"
          class="absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-sky-400 via-indigo-400 to-sky-400/20 lg:left-1/2"
          aria-hidden="true"
        />

        <ol class="space-y-14">
          <li v-for="(entry, i) in experienceEntries" :key="entry.id" class="relative lg:grid lg:grid-cols-2 lg:gap-0">
            <!-- node on the spine -->
            <div
              class="timeline-dot absolute left-5 top-8 z-10 -translate-x-1/2 lg:left-1/2"
              aria-hidden="true"
            >
              <span class="block h-3.5 w-3.5 rounded-full border-2 border-sky-400 bg-surface-0 shadow-[0_0_16px_rgba(56,189,248,0.6)]" />
            </div>

            <article
              class="timeline-card ml-12 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 transition-colors duration-300 hover:border-sky-500/25 hover:bg-white/[0.05] sm:p-7 lg:ml-0"
              :class="i % 2 === 0 ? 'lg:col-start-1 lg:mr-12' : 'lg:col-start-2 lg:ml-12'"
            >
              <div class="flex items-start gap-4">
                <div
                  class="flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]"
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
                  <span v-else class="bg-gradient-to-br from-sky-400 to-indigo-400 bg-clip-text text-base font-extrabold text-transparent">
                    {{ initials(entry.company) }}
                  </span>
                </div>
                <div class="min-w-0">
                  <h3 class="font-semibold leading-snug text-white">{{ entry.role }}</h3>
                  <p class="mt-0.5 text-sm text-sky-300/90">{{ entry.company }}</p>
                  <p class="mt-1 font-mono text-xs text-slate-500">{{ entry.period }}</p>
                </div>
              </div>

              <ul class="mt-5 space-y-2.5">
                <li v-for="point in entry.highlights" :key="point" class="flex gap-2.5 text-sm leading-relaxed text-slate-400">
                  <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400/80" aria-hidden="true" />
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
