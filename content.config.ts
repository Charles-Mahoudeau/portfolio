import { defineCollection, defineContentConfig } from '@nuxt/content'
import { pageSchema, projectSchema } from './content.schemas'

// One collection per locale: content/fr/** and content/en/**, served without the locale prefix.
const pages = (locale: 'fr' | 'en') =>
  defineCollection({
    type: 'page',
    source: { include: `${locale}/**`, prefix: '' },
    schema: pageSchema,
  })

export default defineContentConfig({
  collections: {
    content_fr: pages('fr'),
    content_en: pages('en'),
    projects: defineCollection({ type: 'data', source: 'projects/*.yml', schema: projectSchema }),
  },
})
