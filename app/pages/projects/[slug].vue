<template>
  <div class="min-h-screen bg-slate-50 dark:bg-surface-0 text-slate-900 dark:text-slate-100 pb-24">
    <div v-if="project" class="container mx-auto px-5 sm:px-6 max-w-5xl pt-28">
      <NuxtLink to="/projects" class="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-8 transition-colors">
        <ArrowLeft class="w-4 h-4" />
        Back to projects
      </NuxtLink>

      <header class="mb-12">
        <h1 class="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">{{ project.title }}</h1>
        <p class="text-xl text-slate-600 dark:text-slate-400 max-w-2xl">{{ project.tagline }}</p>
        
        <div class="flex flex-wrap gap-2 mt-6">
          <span
            v-for="tech in project.stack"
            :key="tech"
            class="text-xs font-medium px-2.5 py-1 rounded-md bg-white dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/[0.06]"
          >
            {{ tech }}
          </span>
        </div>
      </header>

      <!-- Browser Mockup for Iframe -->
      <div class="mb-16 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-surface-1 overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-black/50">
        <div class="flex items-center gap-2 px-4 py-3 border-b border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02]">
          <div class="flex gap-1.5">
            <div class="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div class="w-3 h-3 rounded-full bg-amber-500/80"></div>
            <div class="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          </div>
          <div class="flex-1 flex justify-center">
            <div class="flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 dark:bg-black/20 border border-slate-200 dark:border-white/5 text-xs text-slate-500 dark:text-slate-400 font-mono w-full max-w-md">
              <Lock class="w-3 h-3 opacity-50" />
              {{ project.link }}
            </div>
          </div>
          <a :href="project.link" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors" title="Open in new tab">
            <ExternalLink class="w-4 h-4" />
          </a>
        </div>
        <div class="aspect-video w-full bg-slate-50 dark:bg-surface-0 relative">
          <iframe 
            :src="project.link" 
            class="absolute inset-0 w-full h-full border-0"
            title="Project Preview"
            loading="lazy"
          ></iframe>
          <div class="absolute inset-0 flex items-center justify-center bg-slate-50 dark:bg-surface-0 text-slate-500 dark:text-slate-400 pointer-events-none -z-10">
            Loading preview...
          </div>
        </div>
        <div class="p-3 text-center text-xs text-slate-500 bg-white dark:bg-surface-1 border-t border-slate-100 dark:border-white/5">
          If the preview doesn't load, <a :href="project.link" target="_blank" rel="noopener noreferrer" class="text-sky-600 dark:text-sky-400 hover:underline">view the live site here</a>.
        </div>
      </div>

      <!-- Stats Grid -->
      <div v-if="project.stats && project.stats.length > 0" class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
        <div v-for="stat in project.stats" :key="stat.label" class="p-6 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/[0.02] flex flex-col items-center justify-center text-center shadow-sm">
          <div class="text-3xl font-bold text-slate-900 dark:text-white mb-1">{{ stat.value }}</div>
          <div class="text-sm text-slate-600 dark:text-slate-400">{{ stat.label }}</div>
        </div>
      </div>

      <!-- Content Sections -->
      <div class="grid md:grid-cols-3 gap-12">
        <div class="md:col-span-2 space-y-12">
          <section v-if="project.what">
            <h2 class="text-2xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Info class="w-5 h-5 text-sky-500 dark:text-sky-400" />
              What is it?
            </h2>
            <p class="text-slate-700 dark:text-slate-300 leading-relaxed">{{ project.what }}</p>
          </section>

          <section v-if="project.how">
            <h2 class="text-2xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Settings class="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
              How it works
            </h2>
            <p class="text-slate-700 dark:text-slate-300 leading-relaxed">{{ project.how }}</p>
          </section>

          <section v-if="project.why">
            <h2 class="text-2xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Lightbulb class="w-5 h-5 text-amber-500 dark:text-amber-400" />
              Why it was built
            </h2>
            <p class="text-slate-700 dark:text-slate-300 leading-relaxed">{{ project.why }}</p>
          </section>
        </div>

        <div class="space-y-8">
          <section v-if="project.whoFor" class="p-6 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/[0.02] shadow-sm">
            <h3 class="text-lg font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Users class="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
              Target Audience
            </h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{{ project.whoFor }}</p>
          </section>

          <div class="p-6 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/[0.02] shadow-sm">
            <h3 class="text-lg font-semibold text-slate-900 dark:text-white mb-4">Project Details</h3>
            <dl class="space-y-4 text-sm">
              <div v-if="project.category">
                <dt class="text-slate-500 mb-1">Category</dt>
                <dd class="text-slate-700 dark:text-slate-300 capitalize">{{ project.category }}</dd>
              </div>
              <div v-if="project.type">
                <dt class="text-slate-500 mb-1">Status</dt>
                <dd class="text-slate-700 dark:text-slate-300 capitalize">{{ project.type }}</dd>
              </div>
              <div v-if="project.timeToBuild">
                <dt class="text-slate-500 mb-1">Timeline</dt>
                <dd class="text-slate-700 dark:text-slate-300">{{ project.timeToBuild }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="container mx-auto px-5 sm:px-6 max-w-5xl pt-32 text-center">
      <h1 class="text-3xl font-bold text-slate-900 dark:text-white mb-4">Project not found</h1>
      <NuxtLink to="/projects" class="text-sky-600 dark:text-sky-400 hover:underline">Return to projects</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft, ExternalLink, Lock, Info, Settings, Lightbulb, Users } from 'lucide-vue-next'
import { useProjectFilters } from '~/composables/useProjectFilters'

const route = useRoute()
const { projects } = useProjectFilters()

const project = computed(() => {
  return projects.find(p => p.slug === route.params.slug)
})

useHead({
  title: project.value ? `${project.value.title} | Case Study` : 'Project Not Found',
})
</script>