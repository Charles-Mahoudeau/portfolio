import { describe, expect, it } from 'vitest'
import { pickLocale } from '../../worker'

describe('pickLocale', () => {
  it.each([
    [null, 'en'],
    ['', 'en'],
    ['en-US,en;q=0.9', 'en'],
    ['fr-FR,fr;q=0.9', 'fr'],
    ['de-DE,en;q=0.5,fr;q=0.8', 'fr'],
    ['de-DE', 'en'],
    ['fr;q=0', 'en'],
  ])('%s → %s', (header, expected) => {
    expect(pickLocale(header)).toBe(expected)
  })
})
