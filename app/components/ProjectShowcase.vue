<script setup lang="ts">
import gsap from 'gsap'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useProjectFilters } from '~/composables/useProjectFilters'
import ProjectPage from './ProjectPage.vue'

const { projects } = useProjectFilters()
const pageCount = computed(() => projects.length)

const rootEl = ref<HTMLElement | null>(null)
const pageEls = ref<HTMLElement[]>([])
const activePage = ref(0)
const reduced = ref(false)
let ctx: gsap.Context | null = null
let masterTimeline: gsap.core.Timeline | null = null

function setPageRef(el: unknown, i: number) {
  if (el) pageEls.value[i] = el as HTMLElement
}

function scrollToPage(targetIndex: number) {
  if (!rootEl.value || !masterTimeline) return
  const clamped = Math.max(0, Math.min(pageCount.value - 1, targetIndex))
  const progress = clamped / (pageCount.value - 1)
  
  const st = masterTimeline.scrollTrigger
  if (st) {
    const targetScroll = st.start + progress * (st.end - st.start)
    window.scrollTo({ top: targetScroll, behavior: 'smooth' })
  }
}

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced.value) return

  ctx = gsap.context(() => {
    const pages = pageEls.value
    const count = pages.length
    if (count < 2) return

    pages.forEach((page, i) => {
      gsap.set(page, { transformOrigin: 'left center', transformPerspective: 1800 })
      if (i > 0) gsap.set(page, { autoAlpha: 1 })
    })

    const seg = 1 / (count - 1)
    masterTimeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: rootEl.value,
        start: 'top top',
        end: `+=${(count - 1) * 75}%`,
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          activePage.value = Math.min(count - 1, Math.round(self.progress * (count - 1)))
        },
      },
    })

    pages.forEach((page, k) => {
      if (k === count - 1) return
      const next = pages[k + 1]
      const at = k * seg
      
      masterTimeline!.to(page, { rotationY: -110, opacity: 0, duration: seg * 0.88, ease: 'power2.inOut' }, at)
      
      const shade = page.querySelector('.page-shade')
      if (shade) masterTimeline!.fromTo(shade, { opacity: 0 }, { opacity: 1, duration: seg * 0.88, ease: 'power1.in' }, at)
      
      if (next) {
        masterTimeline!.fromTo(next, { scale: 0.96 }, { scale: 1, duration: seg * 0.88, ease: 'power1.inOut' }, at)
      }
    })
  }, rootEl.value!)
})

onUnmounted(() => {
  ctx?.revert()
  masterTimeline = null
})
</script>

<template>
  <!-- Motion Branch: Pinned 3D Book Flip -->
  <section
    v-if="!reduced"
    id="work"
    ref="rootEl"
    class="flex h-[88svh] max-h-[680px] flex-col justify-between overflow-hidden border-t border-white/[0.06] bg-[#07080d] px-4 py-3 sm:px-6 md:h-[100svh] md:max-h-[850px] md:px-8 md:py-6"
  >
    <!-- Section Header -->
    <div class="mx-auto flex w-full max-w-6xl items-end justify-between gap-4 pb-1 pt-10 sm:pt-14 md:pb-4 md:pt-16">
      <div>
        <p class="mb-0.5 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Selected work</p>
        <h2 class="text-base font-bold tracking-tight text-white sm:text-2xl md:text-3xl">Six products — flip through</h2>
      </div>

      <!-- Counter & Page Nav Controls -->
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-1">
          <button
            type="button"
            class="rounded-lg border border-white/10 p-1.5 text-slate-300 transition-colors hover:bg-white/10 disabled:opacity-30"
            :disabled="activePage === 0"
            aria-label="Previous project"
            @click="scrollToPage(activePage - 1)"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            class="rounded-lg border border-white/10 p-1.5 text-slate-300 transition-colors hover:bg-white/10 disabled:opacity-30"
            :disabled="activePage === pageCount - 1"
            aria-label="Next project"
            @click="scrollToPage(activePage + 1)"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        </div>

        <p class="font-mono text-base font-bold tabular-nums text-white sm:text-2xl">
          {{ String(activePage + 1).padStart(2, '0') }}<span class="text-slate-600"> / {{ String(pageCount).padStart(2, '0') }}</span>
        </p>
      </div>
    </div>

    <!-- 3D Book Page Stack Container -->
    <div class="relative mx-auto my-auto h-[60svh] max-h-[460px] w-full max-w-6xl md:h-[65svh] md:max-h-[620px]">
      <div
        v-for="(project, i) in projects"
        :key="project.slug"
        :ref="(el) => setPageRef(el, i)"
        class="absolute inset-0"
        :class="i > 0 && 'book-page-closed'"
        :style="{ zIndex: projects.length - i, pointerEvents: i === activePage ? 'auto' : 'none' }"
      >
        <ProjectPage :project="project" :index="i" class="h-full" />

        <!-- spine shade shadow while page is turning -->
        <div
          v-if="i < projects.length - 1"
          class="page-shade pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-black/80 via-black/25 to-transparent opacity-0 sm:rounded-3xl"
          aria-hidden="true"
        />
      </div>
    </div>

    <!-- Bottom Footer Links -->
    <div class="mx-auto flex w-full max-w-6xl items-center justify-between pb-1 pt-1 md:pb-2 md:pt-2">
      <span class="text-[10px] uppercase tracking-widest text-slate-500 sm:text-xs">Scroll to flip pages</span>
      <NuxtLink
        to="/projects"
        class="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300 sm:text-sm"
      >
        View full project index
        <ArrowRight class="h-4 w-4" />
      </NuxtLink>
    </div>
  </section>

  <!-- Reduced-Motion Branch -->
  <section v-else id="work" class="border-t border-white/[0.06] bg-surface-1/30 px-5 py-20 sm:px-6">
    <div class="container mx-auto mb-10 max-w-6xl">
      <p class="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Selected work</p>
      <h2 class="text-2xl font-bold tracking-tight text-white md:text-3xl">Six products, shipped end to end</h2>
    </div>
    <div class="container mx-auto max-w-6xl space-y-8">
      <ProjectPage v-for="(project, i) in projects" :key="project.slug" :project="project" :index="i" class="h-auto" />
      <div class="pt-4 text-center">
        <NuxtLink to="/projects" class="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300">
          View full project index
          <ArrowRight class="h-4 w-4" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.book-page-closed {
  opacity: 0;
}
</style>
