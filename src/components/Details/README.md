# Details

Native `<details>` disclosure with separate expanded/collapsed labels and a
chevron indicator.

## Props

| Prop             | Type          | Default | Description                                |
| ---------------- | ------------- | ------- | ------------------------------------------ |
| `expandedLabel`  | `ReactNode`   | —       | Label shown while the disclosure is open.  |
| `collapsedLabel` | `ReactNode`   | —       | Label shown while it is closed.            |
| `items`          | `ReactNode[]` | —       | List items rendered inside the disclosure. |
| `className`      | `string`      | —       | Extra class merged onto the root.          |

## Usage

```tsx
<Details
	expandedLabel='Hide details'
	collapsedLabel='Show details'
	items={['First item', 'Second item']}
/>
```
