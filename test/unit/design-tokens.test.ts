import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { contrastPairs, contrastRatio, parseColorTokens } from '../../app/utils/design-tokens'

const css = readFileSync(new URL('../../app/assets/css/main.css', import.meta.url), 'utf8')
const tokens = parseColorTokens(css)

describe('design tokens', () => {
  it('computes WCAG contrast', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21)
    expect(contrastRatio('#777777', '#777777')).toBe(1)
  })

  it.each(contrastPairs)('$fg on $bg meets $min:1', ({ fg, bg, min }) => {
    expect(tokens[fg], `--color-${fg}`).toBeDefined()
    expect(tokens[bg], `--color-${bg}`).toBeDefined()
    expect(contrastRatio(tokens[fg]!, tokens[bg]!)).toBeGreaterThanOrEqual(min)
  })
})
