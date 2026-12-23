# MagicWindowView

Unlisted 8-ball toy window: shake it to wake an answer hidden in the dark.

## Purpose

A playful, unlisted easter egg. The window looks like a black square; shaking it
makes a dry, sardonic Magic 8-Ball response drift forward from the back of a
dark 3D space, hold for a moment, and recede on its own.

## Route

`/magic-window` (lazy-loaded so `three` and React Three Fiber stay out of the
main bundle)

## Composition

- Single 480×480 resizable `Window` with a randomly positioned starting point,
  help bubble, and close control back to home.
- `MagicWindow` keeps the DOM trigger shell: wrapper ref, shake hooks, double-tap
  fallback, and the polite live region.
- `MagicWindowScene` renders the canvas scene with React Three Fiber: a
  perspective camera with inertial shake/idle sway, additive haze planes, a
  seeded depth particle field, and a billboarded answer plane.
- The answer is a `CanvasTexture` drawn with VT323, wrapped and fitted to the
  surface with a baked glow; a small shader adds depth blur and opacity. A
  `useFrame` timeline handles emergence, hold, and recession instead of CSS
  keyframes.
- Reveal timing and depth are driven by frame-rate-independent timeline values;
  reduced-motion users get an in-place crossfade with no camera shake or Z
  travel.
- Palette ink, glow, motes, and haze are derived from the active wallpaper seed
  colors.
- Trigger detection:
    - Fine pointer: shake the window while dragging it (`useWindowShake`).
    - No fine pointer: shake the device (`useDeviceShake`).
    - No pointer or device-motion support/permission: double-click or double-tap.
- 36 dry, sardonic Magic 8-Ball answers in English and Spanish via the i18n
  catalogs, split evenly across positive, neutral, and negative tones. Each
  reveal picks a tone uniformly (1/3 each) and an answer uniformly within it,
  avoiding an immediate repeat; the visible answer is mirrored in a polite live
  region. `npm run answers:check` verifies the pools stay in sync with both
  locales.
- If WebGL fails or is unavailable, a DOM fallback shows the answer text.

## Source

- [MagicWindowView.tsx](./MagicWindowView.tsx)
- [MagicWindowView.css](./MagicWindowView.css)
- [MagicWindow shell](./components/MagicWindow/MagicWindow.tsx)
- [MagicWindow styles](./components/MagicWindow/MagicWindow.css)
- [Answer pools](./components/MagicWindow/answers.ts)
- [Scene](./components/MagicWindow/MagicWindowScene.tsx)
- [Screenshots](../../../docs/screenshots/README.md)

## Notes

- The route is intentionally absent from `MainMenu`.
- The private child components are covered by this README rather than their own.
- Do not change the shared `Window` component for this toy; pointer capture in
  `useWindowShake` and the non-interactive canvas work around the window's own
  drag handling.
- On iOS, device-motion permission is requested on the first pointer gesture; if
  denied or unavailable, the double-tap fallback activates.
