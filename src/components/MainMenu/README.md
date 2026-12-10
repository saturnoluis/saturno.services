# MainMenu

Full-screen navigation menu opened from the taskbar.

## Props

| Prop      | Type         | Default | Description                        |
| --------- | ------------ | ------- | ---------------------------------- |
| `open`    | `boolean`    | —       | Whether the menu is rendered.      |
| `onClose` | `() => void` | —       | Called when the menu should close. |

## Usage

```tsx
<MainMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
```

## Notes

- Closes on outside pointer down and on `Escape`.
- Moves focus to the first link when opened and restores focus to the menu
  toggle when closed.
- It is a disclosure navigation panel, not an ARIA menu: the toggle uses
  `aria-expanded` and the links are plain links.
- On compact widths the rows keep the desktop height but hide the descriptions;
  only the options column scrolls, leaving the title strip fixed.
- Contains links to every route and reads `I18n` for labels.
