# Content

Surface wrapper for sunken, raised, flat, or plain content areas with
vertical overflow control.

## Props

| Prop        | Type                                        | Default    | Description                          |
| ----------- | ------------------------------------------- | ---------- | ------------------------------------ |
| `variant`   | `'sunken' \| 'raised' \| 'flat' \| 'plain'` | `'sunken'` | Border/shadow treatment.             |
| `overflowY` | `'scroll' \| 'auto' \| 'hidden'`            | `'scroll'` | Vertical overflow behavior.          |
| `children`  | `ReactNode`                                 | —          | Content rendered inside the surface. |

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
