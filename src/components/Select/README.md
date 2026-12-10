# Select

Labeled native select control with optional size variants.

## Props

| Prop      | Type                             | Default    | Description                      |
| --------- | -------------------------------- | ---------- | -------------------------------- |
| `label`   | `string`                         | —          | Optional label above the select. |
| `size`    | `'small' \| 'medium' \| 'large'` | `'medium'` | Control size.                    |
| `...rest` | `select` props                   | —          | Forwarded to the `<select>`.     |

Forwards its ref to the underlying select element. The `label` is associated
with the select via `htmlFor`; a caller-provided `id` is respected.

## Usage

```tsx
<Select label='Pattern' value={preset} onChange={onChange}>
	<option value='plasma'>Plasma</option>
</Select>
```
