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

<template>
  <section id="stack" class="border-t border-white/[0.06] py-20 md:py-24">
    <div class="container mx-auto mb-10 max-w-5xl px-5 sm:px-6">
      <p class="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Tech stack</p>
      <h2 class="max-w-2xl text-2xl font-bold tracking-tight text-white md:text-3xl">
        Tools I reach for to ship fast—without cutting corners.
      </h2>
    </div>

    <div class="relative overflow-hidden border-y border-white/[0.06] bg-surface-1/40 py-5">
      <div class="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface-0 to-transparent" />
      <div class="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface-0 to-transparent" />
      <div class="animate-marquee flex select-none items-center gap-14 whitespace-nowrap">
        <span
          v-for="(item, index) in [...stackData, ...stackData]"
          :key="`${item.name}-${index}`"
          class="flex items-center gap-2 text-lg font-semibold text-slate-500 transition-colors duration-300 hover:text-slate-200"
        >
          <component :is="getIcon(item.icon)" class="h-5 w-5 opacity-60" />
          {{ item.name }}
        </span>
      </div>
    </div>
  </section>
</template>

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

@media (prefers-reduced-motion: reduce) {
  .animate-marquee {
    animation: none;
  }
}
</style>
