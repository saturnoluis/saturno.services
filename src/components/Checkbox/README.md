# Checkbox

Labeled checkbox input.

## Props

| Prop      | Type          | Default | Description                     |
| --------- | ------------- | ------- | ------------------------------- |
| `label`   | `string`      | —       | Optional label next to the box. |
| `...rest` | `input` props | —       | Forwarded to the `<input>`.     |

Forwards its ref to the underlying checkbox input.

## Usage

```tsx
<Checkbox label='Enable dithering' checked={enabled} onChange={onChange} />
```
