<script setup lang="ts">
import { researchNotes } from '~/assets/data/research'
import { ArrowLeft, Clock, Calendar, CheckCircle2, User } from 'lucide-vue-next'

const route = useRoute()
const note = computed(() => researchNotes.find(n => n.slug === route.params.slug))

useSeoMeta({
  title: note.value ? `${note.value.title} — Research Note` : 'Research Note Not Found',
  description: note.value?.summary
})
</script>

<template>
  <div class="min-h-screen bg-surface-0 text-slate-100 pb-24 pt-28">
    <div v-if="note" class="container mx-auto px-4 sm:px-6 max-w-4xl">
      <!-- Back Nav -->
      <NuxtLink
        to="/research"
        class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition-colors mb-8"
      >
        <ArrowLeft class="w-4 h-4" />
        Back to all research notes
      </NuxtLink>

      <!-- Header -->
      <header class="space-y-4 border-b border-white/[0.08] pb-8">
        <div class="flex items-center gap-3">
          <span class="rounded-md border border-sky-500/20 bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold text-sky-300">
            {{ note.category }}
          </span>
          <span class="flex items-center gap-1 text-xs text-slate-400">
            <Clock class="w-3.5 h-3.5" />
            {{ note.readTime }}
          </span>
          <span class="flex items-center gap-1 text-xs text-slate-400">
            <Calendar class="w-3.5 h-3.5" />
            {{ note.date }}
          </span>
        </div>

        <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          {{ note.title }}
        </h1>
        <p class="text-lg sm:text-xl text-sky-300 font-medium">
          {{ note.subtitle }}
        </p>

        <!-- Author Card -->
        <div class="flex items-center gap-3 pt-2 text-xs text-slate-400 border-t border-white/[0.06]">
          <div class="flex h-8 w-8 items-center justify-center rounded-full border border-sky-500/30 bg-sky-500/20 text-sky-300 font-bold">
            SM
          </div>
          <div>
            <p class="font-semibold text-slate-200">Snehal Maheshwari</p>
            <p class="text-[11px] text-slate-400">Lead Software Engineer · AI Product Engineering · Bengaluru, India</p>
          </div>
        </div>
      </header>

      <!-- Takeaways Box -->
      <div class="my-8 rounded-2xl border border-sky-500/20 bg-sky-500/5 p-6 backdrop-blur-xl space-y-3">
        <h3 class="text-sm font-bold text-sky-300 uppercase tracking-wider flex items-center gap-2">
          <CheckCircle2 class="w-4 h-4" />
          Key Research Takeaways
        </h3>
        <ul class="space-y-2">
          <li v-for="k in note.keyTakeaways" :key="k" class="flex items-start gap-2.5 text-slate-300 text-xs sm:text-sm">
            <span class="h-1.5 w-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
            <span>{{ k }}</span>
          </li>
        </ul>
      </div>

      <!-- Markdown Content Body -->
      <article class="prose prose-invert prose-slate max-w-none prose-headings:text-white prose-a:text-sky-400 prose-pre:bg-surface-1 prose-pre:border prose-pre:border-white/10">
        <div class="whitespace-pre-line text-slate-300 leading-relaxed text-sm sm:text-base space-y-4">
          {{ note.markdownContent }}
        </div>
      </article>
    </div>

    <div v-else class="container mx-auto px-4 sm:px-6 max-w-4xl pt-32 text-center">
      <h1 class="text-3xl font-bold text-white mb-4">Research note not found</h1>
      <NuxtLink to="/research" class="text-sky-400 hover:underline">Return to research index</NuxtLink>
    </div>
  </div>
</template>
