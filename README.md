# THE MUSA UNIVERSE

A cinematic, fully interactive 3D birthday experience for **Syed Ali Musa Naqvi**, built by **M.Mubeen**.
Birthday: **28 January 2027**.

Six worlds, one friendship. Real Three.js geometry (no flat cards pretending to be 3D), sequential
unlocking, and every photograph and film used exactly once.

---

## Quick start

In the ZIP package, `dist/` is the ready-built site: upload its contents to any static host.
To work on the source instead:

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build      # type-check + static build into dist/
npm run preview    # serve dist/ on http://localhost:4173
```

Requires Node 20+ (developed on Node 22).

---

## What is in here

```
index.html                  Vite entry point
src/
  App.tsx                   screen routing + progress + toasts
  main.tsx                  mount + stylesheet imports
  components/
    Boot.tsx                cinematic loading transition (preloads fonts + first photos)
    Opening.tsx             opening screen with countdown to 28 Jan 2027
    UniverseView.tsx        the 3D portal universe UI (labels, rail, world panel)
    WorldShell.tsx          shared world chrome + completion/unlock block
    MediaViewer.tsx         full-screen photo and film viewer (swipe, keyboard)
    InlineFilm.tsx          tap-to-play film inside a page
    Sparks.tsx              light celebration particles for the finale
    worlds/                 Memory, Archive, Matrix, Future, Mission, Reveal
    missions/               the four mission interactions
  three/
    atmosphere.ts           procedural stars, nebula textures, glow sprites
    cosmos.ts               ambient starfield behind the opening and worlds
    universe.ts             the six portals: raycasting, camera moves, shaders
    matrix.ts               the hidden-echo discovery field
  data/                     worlds, story, letters, missions, echoes, wishes, media inventory
  state/                    progression (localStorage) + hash routing
  styles/                   design system and per-world styling
public/
  media/                    17 photographs, 8 films (video/), 22px blur placeholders
  fonts/                    self-hosted Cormorant Garamond + Inter (latin subsets)
archive/
  original-birthday-site.html   the supplied previous site, preserved untouched
MEDIA-INVENTORY.md           selection, assignment and duplicate report
```

---

## The six worlds

| # | World | What it is | Completion requirement |
|---|-------|-----------|------------------------|
| 01 | MEMORY | Six cinematic chapters of the friendship, each hiding a line from the original letter | Open all six seals |
| 02 | ARCHIVE | Three rooms: plates, The Golden Evening, and six films with sound | Open any six items |
| 03 | MATRIX | Five shards drifting in real 3D — raycast to discover each echo | Find all five |
| 04 | FUTURE | Two letters, one act at a time | Read and confirm both |
| 05 | MISSION | Four mission-control interactions from the friendship's history | Complete all four |
| 06 | REVEAL | Five separate wishes, the complete letter, the creator reveal | Open all five wishes |

Progression: World 01 is open from the start. Sealing a world unlocks the next one. Completed worlds
stay accessible. Progress is stored in `localStorage` under `musa.universe.progress.v2`, so a refresh
never resets it. A sealed world cannot be opened from a stale link or hash — the app redirects to the
universe and explains why.

Reset progress manually (for testing):

```js
localStorage.removeItem('musa.universe.progress.v2')
```

---

## The 3D universe

- `THREE.PerspectiveCamera`, real depth, six portals arranged on a helix ring in 3D space.
- Portal rings are `MeshStandardMaterial` metal; the aperture is a custom GLSL shader with an
  animated swirl, rim light and locked/hover states.
- Stars are a 2 000-point (750 on mobile) `Points` cloud with per-star colour variation.
- Nebulae are procedurally generated canvas textures — no image assets, no bloom pass needed.
- Interaction: pointer drag to orbit, raycast click/tap to select, arrow keys to turn, Enter to open,
  Escape to return to orbit. A bottom rail offers the same six worlds as accessible buttons.
- Camera moves are eased with GSAP; on a locked portal the portal wobbles and a message explains why.

Performance: pixel ratio capped at 2 (1.75 on mobile), reduced particle counts on small screens,
render loops pause when the tab is hidden, every geometry/material/texture is disposed on unmount,
`prefers-reduced-motion` disables auto-orbit and drift animations.

---

## Media rules

- Every displayed photograph and film has a **unique source file** and appears in exactly one world.
- `src/data/media.ts` holds the inventory; `assertUniqueMedia()` runs in development and logs any
  double assignment or unassigned file.
- Original filenames and the original site are preserved in `archive/`. See `MEDIA-INVENTORY.md`
  for the full selection, the ignored duplicates and the film inventory.

No photograph is used as a background and then again in a gallery. Films download only when played;
until then only a still frame is shown.

---

## Accessibility & responsiveness

- Mobile-first layout tested at 320, 360, 375, 390, 414, 430 px and at tablet/desktop widths.
- Every control is a real `<button>` with a label, at least 44 px tall on touch.
- No hover-only functionality: the portal rail, mission list and wish tabs duplicate every
  canvas interaction.
- Focus-visible outlines, `aria-live` status messages, dialogs with labels and Escape handling.
- Reduced-motion support throughout.

---

## Deployment

The build is a static site, so any static host works.

**Netlify / Vercel**

- Build command: `npm run build`
- Output directory: `dist`

**GitHub Pages**

- `npm run build`, then publish `dist/`. If the site lives at `/<repo>/`, set `base: '/<repo>/'` in
  `vite.config.ts` before building.

**Any web server**

- Upload the contents of `dist/` to the web root. Because routing is hash-based, no rewrite rules are
  needed — `#/universe` and `#/world/memory` work on any static host.

---

## Local development environment

`docker-compose.base44.yml` runs the Vite dev server from source with the repository bind-mounted:

```bash
docker compose -f docker-compose.base44.yml up -d
```

Preview: <http://localhost:3000>. It maps to the Vite dev server on 5173 and keeps hot reload, so
edits appear without rebuilding. Dependencies install on container start from `package-lock.json`.

In preview mode (`BASE44_PREVIEW_MODE=1`) the Vite server additionally allows the sandbox host
wildcard and uses the proxied websocket for HMR. With the flag unset, Vite's default host checking
applies and nothing else changes.

---

## Notes / limitations

- Media came in two deliveries: five photographs inside the original site, then 13 photographs and
  8 films. One of the 13 was a wider copy of a photograph already in use, so it is not shown twice.
- The films carry the music that was edited into them. If the site is shared publicly, that music
  belongs to its artists.
- The previous project contained no second "future message" and no full-length birthday wishes, so
  one companion future letter and five new wishes were written for this build. The original letter,
  its Roman Urdu lines and the original short wishes are preserved verbatim. Details are in
  `MEDIA-INVENTORY.md`.
- Physical-device testing was not possible in this environment; mobile layout was verified with the
  browser's responsive viewport at the widths listed above.
