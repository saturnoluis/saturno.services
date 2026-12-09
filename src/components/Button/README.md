# Button

Primary interactive control. Renders a native `<button>` by default or a
react-router `Link` when `to` is set.

## Props

| Prop              | Type                               | Default    | Description                                     |
| ----------------- | ---------------------------------- | ---------- | ----------------------------------------------- |
| `children`        | `ReactNode`                        | —          | Visible label or content.                       |
| `to`              | `string`                           | —          | When set, renders a `Link` instead of a button. |
| `icon`            | `IconName`                         | —          | Optional leading icon.                          |
| `size`            | `'small' \| 'medium' \| 'large'`   | `'medium'` | Control size.                                   |
| `active`          | `boolean`                          | `false`    | Applies the active/toggled style.               |
| `height`          | `CSSProperties['height']`          | —          | Inline height override.                         |
| `width`           | `CSSProperties['width']`           | —          | Inline width override.                          |
| `fontSize`        | `CSSProperties['fontSize']`        | —          | Inline font-size override.                      |
| `backgroundColor` | `CSSProperties['backgroundColor']` | —          | Inline background override.                     |

All other button or `Link` props are forwarded. The exact union type lives in
[Button.tsx](./Button.tsx).

## Usage

```tsx
<Button to='/contact' icon='envelope'>
	Contact
</Button>
```

## Notes

- Forwards its ref to the underlying button or anchor.
- `size` maps to the `--size-input-*` design tokens.
- Use `to` for both internal routes and external URLs.
