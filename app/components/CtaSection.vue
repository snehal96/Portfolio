<script setup lang="ts">
import gsap from 'gsap'
import { ArrowRight, Mail } from 'lucide-vue-next'

const EMAIL = 'snehal.maheshwari14@gmail.com'
const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent('Project inquiry — via portfolio')}`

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
      scrollTrigger: { trigger: rootEl.value, start: 'top 72%' },
    })
  }, rootEl.value!)
})
onUnmounted(() => ctx?.revert())
</script>

<template>
  <section id="contact" ref="rootEl" class="relative isolate flex min-h-[90svh] items-center justify-center overflow-hidden px-6 py-28">
    <!-- ambient glow -->
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div class="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-3xl" />
      <div class="absolute left-1/3 top-2/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
    </div>

    <div ref="innerEl" class="mx-auto max-w-3xl text-center">
      <p class="text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Contact</p>
      <h2 class="mt-4 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-6xl">
        Let's build something
        <span class="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">worth shipping.</span>
      </h2>
      <p class="mx-auto mt-6 max-w-xl text-base text-slate-400 sm:text-lg">
        Tell me about your product, timeline, and constraints. I partner on Nuxt/Vue builds, AI feature
        design, and full-stack delivery — remote-first.
      </p>

      <div class="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <!-- premium gradient-border pill -->
        <a
          :href="mailto"
          class="group rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 p-px shadow-[0_0_60px_-12px_rgba(56,189,248,0.5)] transition-all duration-300 hover:shadow-[0_0_80px_-8px_rgba(56,189,248,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
        >
          <span
            class="flex items-center gap-3 rounded-full bg-surface-1 px-10 py-5 text-base font-semibold text-slate-50 transition-transform duration-300 group-hover:scale-[1.02] group-active:scale-[0.98]"
          >
            <Mail class="h-5 w-5 text-sky-400" />
            Start a project
          </span>
        </a>

        <NuxtLink
          to="/projects"
          class="inline-flex items-center gap-2 rounded-full border border-white/10 px-8 py-5 text-sm font-semibold text-slate-300 transition-colors hover:border-white/25 hover:text-slate-50"
        >
          View all work
          <ArrowRight class="h-4 w-4" />
        </NuxtLink>
      </div>

      <p class="mt-10 text-xs text-slate-500">
        {{ EMAIL }} · Replies within 1–2 business days · Bengaluru, India · Open to remote
      </p>
    </div>
  </section>
</template>
