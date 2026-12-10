import { z } from '@nuxt/content'

// Collection schemas, kept apart from content.config.ts so unit tests can validate the files
// against them: defineCollection only works inside a Nuxt build.

// Nested objects reject unknown keys, so a misspelled field fails instead of being dropped.
// Top-level objects stay open because Nuxt Content adds its own fields there; the unit test
// makes them strict when it checks the files.
const strict = <T extends z.ZodRawShape>(shape: T) => z.object(shape).strict()

const localized = strict({ fr: z.string(), en: z.string() })

// The home page fields are optional because every other page shares this schema.
export const pageSchema = z.object({
  hero: strict({ title: z.array(z.string()), lead: z.string() }).optional(),
  about: strict({ lead: z.string() }).optional(),
  toolbox: z.array(strict({ label: z.string(), value: z.string() })).optional(),
  runs: z.array(strict({ label: z.string(), projects: z.string() })).optional(),
  journey: z
    .array(strict({ when: z.string(), what: z.string(), current: z.boolean().optional() }))
    .optional(),
})

// One file per project, shared by both locales; translated fields hold both languages.
export const projectSchema = z.object({
  order: z.number(),
  featured: z.boolean().default(false),
  name: z.string(),
  stack: z.string(),
  description: localized,
  // Public pages about the project: its website, its repositories. Labels are names, not translated.
  links: z.array(strict({ label: z.string(), url: z.string().url() })).default([]),
  // Shown in the project's terminal panel: title, then lines (highlight marks the accent line).
  terminal: strict({
    title: z.string(),
    lines: z.array(strict({ text: z.string(), highlight: z.boolean().optional() })),
  }),
})
