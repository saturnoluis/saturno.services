# NotFoundView

Full-screen 404 page styled like a retro blue screen of death.

## Route

`*` (any unknown path), rendered inside the desktop layout.

## Composition

- Fixed, full-viewport blue screen that covers the taskbar and footer.
- Brand line, `404` heading, short message, decorative stop code, and a link
  back to the home page.
- Uses `Button`, `useI18n`, and `usePageTitle`.

## Notes

- The heading receives focus on mount so screen readers land on the message.
- Copy lives in the `notFound.*` i18n keys.
- The overlay ignores the active theme; it is intentionally always blue.
