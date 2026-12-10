// Scopes: add one here (with a short comment) in the commit that first uses it.
export const scopes = [
  'app', // layout, app.vue, global styles
  'content', // Nuxt Content pages and collections
  'i18n', // locales and translations
  'seo', // meta, sitemap, robots, OG
  'worker', // Cloudflare Worker and wrangler config
  'ci', // GitHub Actions
  'deps', // dependency updates
  'tooling', // lint, format, test, hooks config
  'claude', // CLAUDE.md and .claude/
]

export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [2, 'always', scopes],
    'header-max-length': [2, 'always', 72],
  },
}
