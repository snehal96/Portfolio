<script setup lang="ts">
import gsap from 'gsap'
import { ArrowRight } from 'lucide-vue-next'
import { useProjectFilters } from '~/composables/useProjectFilters'
import ProjectPage from './ProjectPage.vue'

// Book-flip project showcase: the section pins and pages are stacked flat.
// As you scroll, the TOP page flips away around its LEFT hinge (rotationY 0 -> -110)
// to reveal the next page underneath, like turning the page of a book.
const { projects } = useProjectFilters()
const pageCount = computed(() => projects.length)

const rootEl = ref<HTMLElement | null>(null)
const pageEls = ref<HTMLElement[]>([])
const activePage = ref(0)
const reduced = ref(false)
let ctx: gsap.Context | null = null

function setPageRef(el: unknown, i: number) {
  if (el) pageEls.value[i] = el as HTMLElement
}

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced.value) return

  ctx = gsap.context(() => {
    const pages = pageEls.value
    const count = pages.length
    if (count < 2) return

    // pages are stacked based on z-index (handled in template)
    pages.forEach((page, i) => {
      // left center hinge for a right-to-left flip
      gsap.set(page, { transformOrigin: 'left center', transformPerspective: 1800 })
      if (i > 0) gsap.set(page, { autoAlpha: 1 })
    })

    const seg = 1 / (count - 1)
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: rootEl.value,
        start: 'top top',
        end: `+=${(count - 1) * 90}%`,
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
      if (k === count - 1) return // The last page doesn't flip away
      const next = pages[k + 1]
      const at = k * seg
      
      // the current page flips LEFT and fades out
      tl.to(page, { rotationY: -110, opacity: 0, duration: seg * 0.88, ease: 'power2.inOut' }, at)
      
      // shade darkens as the page flips up and blocks light
      const shade = page.querySelector('.page-shade')
      if (shade) tl.fromTo(shade, { opacity: 0 }, { opacity: 1, duration: seg * 0.88, ease: 'power1.in' }, at)
      
      // the revealed page below it scales up slightly as the weight is lifted
      if (next) {
        tl.fromTo(next, { scale: 0.95 }, { scale: 1, duration: seg * 0.88, ease: 'power1.inOut' }, at)
      }
    })
  }, rootEl.value!)
})
onUnmounted(() => ctx?.revert())
</script>

<template>
  <!-- motion branch: pinned book -->
  <section
    v-if="!reduced"
    id="work"
    ref="rootEl"
    class="flex h-[100svh] flex-col overflow-hidden border-t border-white/[0.06] bg-[#07080d] px-5 sm:px-6"
  >
    <div class="flex w-full items-end justify-between gap-6 pb-6 pt-24 px-5 sm:px-6 md:px-8">
      <div class="max-w-xl">
        <p class="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Selected work</p>
        <h2 class="text-2xl font-bold tracking-tight text-white md:text-4xl">Six products — flip through</h2>
      </div>
      <div class="shrink-0 text-right">
        <p class="font-mono text-2xl font-bold tabular-nums text-white md:text-3xl">
          {{ String(activePage + 1).padStart(2, '0') }}<span class="text-slate-600"> / {{ String(pageCount).padStart(2, '0') }}</span>
        </p>
        <p class="mt-1 hidden text-[10px] uppercase tracking-[0.25em] text-slate-500 sm:block">Scroll to flip</p>
      </div>
    </div>

    <div class="relative w-full flex-1 mb-[5svh] px-5 sm:px-6 md:px-8">
      <div
        v-for="(project, i) in projects"
        :key="project.slug"
        :ref="(el) => setPageRef(el, i)"
        class="absolute inset-0"
        :class="i > 0 && 'book-page-closed'"
        :style="{ zIndex: projects.length - i, pointerEvents: i === activePage ? 'auto' : 'none' }"
      >
        <ProjectPage :project="project" :index="i" class="h-full" />
        <!-- spine shadow while the page is mid-flip -->
        <div
          v-if="i < projects.length - 1"
          class="page-shade pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-r from-black/80 via-black/25 to-transparent opacity-0"
          aria-hidden="true"
        />
      </div>
    </div>

    <div class="w-full pb-5 text-right px-5 sm:px-6 md:px-8">
      <NuxtLink
        to="/projects"
        class="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
      >
        View full project index
        <ArrowRight class="h-4 w-4" />
      </NuxtLink>
    </div>
  </section>

  <!-- reduced-motion branch: plain stacked pages, no pin, no 3D -->
  <section v-else id="work" class="border-t border-white/[0.06] bg-surface-1/30 px-5 py-24 sm:px-6">
    <div class="container mx-auto mb-14 max-w-6xl">
      <p class="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Selected work</p>
      <h2 class="text-3xl font-bold tracking-tight text-white md:text-4xl">Six products, shipped end to end</h2>
    </div>
    <div class="container mx-auto max-w-6xl space-y-10">
      <ProjectPage v-for="(project, i) in projects" :key="project.slug" :project="project" :index="i" stacked />
      <div class="text-center">
        <NuxtLink to="/projects" class="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300">
          View full project index
          <ArrowRight class="h-4 w-4" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* SSR/no-JS shows only the first page; gsap reveals the rest edge-on at mount.
   (Crawlers still see every page's text in the payload.) */
.book-page-closed {
  opacity: 0;
}
</style>
