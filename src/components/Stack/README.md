# Stack

Vertical stack layout with a CSS gap driven by the `gap` prop.

## Props

| Prop      | Type        | Default | Description                 |
| --------- | ----------- | ------- | --------------------------- |
| `gap`     | `number`    | `16`    | Vertical gap in pixels.     |
| `...rest` | `div` props | —       | Forwarded to the container. |

## Usage

```tsx
<Stack gap={24}>
	<Preview />
	<Editor />
</Stack>
```

## Notes

- Exposes the gap as the `--stack-gap` custom property.
