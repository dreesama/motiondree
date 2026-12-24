# motiondree — 4K 60fps Apple Motion Studio

A customizable **4K UHD (60fps)** kinetic motion-design studio built with **Remotion + React + Three.js WebGL**, recreating and elevating an 8-scene Apple OS & Instagram UI music edit with **Go Youn-jung** (2025–2026) and official **Taylor Swift *1989 (Deluxe)*** artwork.

Includes a reusable Antigravity agent skill in **[`.agents/skills/apple-motion-edit/`](.agents/skills/apple-motion-edit/SKILL.md)** so you can replicate this workflow for any song, model, or brand in one prompt.

## Highlights

- **iOS 18 Lock Screen Depth Effect** (`Thursday 24 December` + neural subject cutouts behind `13:18`) → single 180° 3D flip to *1989 (Deluxe)* → **Magic-Move morph** straight into Apple Music Lyrics
- **Three.js WebGL Fluid Mesh Shader** + word-by-word glowing karaoke lyrics
- **Apple Music Dark-Mode Playlist** with circular WebGL optical bokeh & beat-synced track morphing
- **Swiss Brutalist Editorial Pill & Arrow Grid** with velocity-matched horizontal whip-slide entry
- **Architectural Cutting Mat Polaroid Collage** with crimson animated **`lovers`** highlight sweep
- **3D Orbital Radial Photo Wheel → macOS Sequoia Photo Booth** with counter-rotated upright portraits, active-wedge beat pop, live 6-thumb filmstrip tray & interactive cursor shutter flash
- **Authentic Dark-Mode Instagram macOS Window** with 3-panel Z-depth parallax triptych & 180° center flip → zero-bleed 3D zoom-through desaturation
- **Leica Monochrome Shutter-Drag Finale** + clean editorial footer + **100% static `dreemotion` watermark** seamless loop

## Quick Start

```bash
npm install --legacy-peer-deps
```

### Live Interactive Motion Studio
```bash
npm run studio
```
Edit photos, lyrics, track metadata, date, handle, accent color, or watermark live from the Remotion Studio props panel (powered by `src/config.ts`).

### Render 4K 60fps Master Videos
- **4:3 Cinema 4K (2880×2160 @ 60fps):**
  ```bash
  npm run build:4k
  ```
- **16:9 Widescreen 4K (3840×2160 @ 60fps):**
  ```bash
  npm run build:4k-16x9
  ```
- **9:16 Vertical Reels / TikTok 4K (2160×3840 @ 60fps):**
  ```bash
  npm run build:4k-9x16
  ```
- **Fast 1080p Preview:**
  ```bash
  npm run build:preview
  ```

## Bundled Agent Skill

This repository ships with `.agents/skills/apple-motion-edit/SKILL.md`, `references/scene-choreography.md`, and Python helpers (`scripts/generate_cutouts.py`, `scripts/extract_audio_beats.py`) so Antigravity automatically discovers and applies this 4K motion-design workflow whenever you work in this repo.
