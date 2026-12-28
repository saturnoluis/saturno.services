# saturno.services

[![CI](https://github.com/saturnoluis/saturno.services/actions/workflows/ci.yml/badge.svg)](https://github.com/saturnoluis/saturno.services/actions/workflows/ci.yml)
[![Live site](https://img.shields.io/badge/live-saturno.services-2ea44f)](https://saturno.services)

A retro-OS style web interface — think the first macOS releases or Windows
95/98 — where the "pages" behave like floating desktop windows on top of a
procedurally generated wallpaper.

The site is a desktop metaphor: a full-screen `Desktop` hosts a fixed `Taskbar`
at the top, a wallpaper (a live WebGL2 shader) behind everything, and draggable,
resizable `Window`s that wrap the routed pages.

> **Last updated:** December 24, 2026 — keep this document updated on a regular
> basis as the project evolves.

> Working instructions for AI agents (workflow, conventions, commit rules) live
> in [`AGENTS.md`](AGENTS.md).

## Project context

A personal freelance consulting and engineering portfolio for Luis Saturno,
based in Barcelona and launching ahead of January 2027. The site presents three
service areas—staff augmentation, custom web development, and digital
solutions/automation—and funnels visitors toward the portfolio and contact
pages.

The business follows an open-book model: clients work directly with the person
writing the code, and domains, servers, and third-party tools are registered in
their name at cost, without markups.

Custom pixel-art illustrations are by Dulce Camacho (`@dulceilustra` ·
`dulceilustra.com`). Icons are from the Pixel Icon Library by HackerNoon
(CC BY 4.0).

## Canonical URL

The production origin is `https://saturno.services`. `public/` ships
`robots.txt`, `sitemap.xml`, `og.jpg`, and the icon set described below.
`index.html` carries canonical URLs, Open Graph metadata, and JSON-LD.
Per-route social previews require prerendering, which is not enabled yet.

## Tech stack

| Layer       | Choice                                     |
| ----------- | ------------------------------------------ |
| UI          | React 19 + TypeScript                      |
| Build tool  | Vite 8 (`@vitejs/plugin-react`)            |
| Routing     | `react-router` v8                          |
| WebGL       | `twgl.js` (WebGL2 wallpaper renderer)      |
| 3D toy      | `@react-three/fiber` + `three`             |
| Linting     | `oxlint`                                   |
| Formatting  | `prettier` (tabs, width 82, single quotes) |
| Package mgr | npm (`.npmrc` sets `ignore-scripts=true`)  |

## Getting started

```bash
npm install
npm run prepare   # installs the commit-msg hook (skipped by ignore-scripts)
npm run dev       # starts Vite on http://localhost:2727
```

Other scripts (see `package.json`):

| Script                        | What it does                                                                     |
| ----------------------------- | -------------------------------------------------------------------------------- |
| `npm run dev`                 | Start the dev server (port **2727**) and open it in Chromium (flatpak) incognito |
| `npm run build`               | `tsc -b && vite build` (type-check + production build)                           |
| `npm run lint`                | `oxlint` (lint only, no type-check)                                              |
| `npm run format`              | Format the whole repo with Prettier                                              |
| `npm run format:check`        | Check formatting without writing                                                 |
| `npm run preview`             | Preview the production build                                                     |
| `npm run screenshots`         | Regenerate the full-page screenshots locally                                     |
| `npm run screenshots:install` | Download the Playwright Chromium build needed by screenshots (once)              |
| `npm run docs:check`          | Verify every component and view folder has a README                              |
| `npm run answers:check`       | Verify Magic Window answer pools match the i18n catalogs                         |
| `npm run create`              | Scaffold a new component (see below)                                             |
| `npm run copy:export`         | Regenerate `copy-review.md` from the source catalogs                             |
| `npm run copy:import`         | Apply edits from `copy-review.md` back to the source                             |
| `npm run release`             | Validate `develop`, create a release commit, and fast-forward `main` (see below) |
| `npm run deploy`              | Build from a clean `main` and atomically publish to the server (see below)       |
| `npm run prepare`             | Point Git at the commit-msg hook in `scripts/git-hooks`                          |

### Screenshot archive

The captures cover three viewports — 390×844 mobile, 768×1024 tablet, and
1440×1000 desktop — in both dark and light themes, using a 2× device scale
factor, Spanish copy, and the default wallpaper. Scrollable views are expanded
to their full content height before the screenshot is taken.

Files use the taxonomy `{size}-{theme}-{view}.jpg` (for example
`mobile-dark-home.jpg` or `desktop-light-portfolio.jpg`).

```bash
npm run screenshots:install   # once, downloads Playwright Chromium
npm run screenshots           # build, preview, and write the local images
```

Local images are written to `docs/screenshots/` but are gitignored. To publish a
new archive, run the **Screenshot archive** workflow from the GitHub Actions
tab. It uploads the images as a workflow artifact and updates the
`screenshots-latest` release.

See [`docs/screenshots/README.md`](docs/screenshots/README.md) for the gallery
and the published image links. The images are not included in the production
build.

### Icons

The site icon set in `public/` is generated from
`public/favicon-source.png` (696×696 source, pixel-art Saturn):

- `favicon.ico` - 16, 32, and 48 px frames.
- `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`,
  `favicon-96x96.png`, `favicon-192x192.png`, `favicon-512x512.png` - PNG
  fallbacks and manifest icons.
- `apple-touch-icon.png` - 180×180 opaque icon for iOS home screens.
- `favicon.svg` - self-contained SVG wrapping the source PNG for browsers that
  prefer SVG favicons.
- `site.webmanifest` - PWA manifest with the 192 and 512 icons.

`index.html` links the ICO, SVG, 16/32 PNG, Apple Touch, and manifest files.
After changing the source image, regenerate the raster sizes with ImageMagick
(`magick ... -resize NxN`), rebuild `favicon.ico` from the 16/32/48 PNGs, and
update the embedded PNG in `favicon.svg`.

### Copy review

`copy-review.md` is a generated worksheet containing every user-facing string.
Regenerate it with `npm run copy:export`, edit only the text after the `EN:`,
`ES:`, `Label:`, or `Value:` prefixes, then run `npm run copy:import` to write
the changes back into the source catalogs, theme labels, palette labels, preset
labels, and `index.html` metadata. Keep the `###` ids and prefixes untouched.

### Releasing and deployment

Day-to-day work happens on `develop` (directly or on feature branches rebased
into it). `main` is a fast-forward-only deploy line: it only advances when
`npm run release` promotes a release commit from `develop`. There are no
release tags.

`scripts/deploy.sh` (run as `npm run deploy`) builds and publishes the site to
the server that Caddy serves. It only runs from a clean `main` whose HEAD is a
release commit (`chore(release): vX.Y.Z`) matching `package.json` and
`origin/main`, refuses to redeploy an already deployed commit or version (bump
the version, or pass `--force` to redeploy the same version or commit), then
runs `npm ci` + `npm run build`, atomically swaps the Vite output into place,
stamps a `version.txt`, and health-checks the live URL.

To cut a release, from a clean, up-to-date `develop` branch:

```bash
npm run release
git push origin develop main
```

`npm run release` checks formatting, lint, docs, answers, and the production
build, prompts for a semver bump, opens the generated release notes in your
editor, commits the version bump and notes as `chore(release): vX.Y.Z` on
`develop`, and fast-forwards local `main` to it. It never pushes.

On the VPS, pull `main` and deploy:

```bash
git pull --ff-only
npm run deploy
```

Verify the live version with `curl -s https://saturno.services/version.txt`.

## Project structure

```
LICENSE                      # MIT license for the source code
NOTICE                       # Website copy and illustration rights

src/
├── main.tsx                 # React entry point
├── App.tsx                  # Router + Desktop layout
├── index.css                # Reset, font-face, base styles
├── glass.css                # Shared glass surface (.Glass / .Glass--lens)
├── tokens.css               # Design tokens (CSS custom properties) — single source of truth
├── components/              # Reusable UI primitives (one folder per component)
│   ├── Button/  Checkbox/  ColorInput/  Columns/  Content/  Details/
│   ├── Fieldset/  Footer/  Heading/  Icon/  Information/  MainMenu/
│   ├── Range/  Select/  Stack/  Taskbar/  Window/  Desktop/
│   └── ShaderRenderer/      # WebGL2 wallpaper renderer (presets, shaders, uniforms)
├── state/                   # App state: contexts, providers, hooks
│   ├── Theme/               # ThemeContext + useTheme(), ThemeProvider
│   ├── I18n/                # I18nContext + useI18n(), I18nProvider
│   ├── DesktopMode/         # DesktopModeContext + useDesktopMode(), DesktopModeProvider
│   ├── Wallpaper/           # WallpaperContext + useWallpaper(), WallpaperProvider, seedColors
│   ├── usePageTitle.ts      # Sets the document title from the active locale
│   ├── useRandomWindowPosition.ts # Shared hook for window positioning
│   ├── useDeviceShake.ts    # Detects device shake for coarse-pointer fallback
│   ├── useReducedMotion.ts  # Subscribes to prefers-reduced-motion
│   ├── useScrollProgress.ts # Tracks HomeView scroll progress
│   ├── useScrollToTop.ts    # Scrolls a scrollable view to the top on mount
│   ├── useWallpaperHeadingColor.ts # Picks a legible heading ink token from the wallpaper
│   └── useWindowShake.ts    # Detects dragging shake gestures on fine pointers
├── lib/                     # Shared pure utilities (no React)
│   ├── color.ts             # oklch ↔ sRGB conversions, contrast helpers
│   ├── controlSize.ts       # Shared control-size type
│   ├── resolution.ts        # Resolution profiles + auto-detection
│   ├── downloadWallpaper.ts # Renders wallpaper to a canvas (WebGL2)
│   ├── sampleWallpaper.ts   # Samples wallpaper luminance from a rendered region
│   ├── expiringStorage.ts   # localStorage helpers with a TTL
│   ├── taskbar.ts           # readTaskbarHeight() (reads --size-taskbar)
│   ├── footer.ts            # readFooterHeight() (reads --size-footer)
│   ├── length.ts            # Small length helpers
│   ├── i18n/                # Message catalogs (en, es) + MessageCatalog type
│   └── fonts/               # Bundled typefaces (VT323, Atkinson Hyperlegible)
└── views/                   # Page-level components
    ├── HomeView/
    ├── AboutMeView/
    ├── ContactView/
    ├── ServicesView/
    ├── PortfolioView/
    ├── WallpaperEditorView/ # The main wallpaper editor (has its own components/)
    ├── MagicWindowView/     # Unlisted 8-ball toy window (/magic-window, has its own components/)
    └── NotFoundView/        # Blue-screen 404 for unknown routes

.github/
└── workflows/               # CI workflows (screenshot archive)

docs/
└── screenshots/             # Gallery + published screenshot links; JPEGs ignored

scripts/                     # Component scaffold, copy review, screenshots, deploy
```

## Architecture

### The desktop metaphor

`App.tsx` sets up the routes inside a `DesktopLayout` that wraps everything in
`<Desktop>`. `Desktop` renders two stacked layers:

1. `Desktop__wallpaper` — the `ShaderRenderer` (live wallpaper), `z-index: 1`.
2. `Desktop__content` — the interactive layer (`Taskbar` + routed views),
   `z-index: 10`.

Routing is nested: `DesktopLayout` renders `<Taskbar />` and `<Outlet />`, so
every route below it (`/`, `/about-me`, `/contact`, `/services`, `/portfolio`,
`/wallpaper-editor`) renders inside the desktop. Unknown paths fall through to a
`NotFoundView` blue-screen 404 rendered inside the same layout.

### Scrollable (website) mode

`Desktop` has two modes controlled by `DesktopModeProvider` (in `src/state/DesktopMode/`).
The default is the OS desktop: a fixed viewport with `overflow: hidden`. A view
can opt into the "website" mode by setting `scrollable` on mount (see
`HomeView`, `ServicesView`, and `PortfolioView`), which makes the desktop's
content layer the scroll container (`overflow-y: auto` + `scrollbar-gutter:
stable`) and switches the taskbar to `position: sticky`. The `--size-scrollbar`
token pins the scrollbar width so the taskbar and scrollbar never overlap.

### Taskbar

`Taskbar` sits at the top with a height of `var(--size-taskbar)` (currently
`calc(var(--size-6) * 0.8)` ≈ 51.2px, with a 48px override below 640px). It
uses `position: relative; z-index: 100` so it always sits **above** windows,
even when a window is dragged over it. In the scrollable ("website") mode it
switches to `position: sticky` (`.Taskbar--fixed`) so it stays pinned while the
content scrolls underneath. The taskbar also carries the start button and a
home shortcut back to `/`.

> **Important:** the taskbar height is the single source of truth in
> `tokens.css` (`--size-taskbar`). Any JS that needs the height must read it via
> `readTaskbarHeight()` from `src/lib/taskbar.ts` — never hardcode it.

### Window

`Window` (`src/components/Window/`) is a draggable, resizable, title-bar'd
container with:

- **Move** via dragging the window body/header; **resize** via edge/corner handles.
- A **compact ("maximized") mode** when the viewport is too small for the
  requested size (`computeCompact`). The compact inset is taskbar- and
  footer-aware.
- Icon `controls` (e.g. close) rendered as `Button`s; a string `action` is
  treated as a `Link` route.
- Optional `help` content adds a question control and a non-modal, anchored
  speech bubble with a scrollable body, outside/Escape dismissal, and a
  persistent bottom-right Dismiss action.
- Uses the shared glass surface in `src/glass.css`: a lens displacement map
  (the `#lens` filter in `src/App.tsx`, with its map inlined as a data URI)
  bends the backdrop at the rim, with a frosted blur fallback for browsers
  without SVG `backdrop-filter` support (tracked by the `no-lens` class on
  `<html>`).
- Accepts a `className` prop (merged with `Window` and its modifier classes) so
  host views can style individual windows via BEM element classes.

### Window positioning

`useRandomWindowPosition(width, height)` (in `src/state/useRandomWindowPosition.ts`) computes a
pseudo-random, taskbar-safe starting position for a window, once per mount.
`AboutMeView`, `ContactView`, and `WallpaperEditorView` use it, passing their own
window dimensions. It keeps windows clear of the taskbar and inside the
viewport.

### Wallpaper state & the wallpaper editor

- `WallpaperProvider` owns the wallpaper config (`{ preset, uniforms, targetId }`),
  persists it to `localStorage`, and syncs the four seed colors to CSS custom
  properties on `:root` (consumed by `tokens.css` for the UI palette).
- The wallpaper is a procedural WebGL2 fragment shader. Presets are defined in
  `ShaderRenderer/lib/presets.ts` (each maps a `PresetId` to a `.glsl` source).
- Uniforms are defined/clamped in `ShaderRenderer/lib/uniforms.ts`.
- "Themes" (named uniform presets) live in
  `WallpaperEditorView/components/WallpaperTheme/themes.ts`.
- `ResolutionProfile`s (mobile / tablet / laptop) live in `src/lib/resolution.ts`
  with aspect-ratio auto-detection; `downloadWallpaper.ts` renders the wallpaper
  at a target resolution and downloads it.

### Magic Window toy

`/magic-window` is an unlisted, lazy-loaded easter egg (no `MainMenu` link).
Inside a 480×480 `Window`, `MagicWindow` renders a React Three Fiber scene: a
perspective camera with inertial shake and idle sway, additive haze, a seeded
3D particle field, and a billboarded answer plane. Shaking the window reveals
one of 36 dry, sardonic 8-ball answers, split evenly across positive, neutral,
and negative pools and selected without repeating the previous answer; it
drifts forward from the dark depth, holds, and recedes on its own. The timeline
is driven by `useFrame` with frame-rate-independent damping, and reduced-motion
users get an in-place crossfade.
`useWindowShake()` reads pointer drag movement on fine pointers;
`useDeviceShake()` handles accelerometer shakes on touch devices (requesting iOS
permission on the first gesture); if neither is available, double-click or
double-tap reveals the answer. The answer plane uses a VT323 `CanvasTexture`
with a blur shader, and its palette derives from the active wallpaper seeds. A
DOM fallback keeps the answer visible when WebGL is unavailable. The route is
lazy-loaded to keep Three.js out of the main bundle, so its route chunk is
large and may trigger Vite's chunk-size warning.

### Heading ink over the wallpaper

Hero text drawn directly over the wallpaper can't use a fixed color, since the
wallpaper's top-center brightness depends on the active preset and uniforms.
`useWallpaperHeadingColor()` (in `src/state/`) samples that region — it renders
one static frame via `sampleWallpaper.ts`, reads back the top-center pixels, and
averages their WCAG relative luminance — then returns the safe token:

```tsx
const ink = useWallpaperHeadingColor(); // var(--color-heading-ink-light) | var(--color-heading-ink-dark)
<h1 style={{ color: ink }}>…</h1>;
```

The two ink tokens (`--color-heading-ink-light` / `--color-heading-ink-dark`)
are defined in `tokens.css` and derive their hue from `--color-seed-1`, so they
stay on-palette. They are theme-independent because the wallpaper is identical
in both themes.

## Design tokens & theming

`src/tokens.css` is the single source of truth for spacing, color, and
typography. It uses eight prefixes: `--font-*` (typefaces + the type scale),
`--color-*` (palette, including glass fill and highlight tokens),
`--gradient-*` (title-bar background gradients), `--size-*` (spacing scale +
layout dimensions), `--border-*` (border width and radius), `--strength-*`
(reusable filter primitives for glass blur and saturation), `--shadow-*` (bevel,
glass rim, and drop shadows, composed from `--border-width`), and `--outline-*`
(focus-ring style). See the header comment in `tokens.css` for the full
taxonomy.

**Seeds and derivation.** `--color-seed-1..4` are the only colors authored from
scratch — they carry the hue and chroma. Every other `--color-*` token is
derived from a seed via `oklch(from var(--color-seed-N) L C h)`, where `L` and
`C` are absolute overrides and `h` inherits the seed's hue. The wallpaper state
rewrites the seeds at runtime, so recoloring a seed re-themes the whole UI.

**Theming.** Defaults live on `:root` (the dark theme). The
`[data-theme='light']` block overrides only the color tokens that differ —
spacing, typography, and strength tokens are theme-agnostic and stay in
`:root`. Light is applied only when the user selects it manually or the OS
explicitly requests `prefers-color-scheme: light`.

When adding a token that JS must read, prefer a dedicated indirection token
(e.g. `--size-taskbar: var(--size-6)`) so JS never hardcodes a magic value.

## Conventions

- **Path alias:** `@/` maps to `src/` (configured in both `vite.config.ts` and
  `tsconfig.app.json`). Always import via `@/...`.
- **Helper placement:** general-purpose pure helpers live in `src/lib/`;
  view- or component-private helpers can live beside the private components
  they serve (for example, MagicWindow's palette and answer helpers).
- **Component structure:** one folder per component under `src/components/`
  with a `ComponentName.tsx`, `ComponentName.css`, a `README.md`, and a barrel
  `index.ts` (`export { default } from './ComponentName.tsx'`). Views follow the
  same shape.
- **Component docs:** keep each component/view README short: purpose, public
  props, usage, and any context or accessibility notes. Update it when the API
  or behavior changes; `npm run docs:check` verifies the files exist.
- **CSS naming:** BEM-ish — `.Component`, `.Component__element`,
  `.Component--modifier`. Co-located CSS files use PostCSS-style nesting.
- **Component styling across files:** when a view or parent needs to restyle a
  shared component, pass a BEM element class via its `className` prop (e.g.
  `HomeView__hero-window` on `<Window>`) rather than reaching into the
  component's `.Component` classes from the view's CSS.
- **No code comments** unless genuinely necessary; the codebase favors
  self-documenting code.
- **Formatting** is enforced by Prettier (`.prettierrc.json`): tabs (width 4),
  print width 82, single quotes, trailing commas.
- **TypeScript** is strict about unused code (`noUnusedLocals`,
  `noUnusedParameters`) and `verbatimModuleSyntax` (use `import type` for types).

## Adding things

### A new component

```bash
npm run create -- --component=MyComponent
```

This scaffolds `src/components/MyComponent/{MyComponent.tsx,MyComponent.css,README.md,index.ts}`.
Fill in the implementation and README, then import it as
`@/components/MyComponent`.

### A new page (window)

1. Create `src/views/MyView/MyView.tsx` (+ `index.ts`, `README.md`) rendering a
   `<Window>`.
2. Use `useRandomWindowPosition(width, height)` for the initial position and
   pass the result as `top`/`left` to `<Window>`.
3. Register the route in `src/App.tsx` under the `DesktopLayout` route.
4. (Optional) add an icon link in `src/components/MainMenu/MainMenu.tsx`.

### A new shader preset

1. Add the fragment shader to `src/components/ShaderRenderer/shaders/patterns/`.
2. Import it with `?raw` and add an entry to `PRESET_SOURCES` in
   `ShaderRenderer/lib/presets.ts`. `PresetId` is derived from this object, so
   types stay in sync automatically.

### A new wallpaper theme

Add an entry to `WALLPAPER_THEMES` in
`src/views/WallpaperEditorView/components/WallpaperTheme/themes.ts`.

## Verification before committing

```bash
npm run format:check
npm run lint
npm run docs:check
npm run answers:check
npm run build   # includes tsc -b type-check
```

## Committing

Commits use the Conventional Commits format: a `type:` prefix followed by a
short, imperative summary (e.g. `feat: add wallpaper download`). Common types
are `feat:`, `fix:`, `chore:`, `docs:`, and `style:`.

The commit body describes the changes in one or a few plain paragraphs (no
bullets or other visual aids), wrapped at 80 characters.

## License

The source code is MIT-licensed; see [`LICENSE`](LICENSE). The MIT license does
not cover the website copy, site images, or custom illustrations. See
[`NOTICE`](NOTICE) for content and illustration rights.

## Known issues

None at the moment.
