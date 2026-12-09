# Columns

Responsive column layout that stacks when children no longer fit. It can also
draw dividers between visually adjacent cells.

## Props

| Prop       | Type          | Default                  | Description                                       |
| ---------- | ------------- | ------------------------ | ------------------------------------------------- |
| `columns`  | `1 \| 2 \| 3` | `3`                      | Target column count.                              |
| `minWidth` | `string`      | `var(--size-column-min)` | Minimum width before the layout stacks.           |
| `gap`      | `number`      | `16`                     | Gap in pixels.                                    |
| `ratios`   | `number[]`    | —                        | Per-child flex ratios; overrides `columns` count. |
| `divided`  | `boolean`     | `false`                  | Draws dividers between cells.                     |
| `...rest`  | `div` props   | —                        | Forwarded to the container.                       |

## Usage

```tsx
<Columns columns={2} ratios={[1, 2]} divided>
	<div>Image</div>
	<div>Content</div>
</Columns>
```

## Notes

- Uses a `ResizeObserver` to detect stacked rows and position dividers.
- `ratios` must contain one entry per child for predictable sizing.
- Children are cloned to apply flex ratios; avoid components that reject style
  overrides.
