import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  future: {
    compatibilityVersion: 4,
  },
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    // cast: Nuxt's bundled vite/rollup type graph differs from the one
    // @tailwindcss/vite resolves, so structural typing fails; identical at runtime
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    plugins: [tailwindcss() as any],
  },
  app: {
    head: {
      // dark-only cinematic theme — the .dark class activates the dark token set
      htmlAttrs: { class: 'dark', lang: 'en' },
      title: 'Snehal Maheshwari — Product Engineer · AI-native web experiences',
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap',
        },
        // first sequence frame paints the moment the preloader finishes
        { rel: 'preload', as: 'image', href: '/sequence/frame_0001.webp' },
      ],
    },
  },
})
