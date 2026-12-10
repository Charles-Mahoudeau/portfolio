// Serves the static site and redirects `/` to the visitor's preferred locale.
// Only `/` reaches this code (see `run_worker_first` in wrangler.jsonc).

const LOCALES = ['fr', 'en'] as const
// Must match `defaultLocale` in nuxt.config.ts, which sets the x-default hreflang.
const DEFAULT_LOCALE = 'en'

export function pickLocale(acceptLanguage: string | null): string {
  const ranked = (acceptLanguage ?? '')
    .split(',')
    .map((part) => {
      const [tag = '', ...params] = part.trim().split(';')
      const q = params.find((p) => p.trim().startsWith('q='))
      return { lang: tag.toLowerCase().split('-')[0], q: q ? Number(q.trim().slice(2)) : 1 }
    })
    .filter(({ q }) => q > 0)
    .sort((a, b) => b.q - a.q)
  return (
    ranked.find(({ lang }) => (LOCALES as readonly string[]).includes(lang!))?.lang ??
    DEFAULT_LOCALE
  )
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/') {
      url.pathname = `/${pickLocale(request.headers.get('Accept-Language'))}`
      return new Response(null, {
        status: 302,
        headers: { Location: url.toString(), Vary: 'Accept-Language' },
      })
    }
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
