# Motion Studio Director Rules (`dreemotion`)

1. **Always Plan First**: Before building a new motion video, new style, or major creative redesign, produce an `implementation_plan.md` covering concept, music, scene timing, 3D/shader architecture, and verification stills, and wait for user approval before editing code.
2. **Never Overwrite Previous Renders**: Save every master render to a versioned or concept-specific filename (e.g., `out/<project>-v1.mp4`, `<project>-4k-v2.mp4`) so prior versions are never lost on disk.
3. **Photo Curation Gate**: When sourcing subject/model photography from the web, present a numbered visual contact sheet first (filtered for lookalikes, low-res, and watermarks) so the user can approve or blend picks before final rendering.
4. **Watermark & Footer Discipline**:
   - Default brand watermark is `dreemotion` — always **100% static** (no zoom, scale, or tracking drift) with a clean opacity fade-in/out on a seamless loop.
   - Never inject unsolicited technical spec labels (`Spatial Audio`, `4K UHD 60fps`, `Crafted in...`) into editorial footers; keep footers minimal (`Track / Artist × Subject / dreemotion · Date`).
5. **Visual Still QA Before Full 4K Encode**: Always run `npx tsc --noEmit` and visually inspect low-scale verification stills of every key beat and transition midpoint before launching a full 4K 60fps render.
