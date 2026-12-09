# WallpaperEditorView

Playful wallpaper-customization tool and site easter egg.

## Purpose

Let visitors design, preview, and download their own wallpaper, and let them
re-theme the site by changing the seed colors. This is an optional, fun surface
rather than a core business page, so it can be more experimental than Contact
or Portfolio.

## Route

`/wallpaper-editor`

## Composition

- Single resizable `Window` with a randomly positioned starting point.
- Preview column with `WallpaperPreview`.
- Style controls (`WallpaperTheme`, `WallpaperPreset`, `WallpaperSize`,
  `WallpaperColors`) grouped by `WallpaperStyle`.
- Property/effect/lighting controls from `WallpaperEditor`.
- Responsive stacking when the window is too narrow for two columns.
- Uses `WallpaperContext`, `ShaderRenderer`, and the wallpaper download and
  resolution helpers.

## Source

- [WallpaperEditorView.tsx](./WallpaperEditorView.tsx)
- [WallpaperEditorView.css](./WallpaperEditorView.css)
- [Screenshots](../../../docs/screenshots/README.md)

## Notes

- The private child components live under `components/` and are covered by this
  view README rather than individual component READMEs.
- Editing colors updates the site-wide seed tokens through `WallpaperProvider`.
- Keep the experimental tone contained here; do not let it change the
  professional presentation of pages like i.e. Contact or Portfolio which are
  business-critical.
