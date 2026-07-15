<script setup lang="ts">
const props = defineProps<{
  progress: number // 0..1
  done: boolean
}>()

const percent = computed(() => Math.round(props.progress * 100))

// gentle reassurance on slow connections
const showSlowHint = ref(false)
let slowTimer: ReturnType<typeof setTimeout> | undefined
onMounted(() => {
  slowTimer = setTimeout(() => {
    if (!props.done) showSlowHint.value = true
  }, 8000)
})
onUnmounted(() => clearTimeout(slowTimer))
</script>

<template>
  <div class="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#050507]">
    <div
      class="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-lg font-extrabold tracking-tight"
    >
      <span class="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">SM</span>
    </div>

    <p class="mt-10 font-mono text-6xl font-light tabular-nums text-slate-100 sm:text-7xl">
      {{ percent }}<span class="text-2xl text-slate-500">%</span>
    </p>

    <div class="mt-8 h-px w-56 overflow-hidden rounded-full bg-white/10 sm:w-72">
      <div
        class="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 transition-[width] duration-200 ease-out"
        :style="{ width: `${percent}%` }"
      />
    </div>

    <p class="mt-6 text-xs uppercase tracking-[0.3em] text-slate-500">Preparing the experience</p>
    <p
      class="mt-2 h-4 text-xs text-slate-600 transition-opacity duration-500"
      :class="showSlowHint && !done ? 'opacity-100' : 'opacity-0'"
    >
      Taking a little longer than usual — almost there.
    </p>
  </div>
</template>
