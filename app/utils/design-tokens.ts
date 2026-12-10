/** Color tokens declared as `--color-<name>: #rrggbb;` in main.css. */
export function parseColorTokens(css: string): Record<string, string> {
  const tokens: Record<string, string> = {}
  for (const [, name, hex] of css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6})\b/gi)) {
    tokens[name!] = hex!.toLowerCase()
  }
  return tokens
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}

/** WCAG 2 contrast ratio between two #rrggbb colors. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi! + 0.05) / (lo! + 0.05)
}

/** Text-on-background pairs the design uses, with the WCAG AA minimum each must meet. */
export const contrastPairs = [
  { fg: 'fg', bg: 'ink', min: 4.5 },
  { fg: 'fg', bg: 'panel', min: 4.5 },
  { fg: 'fg-muted', bg: 'ink', min: 4.5 },
  { fg: 'fg-muted', bg: 'panel', min: 4.5 },
  { fg: 'fg-subtle', bg: 'ink', min: 4.5 },
  { fg: 'fg-subtle', bg: 'panel', min: 4.5 },
  { fg: 'fg-faint', bg: 'ink', min: 3 },
  { fg: 'hazard', bg: 'ink', min: 4.5 },
  { fg: 'hazard', bg: 'panel', min: 4.5 },
  { fg: 'ink', bg: 'hazard', min: 4.5 },
  { fg: 'ink', bg: 'cyan', min: 4.5 },
  { fg: 'cyan', bg: 'ink', min: 4.5 },
  { fg: 'cyan', bg: 'cyan-ink', min: 4.5 },
  { fg: 'red', bg: 'ink', min: 4.5 },
] as const
