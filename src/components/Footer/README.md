# Footer

Global page footer with the localized signature line.

## Props

None.

## Usage

```tsx
<Footer />
```

## Notes

- Reads `DesktopMode` and switches between fixed positioning in OS mode and
  normal flow in scrollable website mode.
- Reads `I18n` for the signature message.
- The footer is an identity line, not a legal copyright notice. See the root
  `LICENSE` and `NOTICE` files for licensing details.
