# Range

Labeled range slider.

## Props

| Prop       | Type          | Default | Description                              |
| ---------- | ------------- | ------- | ---------------------------------------- |
| `label`    | `string`      | —       | Optional label above the slider.         |
| `disabled` | `boolean`     | —       | Disables the input and adds a modifier.  |
| `...rest`  | `input` props | —       | Forwarded to the `<input type='range'>`. |

Forwards its ref to the underlying input. The `label` is associated with the
input via `htmlFor`; a caller-provided `id` is respected.

## Usage

```tsx
<Range
	label='Grain'
	min={0}
	max={1}
	step={0.01}
	value={grain}
	onChange={onChange}
/>
```
