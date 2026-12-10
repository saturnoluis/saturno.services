# ContactView

Lead capture and direct-contact page.

## Purpose

Make it easy for a potential client to start a conversation. This is a
high-priority business page, so prioritize clarity, trust, and a clean
professional presentation over playful effects.

## Route

`/contact`

## Composition

- Single `Window` with a randomly positioned starting point.
- Intro copy with a `mailto:` link, "before we start" checklist, copy-email and
  WhatsApp actions, and response expectations.
- Footer with LinkedIn, GitHub, and Instagram actions.
- Uses `Window`, `Content`, `Fieldset`, `Button`, `useRandomWindowPosition`, and
  `usePageTitle`.

## Source

- [ContactView.tsx](./ContactView.tsx)
- [ContactView.css](./ContactView.css)
- [Screenshots](../../../docs/screenshots/README.md)

## Notes

- The email and WhatsApp values are constants at the top of the view; update
  them in one place if they change.
- The email address is linked in the intro copy; the copy-email action beside
  WhatsApp is the fallback when `mailto:` has no configured client.
- The clipboard action shows a temporary "Copied!" state and announces it via a
  polite live region.
- The content region is keyboard-focusable so compact layouts can be scrolled
  without a pointer.
- Keep the copy direct and the layout uncluttered.
