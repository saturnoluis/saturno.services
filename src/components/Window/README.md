# Window

Draggable, resizable desktop window with a title bar, optional controls, and an
optional footer.

## Props

| Prop        | Type                      | Default | Description                                     |
| ----------- | ------------------------- | ------- | ----------------------------------------------- |
| `title`     | `ReactNode`               | —       | Title bar content; also enables the title bar.  |
| `controls`  | `WindowControl[]`         | —       | Buttons rendered at the right of the title bar. |
| `help`      | `WindowHelp`              | —       | Question control and anchored help bubble.      |
| `children`  | `ReactNode`               | —       | Window body.                                    |
| `footer`    | `ReactNode`               | —       | Optional footer area.                           |
| `width`     | `CSSProperties['width']`  | —       | Initial width.                                  |
| `height`    | `CSSProperties['height']` | —       | Initial height.                                 |
| `top`       | `CSSProperties['top']`    | —       | Initial vertical position.                      |
| `left`      | `CSSProperties['left']`   | —       | Initial horizontal position.                    |
| `className` | `string`                  | —       | Extra class for view-specific BEM overrides.    |
| `static`    | `boolean`                 | `false` | Disables dragging and resizing.                 |

`WindowControl` fields: `label` (text content), `icon` (an `IconName`, used
instead of `label`), `title` (tooltip and accessible name), and `action` (either
a route string or an `onClick` handler).

`WindowHelp` fields: `title` (trigger and dialog accessible name),
`dismissLabel` (persistent footer action), and `children` (bubble body content).
The question control is rendered before `controls`.

## Usage

```tsx
<Window
	title='Contact'
	width={900}
	height={800}
	help={{
		title: 'Help',
		dismissLabel: 'Dismiss',
		children: <p>Reach me by email or WhatsApp.</p>,
	}}
	controls={[{ icon: 'close', title: 'Close', action: '/' }]}
>
	<form>...</form>
</Window>
```

## Notes

- Enters a compact, maximized mode when the viewport is too small for the
  requested size. The safe area accounts for the taskbar and footer heights.
- Drag to move; use the edge and corner handles to resize.
- Set `static` for windows that are part of a longer page layout.
- Windows use the shared glass surface with SVG rim refraction via the `#lens`
  filter; Chromium gets the lens and other browsers fall back to frosted blur
  through the `no-lens` root class.
- Use `className` with a BEM element class from the host view instead of
  targeting internal `Window` classes from another stylesheet.
