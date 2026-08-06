<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c13] shadow-2xl shadow-black/40 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:shadow-sky-500/10 sm:rounded-3xl"
    :aria-label="project.title"
  >
    <!-- Screenshot Header Image with Click to Lightbox Modal -->
    <div
      class="group/img relative h-44 overflow-hidden border-b border-white/[0.08] cursor-pointer sm:h-48"
      title="Click to view full screenshot"
      @click="modalOpen = true"
    >
      <template v-if="project.image && !imageFailed">
        <img
          :src="project.image"
          :alt="`${project.title} homepage screenshot`"
          class="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
          loading="lazy"
          @error="imageFailed = true"
        />
        <div class="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-all duration-300 group-hover/img:opacity-100 backdrop-blur-[2px]">
          <span class="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/80 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition-transform duration-300 group-hover/img:scale-105">
            <Maximize2 class="h-3.5 w-3.5" />
            Expand Screenshot
          </span>
        </div>
      </template>

      <!-- Fallback Gradient if image fails or missing -->
      <div v-else class="flex h-full w-full flex-col items-center justify-center p-6 text-center" :class="gradientClass">
        <span class="mb-2 font-mono text-[10px] uppercase tracking-widest text-white/35">{{ hostLabel }}</span>
        <p class="max-w-[90%] text-lg font-bold tracking-tight text-white/90 sm:text-xl">
          {{ project.title }}
        </p>
        <p v-if="project.tagline" class="mt-2 line-clamp-2 max-w-xs text-xs leading-relaxed text-white/50">
          {{ project.tagline }}
        </p>
      </div>
    </div>

    <!-- Body Details Block -->
    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span
            v-if="categoryLabel"
            class="rounded-md border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300"
          >
            {{ categoryLabel }}
          </span>
          <span class="rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider capitalize" :class="typeBadgeClass">
            {{ project.type }}
          </span>
        </div>

        <span class="font-mono text-xs text-slate-500">{{ hostLabel }}</span>
      </div>

      <h3 class="text-xl font-bold tracking-tight text-white mb-1">
        {{ project.title }}
      </h3>
      <p v-if="project.tagline" class="text-xs font-semibold text-sky-400 mb-3">
        {{ project.tagline }}
      </p>

      <p class="mb-4 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
        {{ project.description }}
      </p>

      <div class="mb-5 flex flex-wrap gap-1.5 sm:gap-2">
        <span
          v-for="tech in project.stack"
          :key="tech"
          class="rounded-md border border-white/[0.08] bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-slate-300 sm:text-[11px]"
        >
          {{ tech }}
        </span>
      </div>

      <div class="flex items-center gap-2 mt-auto">
        <a
          :href="project.link"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:bg-sky-300 active:scale-[0.98]"
        >
          Visit live
          <ExternalLink class="h-3.5 w-3.5" />
        </a>
        <NuxtLink
          :to="`/projects/${project.slug}`"
          class="group/link flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.04] py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10"
        >
          Read Case Study
          <ArrowRight class="h-3.5 w-3.5 text-slate-400 transition-colors group-hover/link:text-sky-400" />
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
          <div class="relative flex max-h-[90vh] max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c13] shadow-2xl">
            <div class="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span class="text-sm font-semibold text-white">{{ project.title }} — Full Screenshot</span>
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

<script setup lang="ts">
import { ArrowRight, ExternalLink, Maximize2, X } from 'lucide-vue-next'
import type { PortfolioProject } from '~/composables/useProjectFilters'

const props = defineProps<{
  project: PortfolioProject
}>()

const imageFailed = ref(false)
const modalOpen = ref(false)

const hostLabel = computed(() => {
  try {
    return new URL(props.project.link).hostname.replace(/^www\./, '')
  } catch {
    return 'Live product'
  }
})

const categoryLabel = computed(() => {
  const c = props.project.category
  if (c === 'ai') return 'AI & consumer'
  if (c === 'b2b') return 'B2B & brands'
  if (c === 'tools') return 'Tools & platforms'
  return null
})

const gradientClass = computed(() => {
  const c = props.project.category
  if (c === 'ai') return 'bg-gradient-to-br from-sky-600/40 via-indigo-900/50 to-[#0b0c13]'
  if (c === 'b2b') return 'bg-gradient-to-br from-violet-600/35 via-slate-900/60 to-[#0b0c13]'
  if (c === 'tools') return 'bg-gradient-to-br from-emerald-700/30 via-slate-900/55 to-[#0b0c13]'
  return 'bg-gradient-to-br from-slate-700/50 via-slate-900/60 to-[#0b0c13]'
})

const typeBadgeClass = computed(() => {
  if (props.project.type === 'shipped') {
    return 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
  }
  if (props.project.type === 'experiment') {
    return 'border border-amber-500/25 bg-amber-500/10 text-amber-200'
  }
  return 'border border-slate-500/25 bg-slate-500/10 text-slate-300'
})
</script>
