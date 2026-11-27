import { describe, expect, it } from 'vitest'
import { bandMembers } from '../data'
import { instrumentIcon } from './instruments'

describe('instrumentIcon', () => {
  it('has a glyph for every member instrument', () => {
    const keys = new Set(bandMembers.map((member) => member.instrument))
    expect(keys.size).toBeGreaterThan(0)

    for (const key of keys) {
      const svg = instrumentIcon(key, 'h-7 w-7')
      expect(svg).toMatch(/^<svg/)
      expect(svg).toContain('viewBox="0 0 24 24"')
      expect(svg).toContain('</svg>')
    }
  })

  it('injects the class and stays hidden from screen readers', () => {
    const svg = instrumentIcon('mic', 'h-7 w-7')
    expect(svg).toContain('class="h-7 w-7"')
    expect(svg).toContain('aria-hidden="true"')
  })

  it('strokes with currentColor so the glyph inherits the theme color', () => {
    expect(instrumentIcon('drums', 'h-7 w-7')).toContain('currentColor')
  })

  it('renders nothing for an unknown instrument key', () => {
    expect(instrumentIcon('kazoo' as never, 'h-7 w-7')).toBe('')
  })
})
