<template>
  <article
    class="group flex flex-col h-full rounded-3xl border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden hover:border-sky-500/25 hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-300 hover:-translate-y-0.5"
  >
    <div
      class="relative h-44 sm:h-48 overflow-hidden border-b border-slate-100 dark:border-white/[0.04]"
      :class="gradientClass"
    >
      <div class="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <span class="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-white/35 mb-2">{{ hostLabel }}</span>
        <p class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white/90 tracking-tight max-w-[90%]">
          {{ project.title }}
        </p>
        <p v-if="project.tagline" class="mt-2 text-xs text-slate-600 dark:text-white/50 max-w-xs leading-relaxed line-clamp-2">
          {{ project.tagline }}
        </p>
      </div>
      <div
        class="absolute inset-0 bg-gradient-to-t from-slate-50/90 dark:from-surface-0/90 via-transparent to-transparent opacity-60"
      />
    </div>

    <div class="p-6 flex flex-col flex-1">
      <div class="flex flex-wrap items-center gap-2 mb-4">
        <span
          v-if="categoryLabel"
          class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10"
        >
          {{ categoryLabel }}
        </span>
        <span
          class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md capitalize"
          :class="typeBadgeClass"
        >
          {{ project.type }}
        </span>
      </div>

      <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-1 line-clamp-4">
        {{ project.description }}
      </p>

      <div class="flex flex-wrap gap-2 mb-5">
        <span
          v-if="project.users"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/15 text-emerald-300/90 text-xs font-medium"
        >
          <Users class="w-3.5 h-3.5 opacity-80" />
          {{ project.users }}
        </span>
        <span
          v-if="project.timeToBuild"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-500/15 text-sky-300/90 text-xs font-medium"
        >
          <Clock class="w-3.5 h-3.5 opacity-80" />
          {{ project.timeToBuild }}
        </span>
      </div>

      <div class="flex flex-wrap gap-2 mb-5">
        <span
          v-for="tech in project.stack"
          :key="tech"
          class="text-[11px] font-medium px-2 py-1 rounded-md bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/[0.06]"
        >
          {{ tech }}
        </span>
      </div>

      <NuxtLink
        :to="`/projects/${project.slug}`"
        class="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold border border-slate-200 dark:border-white/12 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/[0.06] transition-colors group/link"
      >
        Read Case Study
        <ArrowRight class="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover/link:text-sky-600 dark:group-hover/link:text-sky-400 transition-colors" />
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
    return 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-300/90'
  }
  if (props.project.type === 'experiment') {
    return 'bg-amber-500/10 border border-amber-500/20 text-amber-200/90'
  }
  return 'bg-slate-500/10 border border-slate-500/20 text-slate-300'
})
</script>
