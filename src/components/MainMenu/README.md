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
- Contains links to every route and reads `I18n` for labels.
