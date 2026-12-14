# Help

Anchored, non-modal speech bubble built with the native Popover API.

## Props

| Prop           | Type                             | Default | Description                                    |
| -------------- | -------------------------------- | ------- | ---------------------------------------------- |
| `id`           | `string`                         | —       | ID shared with the trigger's `aria-controls`.  |
| `open`         | `boolean`                        | —       | Whether the bubble is shown.                   |
| `title`        | `string`                         | —       | Accessible dialog name.                        |
| `dismissLabel` | `string`                         | —       | Text for the persistent dismissal button.      |
| `onClose`      | `() => void`                     | —       | Called by the dismissal button.                |
| `onOpenChange` | `(open: boolean) => void`        | —       | Syncs native popover toggles with React state. |
| `anchorRef`    | `RefObject<HTMLElement \| null>` | —       | Title-bar button that anchors the bubble.      |
| `containerRef` | `RefObject<HTMLElement \| null>` | —       | Window used to constrain the bubble's height.  |
| `children`     | `ReactNode`                      | —       | Help copy rendered in the scrollable body.     |

## Usage

`Window` wires these props automatically; pass its `help` prop instead of
rendering `Help` directly:

```tsx
<Window
	title={t('editor.title')}
	help={{
		title: t('editor.help'),
		dismissLabel: t('help.dismiss'),
		children: <p>{t('editor.helpBody')}</p>,
	}}
>
	{children}
</Window>
```

## Notes

- The top-layer popover escapes window clipping without a backdrop or focus
  trap. Outside clicks, Escape, and the question button dismiss it natively.
- The bubble is right-aligned below its trigger, with a tail aimed at the
  trigger and horizontal viewport clamping.
- Its body scrolls when content exceeds the available window height. The
  bottom-right Dismiss button stays visible and restores trigger focus.
- `role='dialog'` and trigger ARIA attributes expose the non-modal
  relationship to assistive technology.
