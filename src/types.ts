/**
 * types.ts
 * -----------
 * All shared TypeScript types (interfaces) of the website live here.
 * Think of an interface as a "contract" describing the shape of an object.
 */

/** The pages of the site. Used to mark the active navigation link. */
export type PageName =
  'home' | 'band' | 'termine' | 'kontakt' | 'videos' | 'galerie' | 'impressum'

/**
 * The instrument glyphs available in src/lib/instruments.ts — every
 * member's `instrument` must be one of these keys.
 */
export type InstrumentKey =
  | 'mic'
  | 'guitar'
  | 'saxophone'
  | 'piano'
  | 'trombone'
  | 'double-bass'
  | 'drums'

/** One band member, as shown on the "Band" page. */
export interface BandMember {
  name: string
  /** Instrument or voice, e.g. "Gesang" or "Tenor Sax." */
  role: string
  /** The member's contact address, e.g. "Ilse@ReBopHot.de" */
  email: string
  /** Which instrument glyph to show on the card and modal */
  instrument: InstrumentKey
  /** Portrait photo of the member (optional), from public/images/mitglieder/ */
  photo?: MemberPhoto
  /** Short description of the member, shown in the detail modal */
  description?: string
}

/** Portrait of a band member, served from public/images/mitglieder/. */
export interface MemberPhoto {
  /** Path as served by Vite, e.g. "/images/mitglieder/ilse.jpeg" */
  src: string
  /** Accessible description of the portrait */
  alt: string
  /** Intrinsic pixel size — rendered as width/height attributes to avoid layout shift */
  width: number
  height: number
  /**
   * CSS `object-position`: which part of the picture the circular crop shows.
   * Format "X% Y%" — Y=0% top edge, Y=50% center, Y=100% bottom edge.
   * Optional, defaults to "center" (50% 50%).
   */
  position?: string
}

/** A gig / event, as shown on the "Termine" page. */
export interface BandEvent {
  /** ISO date string, e.g. "2026-10-28" (easily converted to a Date) */
  date: string
  title: string
  location: string
  address?: string
  time?: string
  admission?: string
  note?: string
  /** true if the event was called off (German: "abgesagt") */
  cancelled?: boolean
  /** true if the date is not confirmed yet (German: "noch unbestätigt") */
  tentative?: boolean
  /** Picture of the event, opened in the lightbox when the card is clicked */
  photo?: EventPhoto
}

/** A picture belonging to one event ("Termin"), from public/images/termine/. */
export interface EventPhoto {
  /** Path as served by Vite, e.g. "/images/termine/klenert-2026.png" */
  src: string
  /** Accessible description of the picture (also used as lightbox caption) */
  alt: string
  /** Intrinsic pixel size — rendered as width/height attributes to avoid layout shift */
  width: number
  height: number
}

/** Contact details shown in the footer and on the "Kontakt" page. */
export interface ContactInfo {
  city: string
  country: string
  phone: string
  email: string
  facebookUrl: string
}

/** A gallery picture, served from the project's public/images/ folder. */
export interface GalleryPicture {
  title: string
  /** Path as served by Vite, e.g. "/images/band-2022.jpg" (from public/images/) */
  src: string
  /** Accessible description of the photo (also used as lightbox caption) */
  alt: string
  /** Intrinsic pixel size — rendered as width/height attributes to avoid layout shift */
  width: number
  height: number
}

/** One gallery section: a single event/shooting with its pictures. */
export interface GallerySection {
  /** Short event heading, e.g. "Badenweiler 2024" */
  title: string
  pictures: GalleryPicture[]
}

/** A video of the band on YouTube, shown in the "Musik & Video" jukebox. */
export interface BandVideo {
  /** YouTube video id (the `v=` parameter / embed path segment) */
  id: string
  /** Display title, shown above the screen while the video is cued up */
  title: string
  /**
   * Short label for the selector button, e.g. "2025" for the yearly
   * greetings. Falls back to the title when missing.
   */
  year?: string
}

/** One section of the video jukebox: live clips or the yearly greetings. */
export interface VideoSection {
  /** Short heading above the button group, e.g. "Musik & Live" */
  title: string
  videos: BandVideo[]
}
