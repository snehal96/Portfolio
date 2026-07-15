<template>
  <section id="capabilities" class="py-24 md:py-32 px-5 sm:px-6 container mx-auto max-w-6xl">
    <div class="mb-16 max-w-2xl">
      <p class="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400/90 mb-3">Capabilities</p>
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">How I help teams win</h2>
      <p class="text-slate-600 dark:text-slate-400 text-[15px] leading-relaxed">
        From zero-to-one MVPs to mature product refactors—structured delivery, clear communication, and code you can
        hand off without regret.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
      <article
        class="group relative rounded-3xl border border-slate-200 dark:border-white/[0.06] bg-gradient-to-b from-slate-50 dark:from-white/[0.04] to-transparent p-8 overflow-hidden hover:border-sky-500/20 transition-colors duration-300"
      >
        <div
          class="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        <div class="relative">
          <div
            class="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-500/15 border border-sky-200 dark:border-sky-500/25 flex items-center justify-center text-sky-600 dark:text-sky-400 mb-6"
          >
            <Rocket class="w-6 h-6" />
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Product delivery</h3>
          <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            Scoped roadmaps, vertical slices, and shippable milestones. I turn fuzzy requirements into working Nuxt/Vue
            surfaces your team can iterate on.
          </p>
        </div>
      </article>

      <article
        class="group relative rounded-3xl border border-slate-200 dark:border-white/[0.06] bg-gradient-to-b from-slate-50 dark:from-white/[0.04] to-transparent p-8 overflow-hidden hover:border-indigo-500/20 transition-colors duration-300"
      >
        <div
          class="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        <div class="relative">
          <div
            class="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/25 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6"
          >
            <Brain class="w-6 h-6" />
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">AI in the product</h3>
          <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            LLM features with guardrails: streaming UX, fallbacks, evaluation hooks, and cost-aware architecture—not a
            demo bolted onto the side.
          </p>
        </div>
      </article>

      <article
        class="group relative rounded-3xl border border-slate-200 dark:border-white/[0.06] bg-gradient-to-b from-slate-50 dark:from-white/[0.04] to-transparent p-8 overflow-hidden hover:border-emerald-500/20 transition-colors duration-300"
      >
        <div
          class="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        <div class="relative">
          <div
            class="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6"
          >
            <LayoutTemplate class="w-6 h-6" />
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">UI engineering</h3>
          <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            Tailwind-native components, responsive layouts, and motion that supports comprehension—interfaces that
            feel intentional, not noisy.
          </p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Rocket, Brain, LayoutTemplate } from 'lucide-vue-next'
</script>
