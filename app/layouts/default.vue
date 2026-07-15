<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core'
import { Menu, X } from 'lucide-vue-next'

// TODO(snehal): add your real profile URLs, and drop a resume.pdf into public/
// if you want a resume link back in the footer.
const GITHUB_URL = 'https://github.com/'
const LINKEDIN_URL = 'https://linkedin.com/'
const EMAIL = 'snehal.maheshwari14@gmail.com'

const mobileOpen = ref(false)
const route = useRoute()

// header is transparent over the journey canvas, gains glass after scrolling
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
  <!-- overflow-x-CLIP (not hidden): hidden would make this a scroll container
       and silently kill every position:sticky descendant (the project deck) -->
  <div class="min-h-screen overflow-x-clip bg-surface-0 text-slate-100">
    <Head>
      <Title>Snehal Maheshwari | Product Engineer</Title>
      <Meta
        name="description"
        content="Product engineer shipping AI-native web apps with Nuxt, Vue, and Tailwind—from health tech and brand storytelling to developer tooling."
      />
    </Head>

    <header
      class="fixed top-0 z-50 w-full transition-colors duration-300"
      :class="scrolled || mobileOpen ? 'border-b border-white/[0.06] bg-surface-0/70 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'"
    >
      <div class="container mx-auto flex h-14 items-center justify-between gap-4 px-5 sm:h-16 sm:px-6">
        <NuxtLink to="/" class="group flex shrink-0 items-center gap-3">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-400/20 to-indigo-500/20 text-sm font-bold text-sky-300 transition-colors group-hover:border-sky-500/30"
          >
            SM
          </div>
          <div class="flex flex-col leading-tight">
            <span class="text-sm font-semibold tracking-tight text-white">Snehal Maheshwari</span>
            <span class="text-[11px] font-medium text-slate-500">Product Engineer</span>
          </div>
        </NuxtLink>

        <nav class="hidden items-center gap-1 text-sm font-medium text-slate-400 md:flex">
          <button
            v-for="link in sectionLinks"
            :key="link.hash"
            type="button"
            class="rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.04] hover:text-white"
            @click="goToSection(link.hash)"
          >
            {{ link.label }}
          </button>
          <NuxtLink to="/projects" class="rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.04] hover:text-white">
            Projects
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
            class="rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5 md:hidden"
            aria-label="Open menu"
            @click="mobileOpen = !mobileOpen"
          >
            <Menu v-if="!mobileOpen" class="h-5 w-5" />
            <X v-else class="h-5 w-5" />
          </button>
        </div>
      </div>

      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-1"
      >
        <div v-if="mobileOpen" class="flex flex-col gap-1 border-t border-white/[0.06] bg-surface-1 px-5 py-4 md:hidden">
          <button
            v-for="link in sectionLinks"
            :key="link.hash"
            type="button"
            class="border-b border-white/5 py-3 text-left font-medium text-slate-300"
            @click="goToSection(link.hash)"
          >
            {{ link.label }}
          </button>
          <NuxtLink to="/projects" class="border-b border-white/5 py-3 font-medium text-slate-300" @click="mobileOpen = false">
            Projects
          </NuxtLink>
          <button
            type="button"
            class="mt-3 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 py-3 text-center text-sm font-semibold text-slate-950"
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
