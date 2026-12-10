# Portfolio — mahoudeau.eu

Personal portfolio of Charles Mahoudeau. Static site built with Nuxt, served by a Cloudflare Worker.

## Stack

- Nuxt 4 with `future.compatibilityVersion: 5`: write code the Nuxt 5 way and do not add flags that opt back into Nuxt 4 behavior.
- pnpm 12 (`packageManager`), Node 26 (`.nvmrc`).
- TypeScript 6. Do not move to TypeScript 7 yet: `vue-tsc` and `typescript-eslint` do not support it (Renovate is capped too).
- Tailwind CSS v4: CSS-first config in `app/assets/css/main.css`, no `tailwind.config`. The site is dark only: there is no light theme and no color-mode module.
- Modules: `@nuxt/content` v3, `@nuxtjs/i18n`, `@nuxt/image`, `@nuxt/icon`, `@nuxt/fonts`, `@nuxtjs/seo` (sitemap, robots, schema.org; the OG image module is disabled until a renderer and template exist; the home page uses static previews in `public/og/`).
- Lint with `@nuxt/eslint` (flat config, stylistic rules off) and format with Prettier (+ Tailwind class sorting).
- Tests: Vitest with two projects. `test/unit` runs in Node; `test/nuxt` runs in the Nuxt environment (`mountSuspended`).

## Commands

```bash
pnpm dev             # dev server
pnpm lint            # eslint (lint:fix to fix)
pnpm format          # prettier --write (format:check in CI)
pnpm typecheck       # nuxt typecheck + worker tsc
pnpm test            # vitest run (test:watch)
pnpm generate        # static build into .output/public
pnpm preview         # generate, then serve through the Worker with wrangler dev
pnpm cf-typegen      # regenerate worker/worker-configuration.d.ts after editing wrangler.jsonc
pnpm run deploy      # wrangler deploy (CI does this; `pnpm deploy` is a pnpm builtin)
```

Before declaring work done, run `pnpm lint && pnpm typecheck && pnpm test`, and also `pnpm generate` when routes, content or config changed.

## Structure

- `app/`: Nuxt source (`pages/`, `components/`, `composables/`, `assets/css/main.css`).
- `content/{fr,en}/`: Markdown pages. One collection per locale (`content_fr`, `content_en`) in `content.config.ts`. Query the collection that matches the current locale, `content_${locale}`.
- `i18n/locales/{fr,en}.json`: UI strings.
- `worker/index.ts`: the Cloudflare Worker. It only handles `/` (redirecting to `/fr` or `/en` from `Accept-Language`, with `en` as the fallback, matching i18n's `defaultLocale`); every other request is a static asset. Config is in `wrangler.jsonc`.
- `public/`: files served as-is.

## Conventions

- **i18n**: the strategy is `prefix`, so every page lives under `/fr` or `/en`. Every UI string goes through `$t`/`useI18n` and is added to both locale files in the same change. Every content page exists in both `content/fr` and `content/en` with the same path. Link with `localePath`/`<NuxtLinkLocale>`, never with hard-coded paths.
- **Static only**: the site is built with `nuxt generate`. Add no server routes or runtime APIs; anything dynamic runs on the client or uses an external service. Pages must be reachable by crawling links (or listed in `nitro.prerender.routes`).
- **Components**: PascalCase single-file components with `<script setup lang="ts">`. Use Tailwind utilities instead of scoped CSS unless that is impractical.
- **Images**: use `<NuxtImg>`/`<NuxtPicture>` with explicit `sizes`. Image variants are deliberately limited (avif/webp, screens sm–xl); do not add screens without a reason.
- **Icons**: `<Icon name="collection:name" />` (Iconify).

## Design system

The visual direction is an industrial heads-up display: near-black ground, large wide uppercase display type, hazard yellow as a rare signal, cyan only for mono/terminal text, red only for tiny accents. Mostly black and type; effects stay subtle.

- **Tokens** live in the `@theme` block of `app/assets/css/main.css`. Tailwind's default palette, font sizes, radii and shadows are reset, so only our tokens exist (`bg-ink`, `text-fg-muted`, `text-display`, `max-w-page`…). Never use raw hex values or arbitrary values (`text-[#…]`, `w-[37px]`); add a token instead.
- **Fonts**: Goldman (`font-display`, bold, headings), IBM Plex Sans (`font-sans`, body), Share Tech Mono (`font-mono`, labels and metadata). Declared in `fonts.families` in `nuxt.config.ts`; add weights there.
- **Utilities**: `chamfer-sm|md|lg` (cut corners; no rounded corners anywhere), `slant`, `scanlines`, `scanlines-cyan`, `hazard-stripes`, `animate-glitch`, `animate-blink`. Always write animations as `motion-safe:animate-*`; glitch only on bright text. Tailwind only sees literal class names: never build them with string templates.
- **Contrast**: new color pairings go in `contrastPairs` (`app/utils/design-tokens.ts`); `test/unit/design-tokens.test.ts` fails if one drops below AA.
- **Components** in `app/components/ui/` (`<UiButton>`, `<UiSectionHeading>`, `<UiTerminalPanel>`): reuse them before writing new markup, and put new shared patterns there.
- **Styleguide**: `/en/styleguide` in `pnpm dev` shows every token and component. It is dev-only (removed from builds by the inline module in `nuxt.config.ts`) and English-only. Add each new token or `ui/` component to it.
- **Behavior**: if an interactive pattern needs real ARIA behavior (tabs, menus), use Reka UI wrapped in a `ui/` component; prefer native `<details>`, `<dialog>` and `popover` when they suffice.

## Design and content

- Accessibility: semantic HTML, one `h1` per page, visible focus states, a WCAG AA contrast ratio (only use color pairs listed in `contrastPairs`), and `alt` text on every meaningful image (translated).
- Performance: keep client JS minimal. Prefer CSS over JS for effects, do not add heavy dependencies for small gains, and serve all fonts through `@nuxt/fonts` (self-hosted).
- SEO: every page sets a `title` and `description` (from content frontmatter or `useSeoMeta`), in both locales. The canonical host is `https://mahoudeau.eu`.
- Tone: professional, concise, first person. French and English versions say the same thing, but each reads naturally rather than as a literal translation.
- Spelling: American English everywhere in English text (site copy, code comments, docs, commit messages): "color", "behavior", "license". This keeps prose consistent with CSS, Tailwind and package names.

## Workflow

- Solo project: commit and push directly on `main`, with no feature branches and no PRs. Use the `commit` skill for every commit.
- Conventional Commits are enforced by commitlint (`commitlint.config.js`, which holds the scope list) and by the lefthook hooks: Prettier and ESLint on pre-commit, commitlint on commit-msg, typecheck on pre-push.
- Every push to `main` runs CI (`.github/workflows/ci.yml`: format, lint, typecheck, test, generate) and then deploys to Cloudflare. Deploying needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets.
- Renovate merges minor and patch updates straight into `main` once CI passes; major updates open a PR.
- Packages with install scripts must be allowed under `allowBuilds` in `pnpm-workspace.yaml`.
