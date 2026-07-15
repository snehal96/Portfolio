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

// Outer element carries the (static) positioning classes from the parent;
// inner element is the gsap tween target, so transforms never collide with
// positioning translates.
const cardEl = ref<HTMLElement | null>(null)
defineExpose({ el: cardEl })
</script>

<template>
  <div :class="stacked ? 'relative flex justify-center' : 'pointer-events-none absolute z-20'">
    <article
      ref="cardEl"
      class="pointer-events-auto rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/[0.04] backdrop-blur-xl sm:p-8"
      :class="stacked ? 'w-full max-w-xl' : 'w-[min(88vw,26rem)]'"
    >
      <p class="text-xs font-semibold uppercase tracking-[0.22em] text-sky-400">{{ chapter.kicker }}</p>
      <h2 class="mt-3 text-2xl font-bold leading-tight tracking-tight text-slate-50 sm:text-3xl">
        {{ chapter.title }}
      </h2>
      <p class="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{{ chapter.body }}</p>

      <ul class="mt-5 flex flex-wrap gap-2">
        <li
          v-for="chip in chapter.chips"
          :key="chip"
          class="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-sky-200/90"
        >
          {{ chip }}
        </li>
      </ul>

      <NuxtLink
        v-if="chapter.link"
        :to="chapter.link.to"
        class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
      >
        {{ chapter.link.label }}
        <ArrowRight class="h-4 w-4" />
      </NuxtLink>
    </article>
  </div>
</template>
