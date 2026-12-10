# ColorInput

Labeled color picker.

## Props

| Prop      | Type          | Default | Description                     |
| --------- | ------------- | ------- | ------------------------------- |
| `label`   | `string`      | —       | Optional label above the input. |
| `...rest` | `input` props | —       | Forwarded to the `<input>`.     |

Forwards its ref to the underlying color input. The input is wrapped in a
`label`, so pass `label` for a visible name or `aria-label` for a label-less
swatch.

## Usage

```tsx
<ColorInput label='Background' value={color} onChange={onChange} />
```
