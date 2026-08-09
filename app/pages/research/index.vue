<script setup lang="ts">
import { researchNotes } from '~/assets/data/research'
import { FileCode, ArrowRight } from 'lucide-vue-next'

useSeoMeta({
  title: 'Research & Engineering Notes — Snehal Maheshwari',
  description: 'Original engineering studies, evaluation benchmarks, and architectural notes on AI Interfaces, Agentic Workflows, MCP, and Evals.'
})

const selectedCategory = ref<string>('All')
const categories = ['All', 'AI Interfaces', 'Agent Systems', 'AI Reliability', 'Context Engineering']

const filteredNotes = computed(() => {
  if (selectedCategory.value === 'All') return researchNotes
  return researchNotes.filter(n => n.category === selectedCategory.value)
})
</script>

<template>
  <div class="min-h-screen bg-surface-0 text-slate-100 pb-24 pt-28">
    <div class="container mx-auto px-4 sm:px-6 max-w-5xl">
      <!-- Header -->
      <div class="space-y-4 border-b border-white/[0.08] pb-10">
        <div class="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-sky-300">
          Engineering Artifacts
        </div>
        <h1 class="text-3xl font-extrabold text-white sm:text-5xl tracking-tight">
          Research & Engineering Notes
        </h1>
        <p class="text-base sm:text-lg text-slate-400 max-w-3xl leading-relaxed">
          Original engineering studies, evaluation benchmarks, and architectural notes derived from building real-world AI systems, agentic workflows, and production interfaces.
        </p>

        <!-- Category Filters -->
        <div class="flex flex-wrap gap-2 pt-4">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all"
            :class="selectedCategory === cat
              ? 'border-sky-500 bg-sky-500/10 text-sky-300'
              : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'"
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Notes Grid -->
      <div class="mt-12 grid gap-6 md:grid-cols-2">
        <NuxtLink
          v-for="note in filteredNotes"
          :key="note.slug"
          :to="`/research/${note.slug}`"
          class="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-surface-1/40 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-surface-1/80"
        >
          <div>
            <div class="flex items-center justify-between">
              <span class="rounded-md border border-sky-500/20 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300">
                {{ note.category }}
              </span>
              <span class="text-[11px] text-slate-500">{{ note.readTime }}</span>
            </div>

            <h2 class="mt-4 text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
              {{ note.title }}
            </h2>
            <p class="mt-1 text-xs font-medium text-slate-400">{{ note.subtitle }}</p>
            <p class="mt-3 text-xs leading-relaxed text-slate-300 line-clamp-3">
              {{ note.summary }}
            </p>

            <div class="mt-4 space-y-1 border-t border-white/[0.06] pt-3">
              <div v-for="k in note.keyTakeaways.slice(0, 2)" :key="k" class="flex items-start gap-2 text-[11px] text-slate-400">
                <span class="h-1 w-1 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                <span class="truncate">{{ k }}</span>
              </div>
            </div>
          </div>

          <div class="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
            <span class="text-[11px] text-slate-500 font-mono">{{ note.date }}</span>
            <span class="inline-flex items-center gap-1 text-xs font-semibold text-sky-400">
              Read Research Note
              <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
