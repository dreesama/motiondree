---
name: apple-motion-edit
description: >-
  Build 4K 60fps Apple OS & social-UI kinetic motion edits using Remotion, React,
  and Three.js WebGL. Use when recreating or creating high-craft music-synced UI
  edits featuring iOS 18 Lock Screen Depth Effects, Apple Music live synced lyrics
  with fluid mesh gradients, Magic-Move album morphs, Swiss brutalist pill grids,
  Polaroid cutting-mat collages, 3D orbital radial photo wheels, macOS Sequoia
  Photo Booth & Instagram dark-mode windows, Leica monochrome shutter-drag
  finales, and seamless looping watermark outros.
---

# Apple Motion Edit — 4K 60fps Kinetic Studio Playbook

Build cinema-grade, customizable **4K 60fps** music-synced UI motion edits in **Remotion + React + Three.js WebGL** with native vector scaling (`S = min(width/1440, height/1080)`), neural iOS Depth Effect cutouts, velocity-matched transitions, and mandatory frame-by-frame visual QA before master export.

## Core Architecture Rules

1. **Resolution-Independent Native 4K Vector Scaling**: Design in a `1440×1080` logical coordinate space and multiply every font size, radius, blur, and shadow by `S = Math.min(width / 1440, height / 1080)`. Never bitmap-upscale 1080p renders to 4K.
2. **Single Zod-Validated Config (`src/config.ts`)**: Expose every photo slot, lyric line, track title, date, handle, accent color, and watermark as schema-typed Remotion props so the user can customize everything live in Remotion Studio (`npm run studio`) or via one file.
3. **Versioned Master Outputs**: Never overwrite an earlier `.mp4` render in place; write each iteration to a distinct versioned filename (e.g., `<concept>-4k-v1.mp4`, `<concept>-4k-v2.mp4`).
4. **Zero Hard-Cut Slop — Overlapping Velocity-Matched Transitions**:
   - Overlap adjacent `<Sequence>` blocks by `XOVER = 14` frames (`@ 60fps`).
   - Match exit and entry camera vectors: Magic-Move coordinate locks (never flip a card back unnecessarily), continuous horizontal whip-slides, or 3D aperture zoom-throughs with progressive desaturation.
   - Never apply muddy crossfades over mismatched motion vectors or hard vertical dives that expose desktop backgrounds.
5. **Authentic Branding & Real Artwork**:
   - Fetch official `1400x1400bb.jpg` album artwork and crisp 30s studio previews (`previewUrl`) via the Apple iTunes Search API when sourcing trendy tracks.
   - Compute real FFT bass/onset timestamps (`beatMap.ts`) from the soundtrack so camera punches, shader pulses, and cuts lock mathematically to the beat.
   - Match the exact requested platform chrome (iOS 18 frosted glass, Apple Music dark playlist, macOS Sequoia Photo Booth with live filmstrip tray, Instagram dark-mode script header & verified profile row).
   - Keep 3D portrait cards clean and matte-editorial (no cheesy diagonal white glare/sheen sweeps).
6. **Curate Subject Photos First**: When sourcing mock model imagery, blend gorgeous editorial portraits with candid/playful shots, inspect a numbered contact sheet visually to filter out lookalikes, watermarks, or awkward crops, and let the user pick when requested.

## Step-by-Step Production Workflow

### 1. Analyze Reference & Extract Beat Timings
If recreating a reference video, extract high-bitrate audio (`320 kbps` MP3) and a `4 fps` timestamped contact sheet to lock every scene cut and beat accent to exact `60 fps` frame numbers:
- Run [extract_audio_beats.py](./scripts/extract_audio_beats.py) to extract audio and visual scene-diff spikes.

### 2. Generate Neural Depth Cutouts (iOS 18 Lock Screen)
For the iOS Lock Screen **Depth Effect** (clock layered behind the subject's hair/head):
- Run [generate_cutouts.py](./scripts/generate_cutouts.py) using `rembg` (`u2netp` model) on portraits with airy top headroom (`4:5` or `1:1` works best in `4:3` framing so the subject's face sits cleanly above the frosted Now Playing glass while hair overlaps the clock).
- Layer order inside the Lock Screen card: `1) Full portrait` → `2) Top gradient scrim` → `3) Giant clock` → `4) Transparent PNG cutout`.

### 3. Build the 8-Scene Kinetic Blueprint
Implement the scenes and exact choreography documented in [scene-choreography.md](./references/scene-choreography.md):
1. **Lock Screen Depth → Magic-Move Album Flip**: Shrink portrait to centered card → single 180° 3D Y-flip to official album art → glide directly into Scene 2's exact left-column pixel coordinates (no flip back).
2. **Apple Music Synced Lyrics**: Three.js orthographic WebGL fluid mesh shader (`planeGeometry args={[width, height]}` so it fills the full viewport!) + word-by-word glowing karaoke illumination + optical depth blur on inactive lines.
3. **3D Matte Card → Apple Music Playlist**: Clean matte 3D swinging portrait card (no cheesy diagonal sheen) over circular WebGL optical bokeh discs (`THREE.DataTexture` radial alpha) → docks left beside `Liked Songs` with beat-synced track-title morphing.
4. **Swiss Editorial Pill & Arrow Grid**: Velocity-matched horizontal whip-slide entry → split portrait + brutalist capsule pills with auto-scaled typography and dynamic 2-pill/3-pill bottom row so words never overflow or overlap.
5. **Architectural Cutting Mat Polaroids**: Emerald drafting grid + ramped negative pulse + fanned Polaroids + slamming center lyric Polaroid with animated crimson pill highlight sweep on key lyric word + floating iOS Story glass chrome.
6. **3D Orbital Radial Wheel → macOS Photo Booth**: SVG annular-sector photo wheel with counter-rotated upright faces (`rotate(-wheelRot)`), 3D orbital tilt, active-wedge outward pop, masked split typography → 3D pullback into macOS Sequoia Photo Booth featuring a live 6-thumb filmstrip tray and cursor-clicked shutter flash.
7. **macOS Desktop Pan → Authentic Instagram UI**: Continuous desktop pan into dark-mode Instagram (`Grand Hotel` script wordmark, full nav rail, verified badge, 3-panel Z-depth parallax triptych with a 4th unique photo on the 180° center flip, frosted action popover) → 3D aperture zoom-through desaturating directly into Scene 8.
8. **Leica Monochrome Finale + Static Seamless-Loop Outro**: Catch forward zoom momentum into high-contrast B&W portraits with subtle directional shutter-drag + clean minimalist lower-left editorial footer → Cycle 1 Apple 12-spoke spinner beat → Cycle 2 static centered watermark fading cleanly to `#050608` (matching Frame 0's fade-in + audio fade in/out for a 100% seamless loop).

### 4. Mandatory Visual QA Protocol (Before 4K Render)
Never render a 2,400+ frame 4K video blind:
1. Run `npx tsc --noEmit` to verify zero type errors.
2. Render `--scale=0.4` JPEG stills across every key beat and transition midpoint using `npx remotion still`.
3. Visually inspect every still for:
   - Face framing above frosted widgets & clean `13:18` Depth Effect overlap
   - Full-bleed Three.js WebGL shader sizing (never a tiny centered square)
   - Circular (not square) WebGL bokeh particles
   - Zero text overlap on Swiss pills or Polaroid highlights
   - Distinct photos across adjacent triptych panels & upright faces on the radial wheel
   - Clean footer typography and static outro alignment
4. Fix every spotted flaw and re-verify before full encoding.

### 5. Render 4K 60fps Master & Verify Streams
Render with hardware ANGLE WebGL and visually lossless H.264:
```bash
npx remotion render src/index.ts AppleMotion4x3 ../output-4k.mp4 \
  --codec=h264 --crf=16 --pixel-format=yuv420p --gl=angle --concurrency=4
```
Verify output resolution (`2880x2160` / `3840x2160` / `2160x3840`), `60 fps`, bitrate, and AAC audio stream with `ffmpeg -i`.
