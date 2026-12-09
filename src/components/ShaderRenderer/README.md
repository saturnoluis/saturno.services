# ShaderRenderer

WebGL2 canvas that renders a procedural wallpaper preset.

## Props

| Prop     | Type       | Default   | Description               |
| -------- | ---------- | --------- | ------------------------- |
| `preset` | `PresetId` | —         | Shader pattern to render. |
| `width`  | `string`   | `'100vw'` | CSS width of the canvas.  |
| `height` | `string`   | `'100vh'` | CSS height of the canvas. |

It also accepts `ShaderRendererOptions`:

- `uniforms`: partial uniform overrides, merged and clamped with defaults.
- `timeScale`: animation speed multiplier when `animate` is true.
- `timeOffset`: fixed shader clock value; used as the frozen time when static.
- `dpr`: device pixel ratio for the backing store.
- `animate`: run a continuous render loop; defaults to `false`.
- `onUnsupported`: called when WebGL2 cannot be created.

## Usage

```tsx
<ShaderRenderer preset='plasma' uniforms={uniforms} />
```

## Notes

- Statically renders by default and redraws on resize via `ResizeObserver`.
- Presets and uniforms live in `lib/presets.ts` and `lib/uniforms.ts`.
- Used by `Desktop` for the live wallpaper and by the wallpaper editor preview.
