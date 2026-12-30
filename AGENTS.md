---
description: Creative direction, versioning, and quality guardrails for dreemotion 4K 60fps Apple Motion Studio projects.
---

# dreemotion Studio Guardrails

## Brand & Outro Standards
- **Watermark**: Always use `dreemotion` as the closing outro watermark unless explicitly overridden. Keep it **100% static** (clean opacity fade in/out only — zero zooming, scaling, or tracking drift).
- **Seamless Loop**: Always fade the outro cleanly to deep cinema black (`#050608`) and ramp audio in/out gently at the boundaries so the video loops seamlessly back to `00:00`.
- **Editorial Footers**: Keep lower-left cinema footers ultra-minimal (`<Track Title> / <Artist> × <Model> / dreemotion • <Date>`). Never add cluttered technical badges like "Spatial Audio" or "4K UHD 60fps" to the video frame.

## Visual Craft & Motion Standards
- **Official Album Art Only**: Always fetch and display official high-resolution album artwork (e.g., via Apple iTunes Search API `1400x1400bb.jpg`) in music widgets and players — never substitute the mock model's face on album covers.
- **No Cheesy Sheen Sweeps**: Keep portrait cards clean and matte-editorial; do not add diagonal white specular sheen animations over faces.
- **Magic-Move & Velocity-Matched Transitions**: Never flip an album back to a portrait before entering Apple Music, and never use muddy fades or desktop-exposing vertical dives between scenes. Overlap scenes (`XOVER = 14` frames @ 60fps) with matched 3D camera vectors.
- **Zero Text Overlap**: Auto-scale or dynamically size pill/editorial typography and verify every lyric beat with rendered stills.
- **Authentic Platform UI**: When referencing Instagram or Apple OS apps, use authentic typography, iconography, and layout chrome rather than generic placeholders.

## Asset Curation & Non-Destructive Rendering
- **Curate & Confirm Photos**: When introducing a new photo set, prefer high-resolution, clean editorial portraits (or present a numbered visual picker sheet when sourcing new eras/moods).
- **Never Overwrite Previous Masters**: Always version rendered `.mp4` outputs (e.g., `loml-4k-v1.mp4`, `loml-4k-v2.mp4`) or archive the prior file before re-rendering.
- **Mandatory Still QA**: Always run `npx tsc --noEmit` and visually inspect rendered stills across every key beat and transition before starting a full 4K 60fps encode.
