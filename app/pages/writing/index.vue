<script setup lang="ts">
import { articles } from '~/assets/data/writing'
import { BookOpen, ArrowRight } from 'lucide-vue-next'

useSeoMeta({
  title: 'Technical Articles & Writings — Snehal Maheshwari',
  description: 'Technical articles on AI Product Engineering, Generative UI, Evals, Agent Debugging, and Frontend Architecture.'
})

const selectedCategory = ref<string>('All')
const categories = ['All', 'AI Engineering', 'AI Interfaces', 'Production AI', 'Evals', 'Frontend Systems']

const filteredArticles = computed(() => {
  if (selectedCategory.value === 'All') return articles
  return articles.filter(a => a.category === selectedCategory.value)
})
</script>

<template>
  <div class="min-h-screen bg-surface-0 text-slate-100 pb-24 pt-28">
    <div class="container mx-auto px-4 sm:px-6 max-w-5xl">
      <!-- Header -->
      <div class="space-y-4 border-b border-white/[0.08] pb-10">
        <div class="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-300">
          Technical Writing
        </div>
        <h1 class="text-3xl font-extrabold text-white sm:text-5xl tracking-tight">
          Articles & Technical Writing
        </h1>
        <p class="text-base sm:text-lg text-slate-400 max-w-3xl leading-relaxed">
          In-depth engineering articles on what happens when full-stack & frontend engineering meets probabilistic AI systems in production.
        </p>

        <!-- Category Filters -->
        <div class="flex flex-wrap gap-2 pt-4">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all"
            :class="selectedCategory === cat
              ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300'
              : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'"
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Articles List -->
      <div class="mt-12 space-y-6">
        <NuxtLink
          v-for="article in filteredArticles"
          :key="article.slug"
          :to="`/writing/${article.slug}`"
          class="group flex flex-col md:flex-row md:items-center justify-between rounded-2xl border border-white/[0.08] bg-surface-1/40 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/30 hover:bg-surface-1/80 gap-6"
        >
          <div class="space-y-2 max-w-3xl">
            <div class="flex items-center gap-3">
              <span class="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-300">
                {{ article.category }}
              </span>
              <span class="text-[11px] text-slate-500">{{ article.readTime }}</span>
              <span class="text-[11px] text-slate-500 font-mono">{{ article.date }}</span>
            </div>

            <h2 class="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
              {{ article.title }}
            </h2>
            <p class="text-xs font-medium text-slate-400">{{ article.subtitle }}</p>
            <p class="text-xs leading-relaxed text-slate-300 line-clamp-2">
              {{ article.summary }}
            </p>
          </div>

          <div class="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-indigo-400">
            <span>Read Article</span>
            <ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
