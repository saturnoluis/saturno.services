# Icon

Inline SVG icon set used by buttons and other UI elements.

## Props

| Prop        | Type       | Default | Description                          |
| ----------- | ---------- | ------- | ------------------------------------ |
| `name`      | `IconName` | —       | Icon to render.                      |
| `className` | `string`   | —       | Extra class merged onto the `<svg>`. |
| `...rest`   | `SVGProps` | —       | Forwarded to the `<svg>`.            |

Available names: `envelope`, `github`, `instagram`, `linkedin`, `handshake`,
`code-block`, `robot`, `cog`, `email-me`, `message-me`, `lights-off`,
`lights-on`, `sparkles`, `star`, `saturn`, `chevron-down`, `home`, `close`, and
`question`.

## Usage

```tsx
<Icon name='saturn' />
```

## Notes

- Icons are decorative by default (`aria-hidden='true'`). Pass `aria-label` and
  override `aria-hidden` when an icon carries meaning on its own.
