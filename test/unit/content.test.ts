import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parse } from 'yaml'
import { z } from '@nuxt/content'
import { pageSchema, projectSchema } from '../../content.schemas'

// Nuxt Content drops front matter it cannot parse without failing the build, and the page then
// renders with empty fields. These checks fail instead.

const root = join(import.meta.dirname, '../../content')
const locales = ['fr', 'en'] as const

const files = (dir: string, ext: string): string[] =>
  readdirSync(join(root, dir), { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith(ext))
    .sort()

function frontMatter(path: string): unknown {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(readFileSync(path, 'utf8'))
  if (!match) throw new Error(`${relative(root, path)}: no front matter`)
  return parse(match[1]!)
}

// Every page needs SEO fields in both locales (see CLAUDE.md). Unknown keys fail: add a new
// front matter field to content.schemas.ts first.
const page = pageSchema
  .extend({ title: z.string().min(1), description: z.string().min(1) })
  .strict()
const project = projectSchema.strict()

describe('content pages', () => {
  it('exist in both locales with the same paths', () => {
    expect(files('en', '.md')).toEqual(files('fr', '.md'))
  })

  for (const locale of locales) {
    for (const file of files(locale, '.md')) {
      it(`${locale}/${file} has valid front matter`, () => {
        const result = page.safeParse(frontMatter(join(root, locale, file)))
        expect(result.error?.issues ?? []).toEqual([])
      })
    }
  }
})

describe('projects', () => {
  for (const file of files('projects', '.yml')) {
    it(`projects/${file} is valid`, () => {
      const result = project.safeParse(parse(readFileSync(join(root, 'projects', file), 'utf8')))
      expect(result.error?.issues ?? []).toEqual([])
    })
  }
})
