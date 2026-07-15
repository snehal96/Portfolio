<script setup lang="ts">
import gsap from 'gsap'
import { experienceEntries } from '~/assets/data/experience'

const rootEl = ref<HTMLElement | null>(null)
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
    gsap.from('.experience-card', {
      y: 48,
      autoAlpha: 0,
      stagger: 0.12,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: rootEl.value, start: 'top 75%' },
    })
    gsap.from(lineEl.value, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 1.2,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: rootEl.value, start: 'top 75%' },
    })
  }, rootEl.value!)
})
onUnmounted(() => ctx?.revert())
</script>

<template>
  <section id="experience" ref="rootEl" class="border-t border-white/[0.06] px-5 py-24 sm:px-6 md:py-32">
    <div class="container mx-auto max-w-6xl">
      <div class="mb-14 max-w-xl">
        <p class="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Experience</p>
        <h2 class="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">Teams &amp; companies I've built with</h2>
        <p class="text-[15px] leading-relaxed text-slate-400">
          From product teams to independent builds — the common thread is ownership from design to deploy.
        </p>
      </div>

      <!-- connecting timeline -->
      <div ref="lineEl" class="mb-[-1px] hidden h-px bg-gradient-to-r from-sky-400/60 via-indigo-400/40 to-transparent lg:block" />

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="entry in experienceEntries"
          :key="entry.id"
          class="experience-card group rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 transition-colors duration-300 hover:border-sky-500/25 hover:bg-white/[0.05] lg:border-t-0 lg:rounded-t-none lg:pt-8"
        >
          <div
            class="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:scale-105"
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
            <span v-else class="bg-gradient-to-br from-sky-400 to-indigo-400 bg-clip-text text-lg font-extrabold text-transparent">
              {{ initials(entry.company) }}
            </span>
          </div>

          <h3 class="mt-5 font-semibold text-white">{{ entry.company }}</h3>
          <p class="mt-1 text-sm text-sky-300/90">{{ entry.role }}</p>
          <p class="mt-1 font-mono text-xs text-slate-500">{{ entry.period }}</p>
          <p class="mt-4 text-sm leading-relaxed text-slate-400">{{ entry.blurb }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
