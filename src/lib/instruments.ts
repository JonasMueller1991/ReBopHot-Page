/**
 * lib/instruments.ts
 * --------------------
 * The instrument glyphs shown above the member texts on the Band
 * page (card and detail modal).
 *
 * All glyphs are hand-drawn monoline SVGs on a shared 24×24 grid,
 * stroked with `currentColor` so they inherit the surrounding text
 * color (the theme gold). Decorative — the role text carries the
 * meaning — hence aria-hidden.
 *
 * Pure string building like lib/images.ts: no DOM, unit-testable.
 */
import type { InstrumentKey } from '@/types'

/** Inner SVG markup of each glyph (no <svg> wrapper). */
const GLYPHS: Record<InstrumentKey, string> = {
  /** Microphone — Gesang */
  mic: `
    <path d="M12 2.6a3.1 3.1 0 0 0-3.1 3.1v5.9a3.1 3.1 0 0 0 6.2 0V5.7A3.1 3.1 0 0 0 12 2.6Z" />
    <path d="M6 11.6v.8a6 6 0 0 0 12 0v-.8" />
    <path d="M12 18.4v3" />
    <path d="M8.8 21.4h6.4" />`,

  /** Acoustic guitar — Gesang + Gitarre */
  guitar: `
    <circle cx="8.4" cy="15.6" r="4.3" />
    <circle cx="12.6" cy="11" r="3" />
    <circle cx="8.4" cy="15.6" r="1.3" />
    <path d="M14.7 8.9 20.6 3" />
    <path d="M19.4 4.2l1.6 1.6" />`,

  /** Saxophone — Tenor/Alt/Bariton Sax. (one glyph; the role text
   *  tells the variants apart) */
  saxophone: `
    <circle cx="6.2" cy="2.9" r="0.9" />
    <path d="M6.6 3.9c1-1.2 2.7-1.2 3.7 0l.3.4c1.3 1.6 2 3.6 2 5.6v4.9c0 2 1.6 3.7 3.7 3.7h1.2" />
    <ellipse cx="18.6" cy="16.9" rx="2.6" ry="1.3" transform="rotate(40 18.6 16.9)" />`,

  /** Piano keyboard — Klavier */
  piano: `
    <rect x="2.5" y="7.5" width="19" height="9.5" rx="1.4" />
    <path d="M7.5 7.5v9.5M12 7.5v9.5M16.5 7.5v9.5" />
    <path d="M9.8 7.5v4.6M14.3 7.5v4.6" stroke-width="1.8" stroke-linecap="butt" />`,

  /** Trombone — Posaune: tube, bell cone and slide loop */
  trombone: `
    <circle cx="2.9" cy="12" r="0.9" />
    <path d="M3.8 12h10.2" />
    <path d="M14 12l6.6-3.2M14 12l6.6 3.2" />
    <path d="M20.6 8.8v6.4" />
    <path d="M14 12v3.4H4.6a1.7 1.7 0 0 1-1.7-1.7v-.5" />`,

  /** Double bass — Bass: body with f-holes, long neck, scroll */
  'double-bass': `
    <ellipse cx="9.2" cy="16.8" rx="5.2" ry="4.4" />
    <path d="M12.8 13 19.5 5.2" />
    <circle cx="20.4" cy="4.1" r="1.3" />
    <path d="M7.2 15.4c-.6.7-.6 1.7 0 2.4M10.2 15.4c-.6.7-.6 1.7 0 2.4" />`,

  /** Drum with crossed sticks — Drums */
  drums: `
    <ellipse cx="12" cy="9.5" rx="8" ry="2.7" />
    <path d="M4 9.5v7c0 1.5 3.6 2.7 8 2.7s8-1.2 8-2.7v-7" />
    <path d="M9.4 2.6l5.2 4.2M14.6 2.6 9.4 6.8" />`,
}

/**
 * A complete decorative <svg> of the instrument glyph, ready to be
 * interpolated into card/modal markup. Unknown keys render nothing.
 */
export function instrumentIcon(key: InstrumentKey, className: string): string {
  const glyph = GLYPHS[key]
  if (!glyph) return ''

  return `<svg
      class="${className}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >${glyph}</svg>`
}
