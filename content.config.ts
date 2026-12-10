import { defineCollection, defineContentConfig } from '@nuxt/content'

// One collection per locale: content/fr/** and content/en/**, served without the locale prefix.
const pages = (locale: 'fr' | 'en') =>
  defineCollection({
    type: 'page',
    source: { include: `${locale}/**`, prefix: '' },
  })

export default defineContentConfig({
  collections: {
    content_fr: pages('fr'),
    content_en: pages('en'),
  },
})
