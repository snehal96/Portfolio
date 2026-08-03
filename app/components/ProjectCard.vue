<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:shadow-xl hover:shadow-sky-500/10 sm:rounded-3xl"
  >
    <div class="relative h-44 overflow-hidden border-b border-white/[0.04] sm:h-48" :class="gradientClass">
      <div class="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <span class="mb-2 font-mono text-[10px] uppercase tracking-widest text-white/35">{{ hostLabel }}</span>
        <p class="max-w-[90%] text-lg font-bold tracking-tight text-white/90 sm:text-xl">
          {{ project.title }}
        </p>
        <p v-if="project.tagline" class="mt-2 line-clamp-2 max-w-xs text-xs leading-relaxed text-white/50">
          {{ project.tagline }}
        </p>
      </div>
      <div class="absolute inset-0 bg-gradient-to-t from-surface-0/90 via-transparent to-transparent opacity-60" />
    </div>

    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="mb-4 flex flex-wrap items-center gap-2">
        <span
          v-if="categoryLabel"
          class="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400"
        >
          {{ categoryLabel }}
        </span>
        <span class="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider capitalize" :class="typeBadgeClass">
          {{ project.type }}
        </span>
      </div>

      <p class="mb-5 line-clamp-4 flex-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
        {{ project.description }}
      </p>

      <div v-if="project.users || project.timeToBuild" class="mb-5 flex flex-wrap gap-2">
        <span
          v-if="project.users"
          class="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/15 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300/90"
        >
          <Users class="h-3.5 w-3.5 opacity-80" />
          {{ project.users }}
        </span>
        <span
          v-if="project.timeToBuild"
          class="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/15 bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-300/90"
        >
          <Clock class="h-3.5 w-3.5 opacity-80" />
          {{ project.timeToBuild }}
        </span>
      </div>

      <div class="mb-5 flex flex-wrap gap-1.5 sm:gap-2">
        <span
          v-for="tech in project.stack"
          :key="tech"
          class="rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-slate-400 sm:text-[11px]"
        >
          {{ tech }}
        </span>
      </div>

      <NuxtLink
        :to="`/projects/${project.slug}`"
        class="group/link inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.12] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/[0.06] sm:py-3 sm:text-sm"
      >
        Read Case Study
        <ArrowRight class="h-3.5 w-3.5 text-slate-500 transition-colors group-hover/link:text-sky-400 sm:h-4 sm:w-4" />
      </NuxtLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import { ArrowRight, Users, Clock } from 'lucide-vue-next'
import type { PortfolioProject } from '~/composables/useProjectFilters'

const props = defineProps<{
  project: PortfolioProject
}>()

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
  if (c === 'ai') return 'bg-gradient-to-br from-sky-600/40 via-indigo-900/50 to-surface-0'
  if (c === 'b2b') return 'bg-gradient-to-br from-violet-600/35 via-slate-900/60 to-surface-0'
  if (c === 'tools') return 'bg-gradient-to-br from-emerald-700/30 via-slate-900/55 to-surface-0'
  return 'bg-gradient-to-br from-slate-700/50 via-slate-900/60 to-surface-0'
})

const typeBadgeClass = computed(() => {
  if (props.project.type === 'shipped') {
    return 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-300/90'
  }
  if (props.project.type === 'experiment') {
    return 'border border-amber-500/20 bg-amber-500/10 text-amber-200/90'
  }
  return 'border border-slate-500/20 bg-slate-500/10 text-slate-300'
})
</script>
