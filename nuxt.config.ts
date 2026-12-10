import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/test-utils/module',
    '@nuxtjs/color-mode',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@nuxt/content',
  ],

  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://mahoudeau.eu',
    name: 'Charles Mahoudeau',
  },

  // Re-enable once an OG image renderer and template exist.
  ogImage: {
    enabled: false,
  },

  sitemap: {
    zeroRuntime: true,
  },

  colorMode: {
    classSuffix: '',
  },

  compatibilityDate: '2026-12-10',

  future: {
    compatibilityVersion: 5,
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/fr', '/en'],
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  typescript: {
    typeCheck: false,
  },

  eslint: {
    config: {
      stylistic: false,
    },
  },

  i18n: {
    baseUrl: 'https://mahoudeau.eu',
    strategy: 'prefix',
    defaultLocale: 'fr',
    locales: [
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
    ],
    // `/` is redirected server-side by worker/index.ts
    detectBrowserLanguage: false,
  },

  image: {
    format: ['avif', 'webp'],
    screens: { sm: 640, md: 768, lg: 1024, xl: 1280 },
    densities: [1, 2],
  },
})
