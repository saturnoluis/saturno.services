# Content

Surface wrapper for sunken, raised, flat, or plain content areas with
vertical overflow control.

## Props

| Prop        | Type                                        | Default    | Description                                       |
| ----------- | ------------------------------------------- | ---------- | ------------------------------------------------- |
| `variant`   | `'sunken' \| 'raised' \| 'flat' \| 'plain'` | `'sunken'` | Border/shadow treatment.                          |
| `overflowY` | `'scroll' \| 'auto' \| 'hidden'`            | `'scroll'` | Vertical overflow behavior.                       |
| `focusable` | `boolean`                                   | `false`    | Makes the scroll region a keyboard-focusable one. |
| `label`     | `string`                                    | —          | Accessible name used when `focusable` is set.     |
| `children`  | `ReactNode`                                 | —          | Content rendered inside the surface.              |

## Usage

```tsx
<Content variant='raised' overflowY='hidden'>
	<p>Read-only content</p>
</Content>
```

## Notes

- Stops `pointerdown` propagation so content inside a window does not start a
  window drag.
- The inner element always allows horizontal overflow.
- Use `focusable` plus `label` when the region scrolls internally, so keyboard
  users can reach the overflow content. It becomes a labelled `region`.
