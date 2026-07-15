<template>
  <section id="projects" class="py-24 md:py-32 px-5 sm:px-6 border-t border-slate-200 dark:border-white/[0.06] bg-slate-100 dark:bg-surface-1/30">
    <div class="container mx-auto max-w-6xl">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <div class="max-w-xl">
          <p class="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400/90 mb-3">Selected work</p>
          <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">Live products &amp; platforms</h2>
          <p class="text-slate-600 dark:text-slate-400 text-[15px] leading-relaxed">
            A cross-section of shipped experiences—AI-native flows, brand tools, and developer-facing surfaces—built
            with Nuxt, Vue, Tailwind, and modern LLM stacks.
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in projectFilterTabs"
            :key="tab.id"
            type="button"
            class="px-4 py-2 rounded-full text-xs font-semibold transition-colors border"
            :class="
              activeCategory === tab.id
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white'
                : 'border-slate-300 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/20'
            "
            @click="activeCategory = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div
        v-if="filteredProjects.length === 0"
        class="rounded-2xl border border-dashed border-slate-300 dark:border-white/15 p-12 text-center text-slate-500 text-sm"
      >
        No projects in this filter yet.
      </div>
      <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
        <ProjectCard v-for="project in filteredProjects" :key="project.title" :project="project" />
      </div>

      <div class="mt-14 text-center">
        <NuxtLink
          to="/projects"
          class="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
        >
          View full project index
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { projectFilterTabs, useProjectFilters } from '~/composables/useProjectFilters'

const { activeCategory, filteredProjects } = useProjectFilters()
</script>
