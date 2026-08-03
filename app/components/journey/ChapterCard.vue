<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import type { JourneyChapter } from '~/assets/data/journey'

withDefaults(
  defineProps<{
    chapter: JourneyChapter
    /** Stacked = normal document flow (reduced-motion fallback); default is absolute overlay for the pinned scrub. */
    stacked?: boolean
  }>(),
  { stacked: false },
)

const cardEl = ref<HTMLElement | null>(null)
defineExpose({ el: cardEl })
</script>

<template>
  <div :class="stacked ? 'relative flex justify-center' : 'pointer-events-none absolute z-20'">
    <article
      ref="cardEl"
      class="pointer-events-auto rounded-2xl border border-white/15 bg-[#0a0b12]/95 p-5 shadow-2xl shadow-black/60 ring-1 ring-inset ring-white/[0.06] backdrop-blur-2xl sm:rounded-3xl sm:border-white/10 sm:bg-white/[0.08] sm:p-7"
      :class="stacked ? 'w-full max-w-xl' : 'w-[min(92vw,26rem)]'"
    >
      <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-400 sm:text-xs">{{ chapter.kicker }}</p>
      <h2 class="mt-2 text-xl font-bold leading-tight tracking-tight text-slate-50 sm:mt-3 sm:text-2xl lg:text-3xl">
        {{ chapter.title }}
      </h2>
      <p class="mt-2.5 text-xs leading-relaxed text-slate-300 sm:mt-4 sm:text-sm md:text-base">{{ chapter.body }}</p>

      <ul class="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
        <li
          v-for="chip in chapter.chips"
          :key="chip"
          class="rounded-full border border-sky-400/20 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200 sm:px-3 sm:py-1 sm:text-xs"
        >
          {{ chip }}
        </li>
      </ul>

      <NuxtLink
        v-if="chapter.link"
        :to="chapter.link.to"
        class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300 sm:mt-6 sm:text-sm"
      >
        {{ chapter.link.label }}
        <ArrowRight class="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </NuxtLink>
    </article>
  </div>
</template>
