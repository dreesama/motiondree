# Scene Choreography, Curves & Shader Reference

## Signature Speed-Graph Curves (`src/lib/motion.ts`)

| Curve Name | Cubic Bézier | Best Usage |
|---|---|---|
| `whipOut` | `(0.16, 1, 0.3, 1)` | Snappy incoming whip-slides & deceleration catches |
| `whipIn` | `(0.7, 0, 0.84, 0)` | Accelerating exits into a cut |
| `appleGlide` | `(0.22, 1, 0.36, 1)` | Apple Keynote camera pushes, fades & widget glides |
| `expoInOut` | `(0.87, 0, 0.13, 1)` | Magic-Move morphs, split panels, orbital wheel spins |
| `flip3D` | `(0.76, 0, 0.24, 1)` | 180° Y-axis 3D card & album flips |
| `cinematicEase` | `(0.33, 1, 0.68, 1)` | Slow Leica pushes & seamless outro dissolves |

## 2-Cycle 60fps Timeline Blueprint (41.00s = 2,460 frames, `XOVER = 14`)

- **Cycle 1 (`00.00s → 20.25s`)**
  - `s1` (`0`, `174 + 14`): Lock Screen Depth Effect → Single 180° flip to album → Magic Move to `(left: 68, top: 154, size: 520, radius: 22)`
  - `s2` (`174`, `147 + 14`): Apple Music WebGL fluid mesh + synced karaoke lyrics
  - `s3` (`321`, `156 + 14`): 3D matte portrait card → Apple Music Playlist + track morph
  - `s4` (`477`, `138 + 14`): Directional whip-slide → Swiss brutalist pill grid
  - `s5` (`615`, `150 + 14`): Cutting mat Polaroids + crimson highlight sweep on beat
  - `s6` (`765`, `198 + 14`): 3D orbital radial wheel → macOS Photo Booth pullback + filmstrip + shutter click
  - `s7` (`963`, `108 + 14`): macOS desktop pan → Dark-mode Instagram UI → 3D desaturating zoom-through
  - `s8` (`1071`, `144 + 8`): Leica monochrome shutter-drag + editorial footer → Apple 12-spoke spinner → bloom
- **Cycle 2 (`20.25s → 41.00s`)**
  - Repeats `s1`–`s8` with alternate lyrics, portrait cast, and 5-word Swiss bottom row (`OR / WITH / A / NASTY / SCAR`)
  - `outro` (`2376`, `84`): Deep cinema black (`#050608`) + 100% static centered watermark fading cleanly back to black at frame `2460`

## Three.js WebGL Pitfalls & Verified Fixes

1. **Orthographic Full-Bleed Shader Sizing**: In `@remotion/three`, an orthographic camera with `zoom: 1` maps 1 world unit to 1 pixel. Always size the background shader plane to `<planeGeometry args={[width, height]} />` (never `[10, 10]`, which renders a tiny dot at 4K!).
2. **Circular Optical Bokeh Discs**: Default Three.js `PointsMaterial` renders hard squares. Generate a `64×64` radial-falloff `THREE.DataTexture` (`RGBAFormat`, `AdditiveBlending`, `depthWrite: false`) for soft optical dust motes.
3. **GPU Rendering Flag**: Set `Config.setChromiumOpenGlRenderer("angle")` in `remotion.config.ts` and pass `--gl=angle` on render commands so WebGL shaders and CSS `backdrop-filter` render reliably on Windows/macOS.

## Radial Wheel Upright-Face Formula

When rotating an SVG `<g>` wheel by `wheelRot` degrees around `(wheelCx, wheelCy)`, counter-rotate each clipped `<image>` around its wedge centroid `(imgCx, imgCy)` by `rotate(${-wheelRot}, ${imgCx}, ${imgCy})`. Every portrait stays naturally upright like a Ferris wheel regardless of wheel spin!
