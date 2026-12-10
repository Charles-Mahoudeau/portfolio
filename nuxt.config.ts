import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/test-utils/module',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@nuxt/content',
    // The styleguide is a dev tool: drop it (and its localized routes) outside `nuxt dev`.
    (_, nuxt) => {
      if (nuxt.options.dev) return
      nuxt.hook('pages:resolved', (pages) => {
        const keep = pages.filter((page) => !page.file?.endsWith('/pages/styleguide.vue'))
        pages.splice(0, pages.length, ...keep)
      })
    },
  ],

  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      meta: [
        // The site is dark only. Declared in the head, before any stylesheet loads, so browsers
        // with a forced dark mode (Samsung Internet, Chrome's auto dark) leave the colors alone.
        { name: 'color-scheme', content: 'dark' },
        // The browser bar matches the page: --color-ink in main.css.
        { name: 'theme-color', content: '#06070a' },
      ],
    },
  },

  site: {
    url: 'https://mahoudeau.eu',
    name: 'Charles Mahoudeau',
  },

  // Who the site is about: links the pages to my profiles in search results.
  schemaOrg: {
    identity: {
      type: 'Person',
      name: 'Charles Mahoudeau',
      jobTitle: 'Software engineer',
      email: 'charles@mahoudeau.eu',
      sameAs: [
        'https://github.com/Charles-Mahoudeau',
        'https://www.linkedin.com/in/charles-mahoudeau/',
      ],
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Epitech', url: 'https://www.epitech.eu' },
    },
  },

  // Re-enable once an OG image renderer and template exist; the home page uses static images.
  ogImage: {
    enabled: false,
  },

  sitemap: {
    zeroRuntime: true,
  },

  fonts: {
    defaults: { subsets: ['latin', 'latin-ext'] },
    // `global` because Tailwind reads families through CSS variables, which the module cannot detect.
    families: [
      { name: 'Goldman', weights: [700], global: true },
      { name: 'IBM Plex Sans', weights: [400, 500], global: true },
      { name: 'Share Tech Mono', weights: [400], global: true },
    ],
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
    // Also the x-default hreflang; must match DEFAULT_LOCALE in worker/index.ts.
    defaultLocale: 'en',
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
