<script setup lang="ts">
import gsap from 'gsap'

const outerEl = ref<HTMLElement | null>(null)
const innerEl = ref<HTMLElement | null>(null)
let breathing: gsap.core.Tween | null = null

function play() {
  if (breathing || !innerEl.value) return
  breathing = gsap.to(innerEl.value, {
    y: -8,
    scale: 1.01,
    duration: 3.2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  })
}

onUnmounted(() => {
  breathing?.kill()
  breathing = null
})

defineExpose({ el: outerEl, play })
</script>

<template>
  <div
    ref="outerEl"
    class="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4 text-center sm:px-6"
  >
    <div ref="innerEl" class="relative max-w-5xl">
      <!-- radial scrim for text contrast over the canvas -->
      <div
        class="absolute -inset-x-12 -inset-y-12 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(5,5,7,0.88),transparent)] sm:-inset-x-24 sm:-inset-y-16"
        aria-hidden="true"
      />

      <p
        class="mx-auto inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-sky-300 backdrop-blur-md sm:px-4 sm:py-1.5 sm:text-xs"
      >
        <span>AI-native interfaces · Agent engineering · Evals · Context engineering</span>
      </p>

      <h1 class="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-50 xs:text-4xl sm:mt-7 sm:text-6xl lg:text-7xl xl:text-8xl">
        I build AI-powered products from
        <span
          class="animate-gradient bg-gradient-to-r from-sky-400 via-indigo-400 to-sky-400 bg-[length:200%_auto] bg-clip-text text-transparent"
        >
          idea to production.
        </span>
      </h1>

      <p class="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:mt-7 sm:text-base lg:text-lg">
        Lead Software Engineer specializing in frontend systems and AI product engineering. I work across product discovery, UX, system design, AI workflows, evaluation, and production deployment.
      </p>
    </div>
  </div>
</template>

<style scoped>
.animate-gradient {
  animation: gradient-shift 10s ease infinite;
}
@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
</style>
