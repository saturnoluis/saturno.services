# ServicesView

Services and engagement-model overview.

## Purpose

Explain how visitors can work with Luis: staff augmentation, web development,
and digital solutions or automation. This is a core business page and should
stay professional, concrete, and sales-focused.

## Route

`/services`

## Composition

- Scrollable website mode.
- Header with wallpaper-aware heading ink.
- Index window, "Questions?" window, and a feed of service panels.
- Each panel combines media, benefits, an engagement-model fieldset, and a
  portfolio or contact CTA.
- Uses `Window`, `Content`, `Fieldset`, `Icon`, `Button`,
  `useWallpaperHeadingColor`, and `useScrollToTop`.

## Source

- [ServicesView.tsx](./ServicesView.tsx)
- [ServicesView.css](./ServicesView.css)
- [Screenshots](../../../docs/screenshots/README.md)

## Notes

- Panel ids (`staff-augmentation`, `desarrollo-web`,
  `soluciones-digitales`) are linked from `HomeView`.
- Panels 1 and 2 link to portfolio sections; panel 3 links to `/contact`.
- Hash links scroll to the matching panel on load.
- Keep claims, engagement details, and CTAs aligned with the portfolio.
