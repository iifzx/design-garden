---
id: risograph
kind: style
applies: [poster-banner, ui-web, social-carousel, illustration-art]
status: experimental
source: "distilled: risograph print practice — spot inks, halftone screens, deliberate misregistration"
updated: 2026-12-04
---
# Risograph

**Identity:** Spot-ink printing on uncoated stock — two or three flat inks, visible halftone dots, and a registration error kept on purpose.
**Temperature:** bold
**Best for:** cultural posters, zines, indie launches, music and arts identities, social campaigns that want a printed artifact instead of a screen.
**Avoid when:** the work needs photographic realism, exact brand-color matching, or a calm clinical tone.

## Palette
- Paper `#F3EDDF` — uncoated stock; the ground and the light; ~55%
- Ink `#1E2A44` — soy navy for type and structure; ~25%
- Fluoro pink `#FF4D6D` — first spot plate; ~12%; decorative marks and shapes only, never text
- Riso blue `#2F6BDB` — second spot plate; ~8%
- Overprint plum `#7A2A4A` — derived where pink and blue multiply, never a third ink
- Rule: maximum three inks plus paper; every color must be printable as one flat plate

## Type
- Display: **Anton** (OFL) — condensed grotesk, one weight, poster scale 96–150px, leading 0.9
- Body and labels: **Work Sans** (OFL) 400/600
- Scale 1.333: 13 / 17 / 23 / 31 / 41 / 55 / 73; body 18px, labels 13px caps with +0.12em tracking
- Two families only; no script, no third weight, no gradient type
- Keep halftone fields out from under text smaller than 24px — dots eat counters

## Layout grammar
- Poster logic on screen: one dominant block and paper margins ≥8% per side
- Two ink layers offset 2–4px in one direction; the offset is consistent, never random
- Halftone screens at 5–7px dot pitch; density changes by dot size, not opacity
- Overprint only where two inks genuinely overlap; multiply blend, never a transparency fade
- Registration or crop marks on at most two corners
- One block may rotate ≤3°; a second rotation turns the page into a scrapbook

## Signature moves
- The misregistered duplicate: headline or shape repeated 3–4px off in the second ink
- Halftone dot field that fades by shrinking dots toward paper
- An overprint circle where pink × blue resolves to plum
- Paper-colored knockouts punched inside solid ink blocks
- A real colophon line — “two inks / uncoated stock” — treated as metadata, not decoration

## Motion & interaction
- 180–240ms; ink plates settle into register on load (translate 3px → 0), one orchestrated moment
- Hover: misregistration grows 1px; never add glow or blur
- The style is print — static is the default, motion is a plate shift
- Respect `prefers-reduced-motion`; disable the plate shift entirely

## Do / Don't
- Do make every texture a printable mark: dots, offset plates, paper show-through
- Do state the ink count and keep it ≤3
- Do keep body text on paper or a knockout, never on a halftone field
- Don't use smooth digital gradients, glossy bevels, or blurred shadows
- Don't apply grunge brushes that no press could produce
- Don't let the misregistration exceed 4px — beyond that it reads as a rendering bug
- AI failure mode: “risograph” reduced to a pink-and-blue duotone with no halftone and no misregistration; the print logic, not the palette, is the style

## Prompt handles
- risograph print
- two spot inks
- fluorescent pink and blue
- visible halftone dots
- deliberate misregistration
- uncoated paper stock
- zine poster
- overprint multiply
