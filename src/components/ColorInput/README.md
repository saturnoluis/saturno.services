# ColorInput

Labeled color picker.

## Props

| Prop      | Type          | Default | Description                     |
| --------- | ------------- | ------- | ------------------------------- |
| `label`   | `string`      | —       | Optional label above the input. |
| `...rest` | `input` props | —       | Forwarded to the `<input>`.     |

Forwards its ref to the underlying color input.

## Usage

```tsx
<ColorInput label='Background' value={color} onChange={onChange} />
```
