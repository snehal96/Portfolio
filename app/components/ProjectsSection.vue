<script setup lang="ts">
import gsap from 'gsap'
import { projectFilterTabs, useProjectFilters } from '~/composables/useProjectFilters'

const { activeCategory, filteredProjects } = useProjectFilters()

const rootEl = ref<HTMLElement | null>(null)
const innerEl = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = gsap.context(() => {
    gsap.from(innerEl.value, {
      autoAlpha: 0,
      y: 48,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: { trigger: rootEl.value, start: 'top 78%' },
    })
  }, rootEl.value!)
})
onUnmounted(() => ctx?.revert())
</script>

<template>
  <section id="work" ref="rootEl" class="border-t border-white/[0.06] bg-surface-1/30 px-5 py-24 sm:px-6 md:py-32">
    <div ref="innerEl" class="container mx-auto max-w-6xl">
      <div class="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div class="max-w-xl">
          <p class="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Selected work</p>
          <h2 class="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">Live products &amp; platforms</h2>
          <p class="text-[15px] leading-relaxed text-slate-400">
            A cross-section of shipped experiences—AI-native flows, brand tools, and developer-facing surfaces—built
            with Nuxt, Vue, Tailwind, and modern LLM stacks.
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in projectFilterTabs"
            :key="tab.id"
            type="button"
            class="rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur transition-colors"
            :class="
              activeCategory === tab.id
                ? 'border-sky-400/40 bg-sky-400/15 text-sky-200'
                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
            "
            @click="activeCategory = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div
        v-if="filteredProjects.length === 0"
        class="rounded-2xl border border-dashed border-white/15 p-12 text-center text-sm text-slate-500"
      >
        No projects in this filter yet.
      </div>
      <div v-else class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
        <ProjectCard v-for="project in filteredProjects" :key="project.title" :project="project" />
      </div>

      <div class="mt-14 text-center">
        <NuxtLink
          to="/projects"
          class="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
        >
          View full project index
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
