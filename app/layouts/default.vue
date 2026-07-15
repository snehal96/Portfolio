<template>
  <div class="min-h-screen bg-slate-50 dark:bg-surface-0 text-slate-900 dark:text-slate-100 selection:bg-sky-500/25 selection:text-white overflow-x-hidden">
    <Head>
      <Title>Snehal Maheshwari | Product Engineer</Title>
      <Meta
        name="description"
        content="Product engineer shipping AI-native web apps with Nuxt, Vue, and Tailwind—from health tech and brand storytelling to developer tooling."
      />
    </Head>

    <header
      class="fixed top-0 w-full z-50 border-b border-slate-200 dark:border-white/[0.06] bg-white/75 dark:bg-surface-0/75 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-surface-0/60"
    >
      <div class="container mx-auto px-5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
        <NuxtLink to="/" class="flex items-center gap-3 shrink-0 group">
          <div
            class="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-400/10 to-indigo-500/10 dark:from-sky-400/20 dark:to-indigo-500/20 border border-slate-200 dark:border-white/10 flex items-center justify-center text-sm font-bold text-sky-600 dark:text-sky-300 group-hover:border-sky-500/30 transition-colors"
          >
            SM
          </div>
          <div class="flex flex-col leading-tight">
            <span class="font-semibold text-sm tracking-tight text-slate-900 dark:text-white">Snehal Maheshwari</span>
            <span class="text-[11px] text-slate-500 font-medium">Product Engineer</span>
          </div>
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-400">
          <NuxtLink
            to="/#about"
            class="px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-colors"
          >
            About
          </NuxtLink>
          <NuxtLink
            to="/#experience"
            class="px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-colors"
          >
            Experience
          </NuxtLink>
          <NuxtLink
            to="/#capabilities"
            class="px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-colors"
          >
            Capabilities
          </NuxtLink>
          <NuxtLink
            to="/projects"
            class="px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-colors"
          >
            Work
          </NuxtLink>
          <NuxtLink
            to="/#stack"
            class="px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-colors"
          >
            Stack
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            class="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
          >
            Get in touch
          </a>
          <button
            type="button"
            class="md:hidden p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
            aria-label="Open menu"
            @click="mobileOpen = !mobileOpen"
          >
            <Menu v-if="!mobileOpen" class="w-5 h-5" />
            <X v-else class="w-5 h-5" />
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
        <div
          v-if="mobileOpen"
          class="md:hidden border-t border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-surface-1 px-5 py-4 flex flex-col gap-1"
        >
          <NuxtLink
            to="/#about"
            class="py-3 text-slate-600 dark:text-slate-300 font-medium border-b border-slate-200 dark:border-white/5"
            @click="mobileOpen = false"
          >
            About
          </NuxtLink>
          <NuxtLink
            to="/#experience"
            class="py-3 text-slate-600 dark:text-slate-300 font-medium border-b border-slate-200 dark:border-white/5"
            @click="mobileOpen = false"
          >
            Experience
          </NuxtLink>
          <NuxtLink
            to="/#capabilities"
            class="py-3 text-slate-600 dark:text-slate-300 font-medium border-b border-slate-200 dark:border-white/5"
            @click="mobileOpen = false"
          >
            Capabilities
          </NuxtLink>
          <NuxtLink
            to="/projects"
            class="py-3 text-slate-600 dark:text-slate-300 font-medium border-b border-slate-200 dark:border-white/5"
            @click="mobileOpen = false"
          >
            Work
          </NuxtLink>
          <NuxtLink
            to="/#stack"
            class="py-3 text-slate-600 dark:text-slate-300 font-medium border-b border-slate-200 dark:border-white/5"
            @click="mobileOpen = false"
          >
            Stack
          </NuxtLink>
          <a
            href="#contact"
            class="mt-3 py-3 text-center text-sm font-semibold rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950"
            @click="mobileOpen = false"
          >
            Get in touch
          </a>
        </div>
      </Transition>
    </header>

    <main class="pt-14 sm:pt-16">
      <slot />
    </main>

    <footer class="border-t border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-surface-1">
      <div class="container mx-auto px-5 sm:px-6 py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-10">
        <div>
          <p class="font-semibold text-slate-900 dark:text-white tracking-tight">Snehal Maheshwari</p>
          <p class="text-sm text-slate-500 mt-1 max-w-sm">
            Building dependable, human-centered software with Nuxt, Vue, Tailwind, and modern AI.
          </p>
        </div>
        <div class="flex flex-wrap gap-6 text-sm text-slate-600 dark:text-slate-400">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" class="hover:text-slate-900 dark:hover:text-white transition-colors"
            >GitHub (add link)</a
          >
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" class="hover:text-slate-900 dark:hover:text-white transition-colors"
            >LinkedIn (add link)</a
          >
          <a href="mailto:your-email@example.com" class="hover:text-slate-900 dark:hover:text-white transition-colors">Email</a>
        </div>
      </div>
      <div class="border-t border-slate-200 dark:border-white/[0.04] py-6 text-center text-xs text-slate-500 dark:text-slate-600">
        © {{ new Date().getFullYear() }} Snehal Maheshwari. All rights reserved.
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next'

const mobileOpen = ref(false)
</script>
