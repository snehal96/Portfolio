<script setup lang="ts">
import { ArrowRight, ExternalLink } from 'lucide-vue-next'
import type { PortfolioProject } from '~/composables/useProjectFilters'

// One full "book page" of project information. Used by the pinned book-flip
// showcase (fills its page wrapper) and, with `stacked`, as a normal-flow
// card for the reduced-motion branch.
const props = withDefaults(
  defineProps<{
    project: PortfolioProject
    index: number
    stacked?: boolean
  }>(),
  { stacked: false },
)

const rootEl = ref<HTMLElement | null>(null)
const imageFailed = ref(false)

const host = computed(() => {
  try {
    return new URL(props.project.link).hostname.replace(/^www\./, '')
  } catch {
    return 'live product'
  }
})
const categoryLabel = computed(() => {
  const c = props.project.category
  return c === 'ai' ? 'AI & consumer' : c === 'b2b' ? 'B2B & brands' : 'Tools & platforms'
})
const gradientClass = computed(() => {
  const c = props.project.category
  if (c === 'ai') return 'bg-gradient-to-br from-sky-600/40 via-indigo-900/50 to-[#0b0c13]'
  if (c === 'b2b') return 'bg-gradient-to-br from-violet-600/35 via-slate-900/60 to-[#0b0c13]'
  if (c === 'tools') return 'bg-gradient-to-br from-emerald-700/30 via-slate-900/55 to-[#0b0c13]'
  return 'bg-gradient-to-br from-slate-700/50 via-slate-900/60 to-[#0b0c13]'
})

onMounted(() => {
  // a 404 that fires before hydration never reaches @error — sweep once mounted
  requestAnimationFrame(() => {
    const img = rootEl.value?.querySelector<HTMLImageElement>('img[data-page-img]')
    if (img && img.complete && img.naturalWidth === 0) imageFailed.value = true
  })
})
</script>

<template>
  <article
    ref="rootEl"
    class="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0b0c13] shadow-2xl shadow-black/50"
    :class="stacked ? 'grid md:grid-cols-2' : 'grid h-full grid-rows-[minmax(0,42%)_minmax(0,1fr)] md:grid-cols-2 md:grid-rows-1'"
    :aria-label="project.title"
  >
    <!-- screenshot / fallback -->
    <div class="relative overflow-hidden border-b border-white/[0.06] md:border-b-0 md:border-r" :class="stacked && 'min-h-[14rem]'">
      <template v-if="project.image && !imageFailed">
        <img
          :src="project.image"
          :alt="`${project.title} — homepage`"
          data-page-img
          class="h-full w-full object-cover object-top"
          :class="stacked && 'aspect-video md:aspect-auto'"
          loading="lazy"
          @error="imageFailed = true"
        />
      </template>
      <div v-else class="flex h-full w-full flex-col items-center justify-center p-8 text-center" :class="gradientClass">
        <span class="mb-2 font-mono text-[10px] uppercase tracking-widest text-white/35">{{ host }}</span>
        <p class="text-2xl font-bold tracking-tight text-white/90">{{ project.title }}</p>
        <p class="mt-2 max-w-xs text-xs leading-relaxed text-white/50">
          Drop a homepage screenshot at<br />
          <code class="font-mono text-sky-300/80">public{{ project.image }}</code>
        </p>
      </div>
    </div>

    <!-- content -->
    <div class="relative flex min-h-0 flex-col overflow-hidden p-5 sm:p-7 lg:p-9">
      <span class="pointer-events-none absolute right-5 top-3 font-mono text-5xl font-extrabold text-white/[0.06] sm:text-7xl">
        {{ String(index + 1).padStart(2, '0') }}
      </span>

      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {{ categoryLabel }}
        </span>
        <span class="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300/90 capitalize">
          {{ project.type }}
        </span>
      </div>

      <h3 class="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">{{ project.title }}</h3>
      <p v-if="project.tagline" class="mt-1.5 text-sm font-medium text-sky-300/90 sm:text-base">{{ project.tagline }}</p>
      <p class="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400 md:line-clamp-none md:text-[15px]">
        {{ project.description }}
      </p>

      <div v-if="project.stats?.length" class="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
        <div v-for="stat in project.stats.slice(0, 3)" :key="stat.label" class="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-2.5 text-center sm:p-3">
          <p class="text-base font-bold text-white sm:text-xl">{{ stat.value }}</p>
          <p class="mt-0.5 text-[10px] uppercase tracking-wide text-slate-500">{{ stat.label }}</p>
        </div>
      </div>

      <div class="mt-4 hidden flex-wrap gap-2 sm:flex">
        <span
          v-for="tech in project.stack"
          :key="tech"
          class="rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-slate-400"
        >
          {{ tech }}
        </span>
      </div>

      <div class="mt-auto flex flex-wrap gap-3 pt-5">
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
  </article>
</template>
