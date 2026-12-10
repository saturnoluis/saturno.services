# Help

Retro-windowed help notice built on the native `<dialog>` element.

## Props

| Prop         | Type         | Default | Description                                 |
| ------------ | ------------ | ------- | ------------------------------------------- |
| `open`       | `boolean`    | —       | Whether the notice is shown.                |
| `title`      | `string`     | —       | Heading shown in the title bar.             |
| `closeLabel` | `string`     | —       | Accessible name for the close button.       |
| `onClose`    | `() => void` | —       | Called on close, Escape, or backdrop click. |
| `children`   | `ReactNode`  | —       | Help copy rendered in the body.             |

## Usage

```tsx
<Help
	open={helpOpen}
	title={t('editor.help')}
	closeLabel={t('editor.close')}
	onClose={() => setHelpOpen(false)}
>
	<p>{t('editor.helpBody')}</p>
</Help>
```

## Notes

- Uses `showModal()` for native focus trapping and Escape handling.
- Render it as a sibling of the `Window`, not inside the window body.
- Clicking the backdrop or the close button calls `onClose`.
