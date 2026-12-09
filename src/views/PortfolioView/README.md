# PortfolioView

Proof-of-work and case-study page.

## Purpose

Show real projects, production code, and shipped outcomes. This is a
high-priority business page; keep the presentation clean, credible, and
professional.

## Route

`/portfolio`

## Composition

- Scrollable website mode.
- Header with wallpaper-aware heading ink.
- Project index, CTA window, and section feed with project cards.
- Project cards include summaries, stack tags, technical details, testimonials
  or illustration credits, and optional visit links.
- Uses `Window`, `Content`, `Details`, `Fieldset`, `Icon`, `Button`,
  `useWallpaperHeadingColor`, and `useScrollToTop`.

## Source

- [PortfolioView.tsx](./PortfolioView.tsx)
- [PortfolioView.css](./PortfolioView.css)
- [Screenshots](../../../docs/screenshots/README.md)

## Notes

- Project and section data lives in the `SECTIONS` constant in the view.
- Section ids (`staff-augmentation`, `desarrollo-web`) are linked from
  `ServicesView` and the main menu flow.
- Dulce Camacho is credited as the site's illustrator, not as a testimonial
  source.
- Prefer real outcomes and verifiable details over decorative copy.
