# AboutMeView

Personal introduction and credibility page.

## Purpose

Tell the short version of Luis's story, background, stack, and working style.
It should feel personal but still professional and consistent with the brand.

## Route

`/about-me`

## Composition

- Single `Window` with a randomly positioned starting point.
- Portrait image and bio copy from the i18n catalog.
- A second illustration floats beside the "Un poco más personal" paragraph.
- Social footer with Contact, LinkedIn, GitHub, and Instagram.
- Uses `Window`, `Content`, `Button`, `useRandomWindowPosition`, and
  `usePageTitle`.

## Source

- [AboutMeView.tsx](./AboutMeView.tsx)
- [AboutMeView.css](./AboutMeView.css)
- [Screenshots](../../../docs/screenshots/README.md)

## Notes

- The window becomes compact automatically on small viewports.
- The "more" illustration moves below the paragraph on small windows.
- Keep the story and stack claims accurate and up to date.
