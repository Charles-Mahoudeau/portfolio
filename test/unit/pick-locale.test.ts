import { describe, expect, it } from 'vitest'
import { pickLocale } from '../../worker'

describe('pickLocale', () => {
  it.each([
    [null, 'fr'],
    ['', 'fr'],
    ['en-US,en;q=0.9', 'en'],
    ['de-DE,en;q=0.5,fr;q=0.8', 'fr'],
    ['de-DE', 'fr'],
    ['en;q=0', 'fr'],
  ])('%s → %s', (header, expected) => {
    expect(pickLocale(header)).toBe(expected)
  })
})
