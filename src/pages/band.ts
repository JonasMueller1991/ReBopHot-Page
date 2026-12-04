/**
 * pages/band.ts — the "Band" page.
 *
 * Thin DOM wiring: the logic lives in src/lib/ (unit-tested there).
 * Clicking a member card opens the member's detail modal (see the
 * markup in band/index.html).
 */
import { initChrome, qs } from '@/components'
import { bandDescription, bandIntro, bandMembers } from '@/data'
import { escapeHtml } from '@/lib/escape'
import { instrumentIcon } from '@/lib/instruments'
import { responsivePictureHtml, webpSrcset } from '@/lib/images'
import { withBase } from '@/lib/url'
import type { BandMember } from '@/types'

initChrome('band')

/** The initials of a member, e.g. "Ilse" -> "IL" — used by the
 *  placeholder "photo" of members without a portrait. */
function initialsOf(member: BandMember): string {
  return member.name.slice(0, 2).toUpperCase()
}

/** Turn one BandMember object into the HTML of a member card. */
function memberCard(member: BandMember, index: number): string {
  const photoHtml = member.photo
    ? responsivePictureHtml({
        src: member.photo.src,
        alt: member.photo.alt,
        width: member.photo.width,
        height: member.photo.height,
        // Full-bleed: the photo spans the card's whole left side
        // (w-28, full height via self-stretch), flush with the card
        // edge — overflow-hidden on the card clips the rounded
        // corners. The 400px variant covers ~3.5× retina screens.
        // grayscale gives the portraits a uniform black-and-white
        // look that matches the vintage aesthetic.
        sizes: '112px',
        className:
          'w-28 shrink-0 self-stretch border-r-2 border-wine object-cover grayscale',
        objectPosition: member.photo.position,
      })
    : `<div
          class="grid w-28 shrink-0 self-stretch place-items-center border-r-2 border-wine bg-gradient-to-br from-gold-pop to-rust font-marquee text-3xl text-ink"
          aria-hidden="true"
        >
          ${initialsOf(member)}
        </div>`

  return `
    <article
      class="relative flex w-full cursor-pointer overflow-hidden rounded-lg border border-gold/40 bg-stage-soft text-left shadow-[6px_6px_0_rgba(143,48,41,0.55)] transition-colors hover:border-gold sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
    >
      ${photoHtml}
      <div class="min-w-0 self-center p-5 text-center">
        <!-- The instrument glyph doubles as the card's visual anchor —
             about half the width of the text column. block lets mx-auto
             center it (auto margins are inert on inline elements) and
             lifts it off the text baseline. -->
        <div class="text-gold" aria-hidden="true">
          ${instrumentIcon(member.instrument, 'mx-auto block h-28 w-28')}
        </div>
        <h3 class="mt-3 font-display text-lg text-cream">
          <!-- The name button's ::after stretches over the whole card
               (after:absolute after:inset-0, the article is the
               positioning context) — clicking anywhere on the card hits
               the button. A real <button> (like the Galerie cards) gets
               native Enter/Space support, unlike role="button" on the
               article, which would also hide the email link from
               screen readers ("children presentational"). -->
          <button
            type="button"
            class="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            data-member-index="${index}"
            aria-haspopup="dialog"
          >
            ${escapeHtml(member.name)}
          </button>
        </h3>
        <!-- The instrument/voice as its own line — a small gold
             subtitle under the name, mirroring the modal. -->
        <p class="mt-1 text-sm tracking-[0.15em] text-gold uppercase">
          ${escapeHtml(member.role)}
        </p>
        <p class="mt-1 text-sm">
          <!-- relative z-10 keeps the link clickable above the button's
               stretched ::after overlay -->
          <a
            class="relative z-10 text-gold transition-colors hover:text-cream"
            href="mailto:${escapeHtml(member.email)}"
          >
            ${escapeHtml(member.email)}
          </a>
        </p>
      </div>
    </article>
  `
}

function renderIntro(): void {
  qs<HTMLElement>('#band-intro').textContent = bandIntro
}

function renderDescription(): void {
  // whitespace-pre-line on the <p> renders the \n\n in data.ts as paragraphs
  qs<HTMLElement>('#band-description').textContent = bandDescription
}

function renderMembers(): void {
  // `map` turns every BandMember into a card; `join` glues them together.
  qs<HTMLElement>('#member-grid').innerHTML = bandMembers
    .map((member, index) => memberCard(member, index))
    .join('')
}

// ---------------------------------------------------------------------------
// Detail modal for one band member
// ---------------------------------------------------------------------------

/**
 * The text shown under the name. Falls back to the same personalized
 * placeholder as in data.ts if a member has no description (yet).
 */
function memberDescription(member: BandMember): string {
  return (
    member.description ??
    `Eine kurze Vorstellung von ${member.name} folgt in Kürze.`
  )
}

function openMemberModal(member: BandMember): void {
  const modal = qs<HTMLElement>('#member-modal')
  const source = qs<HTMLSourceElement>('.member-modal-source', modal)
  const image = qs<HTMLImageElement>('.member-modal-picture', modal)
  const initialsBox = qs<HTMLElement>('.member-modal-initials', modal)
  const role = qs<HTMLElement>('.member-modal-role', modal)
  const name = qs<HTMLElement>('.member-modal-name', modal)
  const description = qs<HTMLElement>('.member-modal-description', modal)
  const email = qs<HTMLElement>('.member-modal-email', modal)
  const instrument = qs<HTMLElement>('.member-modal-instrument', modal)

  const picture = image.closest<HTMLPictureElement>('picture')
  if (member.photo) {
    // Real portrait: show the picture, hide the initials placeholder.
    if (picture) picture.hidden = false
    initialsBox.hidden = true
    source.srcset = webpSrcset(member.photo.src, member.photo.width)
    image.src = withBase(member.photo.src)
    image.alt = member.photo.alt
    image.width = member.photo.width
    image.height = member.photo.height
    // Same crop anchoring as on the grid card (relevant whenever the
    // panel height is constrained — inert at natural aspect ratio).
    image.style.objectPosition = member.photo.position ?? ''
  } else {
    // No portrait: show the big initials avatar instead of the picture.
    if (picture) picture.hidden = true
    initialsBox.hidden = false
    initialsBox.textContent = initialsOf(member)
    source.srcset = ''
  }

  // The instrument glyph — a size up from the card version, about
  // half the width of the modal's text column. block makes the
  // mx-auto effective: auto margins are inert on inline elements.
  instrument.innerHTML = instrumentIcon(
    member.instrument,
    'mx-auto block h-44 w-44',
  )

  role.textContent = member.role
  name.textContent = member.name
  description.textContent = memberDescription(member)
  email.innerHTML = `<a class="text-gold transition-colors hover:text-cream" href="mailto:${escapeHtml(member.email)}">${escapeHtml(member.email)}</a>`

  modal.hidden = false
}

function closeMemberModal(): void {
  qs<HTMLElement>('#member-modal').hidden = true
}

function setupMemberModal(): void {
  const grid = qs<HTMLElement>('#member-grid')
  const modal = qs<HTMLElement>('#member-modal')
  const closeButton = qs<HTMLButtonElement>('.member-modal-close', modal)

  // Event delegation: one listener on the grid handles every card.
  // The email link sits above the button's stretched ::after overlay
  // (relative z-10), so its clicks never reach the button — the mailto
  // opens, the modal does not. Keyboard users activate the button with
  // Enter/Space natively, so no extra keydown handling is needed.
  grid.addEventListener('click', (event) => {
    const target = event.target as HTMLElement
    const button = target.closest<HTMLButtonElement>('[data-member-index]')

    if (button) {
      const member = bandMembers[Number(button.dataset.memberIndex)]
      if (member) {
        openMemberModal(member)
      }
    }
  })

  closeButton.addEventListener('click', closeMemberModal)

  // Click on the dark background also closes the modal.
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeMemberModal()
    }
  })

  // Escape key closes the modal — the same pattern as the lightboxes.
  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      closeMemberModal()
    }
  })
}

renderIntro()
renderDescription()
renderMembers()
setupMemberModal()
