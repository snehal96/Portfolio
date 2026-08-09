<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core'
import { Menu, X } from 'lucide-vue-next'

const GITHUB_URL = 'https://github.com/snehal96'
const LINKEDIN_URL = 'https://linkedin.com/in/snehal96'
const EMAIL = 'snehal.maheshwari14@gmail.com'

const mobileOpen = ref(false)
const route = useRoute()

const { y: scrollY } = useWindowScroll()
const scrolled = computed(() => scrollY.value > 40)

const sectionLinks = [
  { hash: '#experience', label: 'Experience' },
  { hash: '#work', label: 'Work' },
  { hash: '#stack', label: 'Stack' },
]

function goToSection(hash: string) {
  mobileOpen.value = false
  if (route.path === '/') {
    const { $lenis } = useNuxtApp()
    if ($lenis) $lenis.scrollTo(hash, { offset: -80 })
    else document.querySelector(hash)?.scrollIntoView()
  } else {
    navigateTo(`/${hash}`)
  }
}
</script>

<template>
  <div class="min-h-screen overflow-x-clip bg-surface-0 text-slate-100">
    <Head>
      <Title>Snehal Maheshwari | Product Engineer</Title>
      <Meta
        name="description"
        content="Product engineer shipping AI-native web apps with Nuxt, Vue, and Tailwind—from health tech and brand storytelling to developer tooling."
      />
    </Head>

    <header
      class="fixed top-0 z-50 w-full transition-all duration-300"
      :class="scrolled || mobileOpen ? 'border-b border-white/[0.08] bg-surface-0/80 backdrop-blur-2xl' : 'border-b border-transparent bg-transparent'"
    >
      <div class="container mx-auto flex h-14 items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
        <NuxtLink to="/" class="group flex shrink-0 items-center gap-3" @click="mobileOpen = false">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-400/20 to-indigo-500/20 text-sm font-bold text-sky-300 transition-colors group-hover:border-sky-500/30"
          >
            SM
          </div>
          <div class="flex flex-col leading-tight">
            <span class="text-sm font-semibold tracking-tight text-white">Snehal Maheshwari</span>
            <span class="text-[11px] font-medium text-slate-400">Lead Software Engineer</span>
          </div>
        </NuxtLink>

        <nav class="hidden items-center gap-1 text-sm font-medium text-slate-300 md:flex">
          <button
            type="button"
            class="rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-white"
            @click="goToSection('#work')"
          >
            Work
          </button>
          <NuxtLink to="/research" class="rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-white">
            Research
          </NuxtLink>
          <NuxtLink to="/writing" class="rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-white">
            Writing
          </NuxtLink>
          <NuxtLink to="/about" class="rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-white">
            About
          </NuxtLink>
          <NuxtLink to="/projects" class="rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-white">
            Archive
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="hidden items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 p-px sm:inline-flex"
            @click="goToSection('#contact')"
          >
            <span class="rounded-full bg-surface-0 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-surface-2">
              Get in touch
            </span>
          </button>
          <button
            type="button"
            class="rounded-xl border border-white/12 bg-white/[0.04] p-2 text-slate-200 transition-colors hover:bg-white/10 md:hidden"
            aria-label="Toggle navigation menu"
            @click="mobileOpen = !mobileOpen"
          >
            <Menu v-if="!mobileOpen" class="h-5 w-5" />
            <X v-else class="h-5 w-5" />
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="mobileOpen" class="flex flex-col border-t border-white/10 bg-[#080910]/95 px-5 py-4 backdrop-blur-2xl md:hidden">
          <button
            type="button"
            class="border-b border-white/[0.06] py-3.5 text-left text-sm font-semibold text-slate-200 transition-colors active:text-sky-400"
            @click="goToSection('#work')"
          >
            Work
          </button>
          <NuxtLink to="/research" class="border-b border-white/[0.06] py-3.5 text-sm font-semibold text-slate-200" @click="mobileOpen = false">
            Research
          </NuxtLink>
          <NuxtLink to="/writing" class="border-b border-white/[0.06] py-3.5 text-sm font-semibold text-slate-200" @click="mobileOpen = false">
            Writing
          </NuxtLink>
          <NuxtLink to="/about" class="border-b border-white/[0.06] py-3.5 text-sm font-semibold text-slate-200" @click="mobileOpen = false">
            About
          </NuxtLink>
          <NuxtLink to="/projects" class="border-b border-white/[0.06] py-3.5 text-sm font-semibold text-slate-200" @click="mobileOpen = false">
            Archive
          </NuxtLink>
          <button
            type="button"
            class="mt-4 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 py-3 text-center text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 active:scale-[0.98]"
            @click="goToSection('#contact')"
          >
            Get in touch
          </button>
        </div>
      </Transition>
    </header>

    <main>
      <slot />
    </main>

    <footer class="border-t border-white/[0.06] bg-surface-1/60">
      <div
        class="container mx-auto flex flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-slate-500 sm:flex-row sm:px-6"
      >
        <p>© {{ new Date().getFullYear() }} Snehal Maheshwari. All rights reserved.</p>
        <div class="flex items-center gap-5">
          <a :href="GITHUB_URL" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-white">GitHub</a>
          <a :href="LINKEDIN_URL" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-white">LinkedIn</a>
          <a :href="`mailto:${EMAIL}`" class="transition-colors hover:text-white">{{ EMAIL }}</a>
        </div>
      </div>
    </footer>
  </div>
</template>
