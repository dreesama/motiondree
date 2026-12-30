---
description: Creative direction, versioning, and quality guardrails for dreemotion 4K 60fps Apple Motion Studio projects.
---

# dreemotion Studio Guardrails

## Brand & Outro Standards
- **Watermark**: Use `dreemotion` as either a 100% static outro card OR **camouflaged naturally inside native Apple UI metadata** (e.g., Apple Maps street name, macOS menu bar badge, Polaroid border micro-EXIF) whenever the user asks for a clean no-outro / camouflaged-watermark edit.
- **Seamless Loop**: Either fade cleanly to deep cinema black OR morph the final scene's Apple Liquid Silk canvas palette directly into Scene 1 Frame 0's palette with gentle audio fade-in/out for an invisible infinite loop.
- **Editorial Footers**: Only include minimal lower-left footers when requested; omit completely when the user asks for a clean/footerless edit. Never add cluttered technical badges like "Spatial Audio" or "4K UHD 60fps".

## Visual Craft & Motion Standards
- **Exact Audio Waveform Lyric Sync**: Always decode the actual audio file (`ffmpeg` + RMS energy / vocal onset check) BEFORE authoring scene timelines and lyric cues so every visual phrase lands 1:1 on the true sung words and energy peaks.
- **Framed Portraits & Authentic Apple Backdrops**: Keep subject photos framed inside tactile Polaroid or iOS 26 Liquid Glass containers (never raw full-bleed faces when requested) over real Three.js Apple Liquid Silk / 3D Apple Maps worlds — never generic muddy CSS gradients.
- **Official Album Art Only**: Always fetch and display official high-resolution album artwork (e.g., via Apple iTunes Search API `1400x1400bb.jpg`) in music widgets and players — never substitute the mock model's face on album covers.
- **No Cheesy Sheen Sweeps**: Keep portrait cards clean and matte-editorial; do not add diagonal white specular sheen animations over faces.
- **Magic-Move & Velocity-Matched Transitions**: Never flip an album back to a portrait before entering Apple Music, and never use muddy fades or desktop-exposing vertical dives between scenes. Overlap scenes (`XOVER = 14` frames @ 60fps) with matched 3D camera vectors.
- **Zero Text Overlap**: Auto-scale or dynamically size pill/editorial typography and verify every lyric beat with rendered stills.
- **Authentic Platform UI**: When referencing Instagram or Apple OS apps, use authentic typography, iconography, and layout chrome rather than generic placeholders.

## Asset Curation & Non-Destructive Rendering
- **Curate & Confirm Photos**: When introducing a new photo set, prefer high-resolution, clean editorial portraits (or present a numbered visual picker sheet when sourcing new eras/moods).
- **Never Overwrite Previous Masters**: Always version rendered `.mp4` outputs (e.g., `loml-4k-v1.mp4`, `loml-4k-v2.mp4`) or archive the prior file before re-rendering.
- **Mandatory Still QA**: Always run `npx tsc --noEmit` and visually inspect rendered stills across every key beat and transition before starting a full 4K 60fps encode.
