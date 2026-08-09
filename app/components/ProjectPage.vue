<script setup lang="ts">
import { ArrowRight, ExternalLink, Maximize2, X } from 'lucide-vue-next'
import type { PortfolioProject } from '~/composables/useProjectFilters'

const props = defineProps<{
  project: PortfolioProject
  index: number
}>()

const rootEl = ref<HTMLElement | null>(null)
const imageFailed = ref(false)
const modalOpen = ref(false)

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
  if (c === 'ai') return 'bg-gradient-to-br from-sky-600/30 via-indigo-900/40 to-[#0b0c13]'
  if (c === 'b2b') return 'bg-gradient-to-br from-violet-600/25 via-slate-900/50 to-[#0b0c13]'
  if (c === 'tools') return 'bg-gradient-to-br from-emerald-700/25 via-slate-900/45 to-[#0b0c13]'
  return 'bg-gradient-to-br from-slate-700/40 via-slate-900/50 to-[#0b0c13]'
})

onMounted(() => {
  requestAnimationFrame(() => {
    const img = rootEl.value?.querySelector<HTMLImageElement>('img[data-page-img]')
    if (img && img.complete && img.naturalWidth === 0) imageFailed.value = true
  })
})
</script>

<template>
  <article
    ref="rootEl"
    class="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c13] shadow-2xl shadow-black/60 sm:rounded-3xl flex flex-col h-full md:grid md:grid-cols-2 md:grid-rows-1"
    :aria-label="project.title"
  >
    <!-- Top Image on Mobile / Left Image on Desktop -->
    <div
      class="group/img relative h-[190px] sm:h-[220px] shrink-0 border-b border-white/[0.08] cursor-pointer overflow-hidden md:h-full md:min-h-0 md:border-b-0 md:border-r"
      title="Click to expand full screenshot"
      @click="modalOpen = true"
    >
      <template v-if="project.image && !imageFailed">
        <img
          :src="project.image"
          :alt="`${project.title} homepage screenshot`"
          data-page-img
          class="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
          loading="lazy"
          @error="imageFailed = true"
        />
        <div class="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-all duration-300 group-hover/img:opacity-100 backdrop-blur-[2px]">
          <span class="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/85 px-4 py-2 text-xs font-semibold text-white shadow-xl shadow-black/80 backdrop-blur-md transition-transform duration-300 group-hover/img:scale-105">
            <Maximize2 class="h-4 w-4" />
            Expand
          </span>
        </div>
      </template>

      <div v-else class="flex h-full w-full flex-col items-center justify-center p-6 text-center" :class="gradientClass">
        <span class="mb-2 font-mono text-[10px] uppercase tracking-widest text-white/35">{{ host }}</span>
        <p class="text-xl font-bold tracking-tight text-white/90 sm:text-2xl">{{ project.title }}</p>
        <p class="mt-2 max-w-xs text-xs leading-relaxed text-white/50">
          {{ project.tagline || 'Shipped web application' }}
        </p>
      </div>
    </div>

    <!-- Bottom Content on Mobile / Right Content on Desktop -->
    <div class="relative flex flex-1 flex-col space-y-3 p-4 overflow-hidden sm:p-6 sm:space-y-4 md:justify-between md:space-y-0 md:p-8 lg:p-9">
      <!-- Background subtle gradient -->
      <div class="pointer-events-none absolute inset-0 opacity-20" :class="gradientClass" />

      <!-- Top Badges & Large Index Number -->
      <div class="relative z-10 flex items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-2">
          <span class="rounded-md border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300 sm:text-xs">
            {{ categoryLabel }}
          </span>
          <span class="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300 capitalize sm:text-xs">
            {{ project.type }}
          </span>
        </div>

        <span class="pointer-events-none font-mono text-2xl font-extrabold tabular-nums text-white/10 sm:text-4xl lg:text-6xl">
          {{ String(index + 1).padStart(2, '0') }}
        </span>
      </div>

      <!-- Main Copy Block -->
      <div class="relative z-10 space-y-2 py-1 sm:space-y-3 md:my-auto md:py-3">
        <div>
          <h3 class="text-xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {{ project.title }}
          </h3>
          <p v-if="project.tagline" class="mt-0.5 text-xs font-semibold text-sky-400 sm:mt-1 sm:text-base">
            {{ project.tagline }}
          </p>
        </div>

        <p class="text-xs leading-relaxed text-slate-300 sm:text-sm md:text-[15px] md:leading-relaxed">
          {{ project.description }}
        </p>

        <!-- Outcome Metrics (if outcomeMetrics exist) -->
        <div v-if="project.outcomeMetrics && project.outcomeMetrics.length > 0" class="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
          <div v-for="m in project.outcomeMetrics" :key="m.label" class="rounded-xl border border-sky-500/20 bg-sky-500/5 p-2 text-center">
            <p class="text-xs font-extrabold text-sky-300 sm:text-sm">{{ m.value }}</p>
            <p class="mt-0.5 text-[9px] uppercase tracking-wider text-slate-400 truncate">{{ m.label }}</p>
          </div>
        </div>

        <!-- Stats Cards (if stats exist) -->
        <div v-else-if="project.stats && project.stats.length > 0" class="mt-2 grid grid-cols-3 gap-2 sm:gap-3">
          <div v-for="stat in project.stats.slice(0, 3)" :key="stat.label" class="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-2 text-center sm:p-3">
            <p class="text-sm font-bold text-white sm:text-lg md:text-xl">{{ stat.value }}</p>
            <p class="mt-0.5 text-[9px] uppercase tracking-wide text-slate-400 sm:text-[10px]">{{ stat.label }}</p>
          </div>
        </div>

        <!-- Tech Stack Tags -->
        <div class="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
          <span
            v-for="tech in project.stack"
            :key="tech"
            class="rounded-md border border-white/[0.08] bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-slate-300 sm:px-2.5 sm:py-1 sm:text-xs"
          >
            {{ tech }}
          </span>
        </div>
      </div>

      <!-- Bottom Action Buttons -->
      <div class="relative z-10 flex flex-wrap items-center gap-2.5 pt-2 sm:gap-3 sm:pt-4">
        <a
          :href="project.link"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 rounded-full bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-all hover:bg-sky-300 active:scale-[0.98] sm:px-6 sm:py-3 sm:text-sm"
        >
          Visit live
          <ExternalLink class="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </a>
        <NuxtLink
          :to="`/projects/${project.slug}`"
          class="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 sm:px-6 sm:py-3 sm:text-sm"
        >
          Case study
          <ArrowRight class="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </NuxtLink>
      </div>
    </div>

    <!-- Full Image Lightbox Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-if="modalOpen"
          class="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          @click.self="modalOpen = false"
        >
          <div class="relative flex max-h-[90vh] max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-surface-1 shadow-2xl">
            <div class="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span class="text-sm font-semibold text-white">{{ project.title }} — Full Homepage Screenshot</span>
              <button
                type="button"
                class="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                @click="modalOpen = false"
              >
                <X class="h-5 w-5" />
              </button>
            </div>
            <div class="overflow-auto p-2">
              <img
                :src="project.image"
                :alt="`${project.title} full screenshot`"
                class="h-auto max-h-[75vh] w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </article>
</template>
