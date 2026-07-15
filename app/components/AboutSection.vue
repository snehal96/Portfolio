<template>
  <section id="about" class="py-24 md:py-32 px-5 sm:px-6 border-t border-slate-200 dark:border-white/[0.06] bg-slate-100 dark:bg-surface-1/50">
    <div class="container mx-auto max-w-5xl">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400/90 mb-3">About</p>
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight max-w-xl leading-tight">
            Calm interfaces. Reliable systems. Clear outcomes.
          </h2>
        </div>
        <p class="text-sm text-slate-500 max-w-xs leading-relaxed">
          Placeholder: add years of experience, notable employers, or education when you’re ready.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-10 md:gap-16">
        <div class="space-y-6 text-slate-600 dark:text-slate-400 text-[15px] leading-relaxed">
          <p>
            I’m <strong class="text-slate-900 dark:text-white font-semibold">Snehal</strong>—a product engineer who ships end-to-end web
            products. I’m happiest when design, performance, and AI features align into something people trust enough
            to use daily.
          </p>
          <p>
            My work spans consumer health tech, brand storytelling platforms, learning tools, and internal
            operations software—always with the same bar: accessible UI, maintainable code, and measurable user value.
          </p>
        </div>
        <div class="space-y-8">
          <ul class="space-y-4">
            <li
              v-for="item in highlights"
              :key="item"
              class="flex gap-3 text-slate-700 dark:text-slate-300 text-[15px] leading-snug"
            >
              <span
                class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 dark:from-sky-400 dark:to-indigo-500"
              />
              {{ item }}
            </li>
          </ul>
          <div class="flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              download
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 dark:border-white/15 text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-white/[0.04] transition-colors"
            >
              <FileText class="w-4 h-4 text-slate-500 dark:text-slate-400" />
              Resume (add PDF)
            </a>
            <NuxtLink
              to="/projects"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
            >
              See work
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { FileText } from 'lucide-vue-next'

const highlights = [
  'Full-stack ownership: APIs, data modeling, and polished Nuxt/Vue frontends',
  'LLM integrations with careful UX—latency, errors, and trust states included',
  'Tailwind-first design systems that stay consistent as products grow',
]
</script>
