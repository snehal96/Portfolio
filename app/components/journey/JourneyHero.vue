<script setup lang="ts">
import gsap from 'gsap'

// Outer wrapper: receives the scroll timeline's exit tween (parent-owned).
// Inner wrapper: runs the idle breathing loop. Keeping them separate means
// the two transforms never fight.
const outerEl = ref<HTMLElement | null>(null)
const innerEl = ref<HTMLElement | null>(null)
let breathing: gsap.core.Tween | null = null

function play() {
  if (breathing || !innerEl.value) return
  breathing = gsap.to(innerEl.value, {
    y: -10,
    scale: 1.012,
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
    class="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 text-center"
  >
    <div ref="innerEl" class="relative max-w-5xl">
      <!-- radial scrim for text contrast over the canvas -->
      <div
        class="absolute -inset-x-24 -inset-y-16 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(5,5,7,0.72),transparent)]"
        aria-hidden="true"
      />

      <p
        class="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium tracking-wide text-slate-300 backdrop-blur-sm"
      >
        <span class="relative flex h-2 w-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        Available for select projects
      </p>

      <h1 class="mt-8 text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-50 sm:text-7xl xl:text-8xl">
        Lead engineer shipping
        <span
          class="animate-gradient bg-gradient-to-r from-sky-400 via-indigo-400 to-sky-400 bg-[length:200%_auto] bg-clip-text text-transparent"
        >
          AI-native experiences
        </span>
        on the web.
      </h1>

      <p class="mx-auto mt-8 max-w-2xl text-base text-slate-400 sm:text-lg">
        Vue · Nuxt · React · TypeScript — 7+ years, surfaces serving ~5M requests a day. Scroll to walk through the work.
      </p>
    </div>
  </div>
</template>

<style scoped>
.animate-gradient {
  animation: gradient-shift 10s ease infinite;
}
</style>
