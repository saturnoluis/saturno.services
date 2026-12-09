# Fieldset

Bordered fieldset with an optional legend, used to group form controls and
editor sections.

## Props

| Prop       | Type        | Default | Description                   |
| ---------- | ----------- | ------- | ----------------------------- |
| `title`    | `ReactNode` | —       | Optional legend text.         |
| `children` | `ReactNode` | —       | Controls inside the fieldset. |

## Usage

```tsx
<Fieldset title='Effects'>
	<Range label='Strength' min={0} max={1} step={0.01} />
</Fieldset>
```
