# Taskbar

Top toolbar with the main menu toggle and theme switch.

## Props

| Prop          | Type         | Default | Description                              |
| ------------- | ------------ | ------- | ---------------------------------------- |
| `menuOpen`    | `boolean`    | —       | Whether the main menu is currently open. |
| `onMenuClick` | `() => void` | —       | Toggles the main menu.                   |

## Usage

```tsx
<Taskbar menuOpen={menuOpen} onMenuClick={() => setMenuOpen((open) => !open)} />
```

## Notes

- Reads `DesktopMode` to become sticky in scrollable website mode.
- Reads `Theme` and `I18n` for the theme and language toggles and labels.
- The menu button is a disclosure (`aria-expanded`), not an ARIA menu.
- The language button shows the active locale and switches between ES and EN.
- Uses the `--size-taskbar` design token for its height.
