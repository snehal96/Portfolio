<template>
  <section id="contact" class="py-28 md:py-36 px-5 sm:px-6 relative overflow-hidden border-t border-slate-200 dark:border-white/[0.06]">
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(100%,640px)] h-[480px] rounded-full bg-gradient-to-b from-sky-500/10 via-indigo-600/5 to-transparent blur-3xl pointer-events-none"
    />

    <div class="container mx-auto max-w-3xl text-center relative z-10">
      <p class="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400/90 mb-4">Contact</p>
      <h2 class="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 dark:text-white tracking-tight mb-6 leading-[1.1]">
        Let’s build something
        <span class="bg-gradient-to-r from-sky-500 to-indigo-600 dark:from-sky-300 dark:to-indigo-400 bg-clip-text text-transparent">worth shipping.</span>
      </h2>
      <p class="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-xl mx-auto leading-relaxed">
        Tell me about your product, timeline, and constraints. I typically partner on Nuxt/Vue builds, AI feature design,
        and full-stack delivery—remote-first.
      </p>

      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none">
        <a
          href="https://wa.me/your-number"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#25D366] text-white dark:text-slate-950 text-sm font-bold hover:brightness-110 transition-all"
        >
          <MessageCircle class="w-5 h-5" />
          WhatsApp (update number)
        </a>
        <a
          href="mailto:your-email@example.com"
          class="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-sm font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
        >
          <Mail class="w-5 h-5" />
          Email (update address)
        </a>
      </div>
      <p class="mt-10 text-xs text-slate-500 dark:text-slate-600">
        Response time: placeholder—e.g. within 1–2 business days.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { MessageCircle, Mail } from 'lucide-vue-next'
</script>
