<template>
  <section class="relative min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div
        class="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.1)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_50%,transparent)]"
      />
      <div
        class="absolute -top-32 left-1/2 -translate-x-1/2 w-[min(100%,720px)] h-[420px] rounded-full bg-gradient-to-b from-sky-400/20 via-indigo-400/15 dark:from-sky-500/15 dark:via-indigo-500/10 to-transparent blur-3xl opacity-80"
      />
      <div
        class="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-indigo-500/10 dark:bg-indigo-600/5 blur-[100px]"
      />
    </div>

    <div class="container mx-auto px-5 sm:px-6 py-16 md:py-24 relative z-10">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div class="lg:col-span-7">
          <p
            class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400/90 mb-6"
          >
            <span class="h-px w-8 bg-sky-500/50" />
            Available for select projects
          </p>

          <h1
            class="text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] mb-6"
          >
            Product engineer shipping
            <span
              class="bg-gradient-to-r from-sky-500 via-sky-600 to-indigo-600 dark:from-sky-300 dark:via-sky-400 dark:to-indigo-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient"
            >
              AI-native experiences
            </span>
            on the web.
          </h1>

          <p class="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed mb-10">
            I design and build production Nuxt &amp; Vue apps with Tailwind-level polish—pairing solid architecture
            with LLM-powered features customers actually trust.
          </p>

          <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-14">
            <NuxtLink
              to="/projects"
              class="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-lg shadow-sky-500/10"
            >
              View selected work
            </NuxtLink>
            <a
              href="#contact"
              class="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-semibold border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-colors"
            >
              Start a conversation
            </a>
          </div>

          <dl class="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-lg">
            <div class="rounded-2xl border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] px-4 py-4 shadow-sm dark:shadow-none">
              <dt class="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Products shipped</dt>
              <dd class="text-2xl font-bold text-slate-900 dark:text-white mt-1">6+</dd>
            </div>
            <div class="rounded-2xl border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] px-4 py-4 shadow-sm dark:shadow-none">
              <dt class="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Focus</dt>
              <dd class="text-lg font-semibold text-slate-900 dark:text-white mt-1 leading-snug">Nuxt · Vue · AI</dd>
            </div>
            <div class="col-span-2 sm:col-span-1 rounded-2xl border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] px-4 py-4 shadow-sm dark:shadow-none">
              <dt class="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Based</dt>
              <dd class="text-lg font-semibold text-slate-900 dark:text-white mt-1">Remote · IST (placeholder)</dd>
            </div>
          </dl>
        </div>

        <div class="lg:col-span-5">
          <div
            class="relative rounded-3xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-gradient-to-br dark:from-surface-2 dark:to-surface-1 p-6 sm:p-8 shadow-xl shadow-slate-200/50 dark:shadow-2xl dark:shadow-black/40"
          >
            <div class="absolute top-4 right-4 flex gap-1.5">
              <span class="h-2 w-2 rounded-full bg-red-400/80" />
              <span class="h-2 w-2 rounded-full bg-amber-400/80" />
              <span class="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <p class="text-xs font-mono text-slate-500 mb-4 mt-6">recent_shipments.ts</p>
            <ul class="space-y-4 font-mono text-sm">
              <li v-for="line in codeLines" :key="line" class="flex gap-3 text-slate-600 dark:text-slate-400">
                <span class="text-slate-400 dark:text-slate-600 select-none w-5 text-right">{{ line.n }}</span>
                <span>
                  <span class="text-indigo-600 dark:text-indigo-400">{{ line.k }}</span>
                  <span class="text-slate-500">: </span>
                  <span :class="line.vClass">{{ line.v }}</span>
                </span>
              </li>
            </ul>
            <div
              class="mt-8 pt-6 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between text-xs text-slate-500"
            >
              <span>Stack you’ll see across my work</span>
              <span class="text-sky-600 dark:text-sky-400/90 font-medium">Nuxt · Vue · Tailwind · LLMs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const codeLines = [
  { n: 1, k: 'allernote', v: '"cosmetic safety, fast"', vClass: 'text-emerald-600 dark:text-emerald-400/90' },
  { n: 2, k: 'kathakar', v: '"brand stories, at scale"', vClass: 'text-sky-600 dark:text-sky-400/90' },
  { n: 3, k: 'algoreason', v: '"practice, structured"', vClass: 'text-indigo-600 dark:text-indigo-400/90' },
  { n: 4, k: 'status', v: '"shipping"', vClass: 'text-amber-600 dark:text-amber-400/90' },
]
</script>

<style scoped>
.animate-gradient {
  animation: gradient-shift 10s ease infinite;
}
</style>
