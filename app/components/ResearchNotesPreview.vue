<script setup lang="ts">
import { researchNotes } from '~/assets/data/research'
import { articles } from '~/assets/data/writing'
import { ArrowRight, BookOpen, FileCode } from 'lucide-vue-next'

const featuredResearch = researchNotes.slice(0, 2)
const featuredWriting = articles.slice(0, 2)
</script>

<template>
  <section class="relative border-t border-white/[0.08] bg-surface-0/60 py-20">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div class="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-sky-300">
            Evidence & Knowledge
          </div>
          <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Research & Engineering Notes
          </h2>
          <p class="mt-2 text-base text-slate-400 max-w-2xl">
            Original engineering studies, evaluation benchmarks, and architectural notes derived from real-world implementations.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <NuxtLink
            to="/research"
            class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
          >
            <FileCode class="h-4 w-4 text-sky-400" />
            <span>All Research Notes</span>
          </NuxtLink>
          <NuxtLink
            to="/writing"
            class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
          >
            <BookOpen class="h-4 w-4 text-indigo-400" />
            <span>Technical Articles</span>
          </NuxtLink>
        </div>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <!-- Research Cards -->
        <NuxtLink
          v-for="item in featuredResearch"
          :key="item.slug"
          :to="`/research/${item.slug}`"
          class="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-surface-1/40 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-surface-1/80"
        >
          <div>
            <div class="flex items-center justify-between">
              <span class="rounded-md border border-sky-500/20 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300">
                {{ item.category }}
              </span>
              <span class="text-[11px] text-slate-500">{{ item.readTime }}</span>
            </div>

            <h3 class="mt-4 text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
              {{ item.title }}
            </h3>
            <p class="mt-2 text-xs leading-relaxed text-slate-400 line-clamp-3">
              {{ item.summary }}
            </p>
          </div>

          <div class="mt-6 flex items-center gap-1.5 text-xs font-semibold text-sky-400">
            <span>Read Research Note</span>
            <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </NuxtLink>

        <!-- Writing Cards -->
        <NuxtLink
          v-for="article in featuredWriting"
          :key="article.slug"
          :to="`/writing/${article.slug}`"
          class="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-surface-1/40 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:bg-surface-1/80"
        >
          <div>
            <div class="flex items-center justify-between">
              <span class="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-300">
                {{ article.category }}
              </span>
              <span class="text-[11px] text-slate-500">{{ article.readTime }}</span>
            </div>

            <h3 class="mt-4 text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
              {{ article.title }}
            </h3>
            <p class="mt-2 text-xs leading-relaxed text-slate-400 line-clamp-3">
              {{ article.summary }}
            </p>
          </div>

          <div class="mt-6 flex items-center gap-1.5 text-xs font-semibold text-indigo-400">
            <span>Read Technical Article</span>
            <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
