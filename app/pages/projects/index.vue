<template>
  <div class="min-h-screen bg-slate-50 dark:bg-surface-0">
    <div class="pt-28 pb-16 px-5 sm:px-6 container mx-auto max-w-6xl">
      <div class="max-w-2xl mb-12">
        <p class="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400/90 mb-3">Portfolio</p>
        <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-5 leading-tight">
          All projects
        </h1>
        <p class="text-slate-600 dark:text-slate-400 text-[15px] leading-relaxed">
          Consumer AI, B2B storytelling, learning tools, and vertical SaaS—each linked to a live deployment. Filter by
          focus area or browse the full set.
        </p>
      </div>

      <div class="flex flex-wrap gap-2 mb-12">
        <button
          v-for="tab in projectFilterTabs"
          :key="tab.id"
          type="button"
          class="px-4 py-2 rounded-full text-xs font-semibold transition-colors border backdrop-blur"
          :class="
            activeCategory === tab.id
              ? 'border-sky-400/40 bg-sky-400/15 text-sky-200'
              : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
          "
          @click="activeCategory = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <div
        v-if="filteredProjects.length === 0"
        class="rounded-2xl border border-dashed border-slate-200 dark:border-white/15 p-12 text-center text-slate-500 text-sm"
      >
        No projects in this filter.
      </div>
      <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
        <ProjectCard v-for="project in filteredProjects" :key="project.title" :project="project" />
      </div>

      <div class="mt-20 text-center">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
        >
          <span aria-hidden="true">←</span>
          Back to home
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { projectFilterTabs, useProjectFilters } from '~/composables/useProjectFilters'

const { activeCategory, filteredProjects } = useProjectFilters()

useHead({
  title: 'All projects | Snehal Maheshwari',
  meta: [
    {
      name: 'description',
      content:
        'Portfolio of shipped products: AllerNote, Kathakar, AlgoReason, Sew Master, ReelStack, NapStories—and more built with Nuxt, Vue, Tailwind, and AI.',
    },
  ],
})
</script>
