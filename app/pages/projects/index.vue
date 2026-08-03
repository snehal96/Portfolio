<template>
  <div class="min-h-screen bg-slate-50 dark:bg-surface-0">
    <div class="container mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      <div class="mb-8 max-w-2xl sm:mb-12">
        <p class="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400/90 sm:mb-3">Portfolio</p>
        <h1 class="mb-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
          All projects
        </h1>
        <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm md:text-[15px]">
          Consumer AI, B2B storytelling, learning tools, and vertical SaaS—each linked to a live deployment. Filter by
          focus area or browse the full set.
        </p>
      </div>

      <!-- Scrollable filter tabs on mobile -->
      <div class="mb-8 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:mb-12">
        <button
          v-for="tab in projectFilterTabs"
          :key="tab.id"
          type="button"
          class="shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur transition-all sm:px-4 sm:py-2"
          :class="
            activeCategory === tab.id
              ? 'border-sky-400/40 bg-sky-400/15 text-sky-200 shadow-md shadow-sky-500/15'
              : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
          "
          @click="activeCategory = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <div
        v-if="filteredProjects.length === 0"
        class="rounded-2xl border border-dashed border-slate-200 p-12 text-center text-xs text-slate-500 dark:border-white/15 sm:text-sm"
      >
        No projects in this filter.
      </div>
      <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-3">
        <ProjectCard v-for="project in filteredProjects" :key="project.title" :project="project" />
      </div>

      <div class="mt-16 text-center sm:mt-20">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 text-xs font-semibold text-sky-600 transition-colors dark:text-sky-400 dark:hover:text-sky-300 sm:text-sm"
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

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
