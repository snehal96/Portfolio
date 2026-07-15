<script setup lang="ts">
import gsap from 'gsap'
import { ArrowRight, ExternalLink } from 'lucide-vue-next'
import { useProjectFilters } from '~/composables/useProjectFilters'

// One-by-one project showcase: each card pins (position: sticky) while you
// scroll, and the next card slides up over it as the previous one scales
// back into depth — a card-deck reveal driven by native scroll + GSAP scrub.
const { projects } = useProjectFilters()

const rootEl = ref<HTMLElement | null>(null)
const cardEls = ref<HTMLElement[]>([])
let ctx: gsap.Context | null = null

function setCardRef(el: unknown, i: number) {
  if (el) cardEls.value[i] = el as HTMLElement
}

// screenshots that 404 fall back to the branded gradient panel
const imageFailed = reactive<Record<string, boolean>>({})
const host = (link: string) => {
  try {
    return new URL(link).hostname.replace(/^www\./, '')
  } catch {
    return 'live product'
  }
}
const gradientClass = (category?: string) => {
  if (category === 'ai') return 'bg-gradient-to-br from-sky-600/40 via-indigo-900/50 to-[#0b0c13]'
  if (category === 'b2b') return 'bg-gradient-to-br from-violet-600/35 via-slate-900/60 to-[#0b0c13]'
  if (category === 'tools') return 'bg-gradient-to-br from-emerald-700/30 via-slate-900/55 to-[#0b0c13]'
  return 'bg-gradient-to-br from-slate-700/50 via-slate-900/60 to-[#0b0c13]'
}

onMounted(() => {
  // images whose 404 fired before hydration never emit @error to Vue —
  // sweep for already-failed loads once mounted
  requestAnimationFrame(() => {
    for (const img of rootEl.value?.querySelectorAll<HTMLImageElement>('img[data-project-slug]') ?? []) {
      if (img.complete && img.naturalWidth === 0) imageFailed[img.dataset.projectSlug!] = true
    }
  })

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = gsap.context(() => {
    cardEls.value.forEach((card, i) => {
      // depth exit: as the NEXT card travels up to cover this one, scale it
      // back and dim it via brightness — NEVER opacity: the card must stay
      // opaque or the rest of the pinned pile ghosts through it
      const next = cardEls.value[i + 1]
      if (next) {
        gsap.to(card, {
          scale: 0.93,
          filter: 'brightness(0.45)',
          transformOrigin: 'center top',
          ease: 'none',
          scrollTrigger: {
            trigger: next,
            start: 'top bottom',
            end: 'top 20%',
            scrub: true,
          },
        })
      }
    })
  }, rootEl.value!)
})
onUnmounted(() => ctx?.revert())
</script>

<template>
  <section id="work" ref="rootEl" class="border-t border-white/[0.06] bg-surface-1/30 px-5 py-24 sm:px-6 md:py-32">
    <div class="container mx-auto mb-16 flex max-w-6xl flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div class="max-w-xl">
        <p class="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Selected work</p>
        <h2 class="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">Six products, one at a time</h2>
        <p class="text-[15px] leading-relaxed text-slate-400">
          Keep scrolling — every card is a live product: AI-native flows, brand tools, and vertical SaaS shipped end to end.
        </p>
      </div>
      <NuxtLink
        to="/projects"
        class="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
      >
        View full project index
        <ArrowRight class="h-4 w-4" />
      </NuxtLink>
    </div>

    <!-- one shared container: every card is sticky, so earlier cards stay
         pinned underneath while later ones slide over — the deck never gaps.
         Scroll distance comes from spacer siblings, NOT margins: a margin on
         a sticky element shrinks its constraint rect and releases it early. -->
    <div class="container relative mx-auto max-w-6xl">
      <template v-for="(project, i) in projects" :key="project.slug">
      <article
        :ref="(el) => setCardRef(el, i)"
        class="sticky overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0b0c13] shadow-2xl shadow-black/50"
        :style="{ top: `calc(6svh + ${i * 1.2}svh)`, zIndex: i + 1 }"
        :aria-label="project.title"
      >
          <div class="grid md:grid-cols-2">
            <!-- screenshot / fallback -->
            <div class="relative overflow-hidden border-b border-white/[0.06] md:border-b-0 md:border-r">
              <template v-if="project.image && !imageFailed[project.slug]">
                <img
                  :src="project.image"
                  :alt="`${project.title} — homepage`"
                  :data-project-slug="project.slug"
                  class="aspect-video h-full w-full object-cover object-top md:aspect-auto md:min-h-[30rem]"
                  loading="lazy"
                  @error="imageFailed[project.slug] = true"
                />
              </template>
              <div
                v-else
                class="flex aspect-video h-full w-full flex-col items-center justify-center p-8 text-center md:aspect-auto md:min-h-[30rem]"
                :class="gradientClass(project.category)"
              >
                <span class="mb-2 font-mono text-[10px] uppercase tracking-widest text-white/35">{{ host(project.link) }}</span>
                <p class="text-2xl font-bold tracking-tight text-white/90">{{ project.title }}</p>
                <p class="mt-2 max-w-xs text-xs leading-relaxed text-white/50">
                  Drop a homepage screenshot at<br />
                  <code class="font-mono text-sky-300/80">public{{ project.image }}</code>
                </p>
              </div>
            </div>

            <!-- content -->
            <div class="relative flex flex-col p-6 sm:p-8 lg:p-10">
              <span class="pointer-events-none absolute right-6 top-4 font-mono text-6xl font-extrabold text-white/[0.06] sm:text-7xl">
                {{ String(i + 1).padStart(2, '0') }}
              </span>

              <div class="flex flex-wrap items-center gap-2">
                <span class="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {{ project.category === 'ai' ? 'AI & consumer' : project.category === 'b2b' ? 'B2B & brands' : 'Tools & platforms' }}
                </span>
                <span class="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300/90 capitalize">
                  {{ project.type }}
                </span>
              </div>

              <h3 class="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">{{ project.title }}</h3>
              <p v-if="project.tagline" class="mt-2 text-sm font-medium text-sky-300/90 sm:text-base">{{ project.tagline }}</p>
              <p class="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-400 sm:line-clamp-none sm:text-[15px]">
                {{ project.description }}
              </p>

              <div v-if="project.stats?.length" class="mt-6 grid grid-cols-3 gap-3">
                <div v-for="stat in project.stats.slice(0, 3)" :key="stat.label" class="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3 text-center">
                  <p class="text-lg font-bold text-white sm:text-xl">{{ stat.value }}</p>
                  <p class="mt-0.5 text-[10px] uppercase tracking-wide text-slate-500">{{ stat.label }}</p>
                </div>
              </div>

              <div class="mt-5 flex flex-wrap gap-2">
                <span
                  v-for="tech in project.stack"
                  :key="tech"
                  class="rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-slate-400"
                >
                  {{ tech }}
                </span>
              </div>

              <div class="mt-auto flex flex-wrap gap-3 pt-7">
                <a
                  :href="project.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.03] active:scale-[0.97]"
                >
                  Visit live
                  <ExternalLink class="h-4 w-4" />
                </a>
                <NuxtLink
                  :to="`/projects/${project.slug}`"
                  class="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/[0.06]"
                >
                  Case study
                  <ArrowRight class="h-4 w-4" />
                </NuxtLink>
            </div>
          </div>
        </div>
      </article>
      <div v-if="i < projects.length - 1" class="h-[65svh]" aria-hidden="true" />
      </template>
    </div>
  </section>
</template>
