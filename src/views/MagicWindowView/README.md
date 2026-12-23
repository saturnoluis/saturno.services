# MagicWindowView

Unlisted 8-ball toy window: shake it to wake an answer hidden in the dark.

## Purpose

A playful, unlisted easter egg. The window looks like a black square; shaking it
makes a classic Magic 8-Ball response drift forward from the back of a dark 3D
space, hold for a moment, and recede on its own.

## Route

`/magic-window`

## Composition

- Single 480×480 resizable `Window` with a randomly positioned starting point,
  help bubble, and close control back to home.
- `MagicWindow` fills the whole window body with a black CSS 3D stage: haze,
  vignette, drifting motes, and the centered response.
- Reveal timing and depth are pure CSS animations; reduced-motion users get a
  crossfade instead of Z travel.
- Trigger detection:
    - Fine pointer: shake the window while dragging it (`useWindowShake`).
    - No fine pointer: shake the device (`useDeviceShake`).
    - No pointer or device-motion support/permission: double-click or double-tap.
- Classic 20 Magic 8-Ball answers in English and Spanish via the i18n catalogs;
  the visible answer is mirrored in a polite live region.

## Source

- [MagicWindowView.tsx](./MagicWindowView.tsx)
- [MagicWindowView.css](./MagicWindowView.css)
- [MagicWindow component](./components/MagicWindow/MagicWindow.tsx)
- [MagicWindow styles](./components/MagicWindow/MagicWindow.css)
- [Screenshots](../../../docs/screenshots/README.md)

## Notes

- The route is intentionally absent from `MainMenu`.
- The private child component is covered by this README rather than its own.
- Do not change the shared `Window` component for this toy; pointer capture in
  `useWindowShake` works around the window's own drag handling.
- On iOS, device-motion permission is requested on the first pointer gesture; if
  denied or unavailable, the double-tap fallback activates.
