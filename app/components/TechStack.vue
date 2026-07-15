<template>
  <section id="stack" class="py-24 md:py-28 px-5 sm:px-6 border-t border-slate-200 dark:border-white/[0.06]">
    <div class="container mx-auto max-w-5xl mb-14">
      <p class="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400/90 mb-3">Tech stack</p>
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight max-w-2xl">
        Tools I reach for to ship fast—without cutting corners.
      </h2>
      <p class="mt-4 text-slate-600 dark:text-slate-400 max-w-xl text-[15px] leading-relaxed">
        Nuxt and Vue for product velocity, Tailwind for consistent UI, and modern AI APIs where they genuinely help
        users—not as a gimmick.
      </p>
    </div>

    <div class="container mx-auto max-w-5xl grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
      <article
        v-for="skill in stackData"
        :key="skill.name"
        class="group rounded-2xl border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] p-5 hover:border-sky-500/25 hover:bg-slate-50 dark:hover:bg-white/[0.03] shadow-sm dark:shadow-none transition-all duration-300"
      >
        <div class="flex items-start justify-between gap-3 mb-3">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-100 dark:border-sky-500/20 group-hover:scale-105 transition-transform"
          >
            <component :is="getIcon(skill.icon)" class="w-5 h-5" />
          </div>
          <span
            class="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400"
          >
            {{ skill.level }}
          </span>
        </div>
        <h3 class="font-semibold text-slate-900 dark:text-white">{{ skill.name }}</h3>
        <p class="text-xs text-slate-500 mt-1">{{ skill.group }}</p>
      </article>
    </div>

    <div class="relative overflow-hidden border-y border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-surface-1/40 py-5">
      <div class="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-slate-50 dark:from-surface-0 to-transparent" />
      <div class="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-slate-50 dark:from-surface-0 to-transparent" />
      <div class="flex animate-marquee whitespace-nowrap gap-14 items-center">
        <span
          v-for="(item, index) in [...stackData, ...stackData]"
          :key="`${item.name}-${index}`"
          class="text-lg font-semibold text-slate-600 hover:text-slate-900 dark:hover:text-slate-300 transition-colors duration-300 select-none flex items-center gap-2"
        >
          <component :is="getIcon(item.icon)" class="w-5 h-5 opacity-60" />
          {{ item.name }}
        </span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  Box,
  Code2,
  Cpu,
  Database,
  Layout,
  FileCode,
  Server,
  Cloud,
  Container,
  Sparkles,
  Zap,
} from 'lucide-vue-next'
import skills from '~/assets/data/skills.json'

const stackData = skills

const iconMap: Record<string, typeof Box> = {
  Box,
  Layout,
  Cpu,
  Database,
  Code2,
  FileCode,
  Server,
  Cloud,
  Container,
  Sparkles,
  Zap,
}

const getIcon = (name: string) => iconMap[name] ?? Box
</script>

<style scoped>
.animate-marquee {
  animation: marquee 28s linear infinite;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
</style>
