# Desktop

Full-screen desktop shell. It renders the scrollable content layer and the
wallpaper behind it.

## Props

| Prop       | Type        | Default | Description                             |
| ---------- | ----------- | ------- | --------------------------------------- |
| `children` | `ReactNode` | —       | Taskbar, routed view, footer, and menu. |

## Usage

```tsx
<Desktop>
	<Taskbar />
	<Outlet />
	<Footer />
</Desktop>
```

## Notes

- Reads `DesktopMode` to switch between fixed desktop and scrollable website
  mode.
- Reads `Wallpaper` and renders `ShaderRenderer` as the background.
- Used once in the `DesktopLayout` in `src/App.tsx`.
