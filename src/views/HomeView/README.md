# HomeView

Landing page and primary conversion path for the site.

## Purpose

Introduce Luis, summarize the services, surface proof and experience, and route
visitors toward About, Services, Portfolio, and Contact. This is the most
important marketing surface, so keep it polished and professional.

## Route

`/`

## Composition

- Scrollable website mode via `DesktopMode`.
- Hero window with portrait and intro CTA.
- Three service cards linking to `/services` sections.
- "How I work" window linking to `/portfolio`.
- Experience columns and a final contact window.
- Uses `Window`, `Content`, `Columns`, `Information`, `Button`,
  `useScrollProgress`, and `useScrollToTop`.

## Source

- [HomeView.tsx](./HomeView.tsx)
- [HomeView.css](./HomeView.css)
- [Screenshots](../../../docs/screenshots/README.md)

## Notes

- Registers itself as scrollable on mount and clears that state on unmount.
- Uses a single `<h1>` for the hero; every later section title is an `<h2>`.
- Links use the stable service hash ids `staff-augmentation`,
  `desarrollo-web`, and `soluciones-digitales`.
