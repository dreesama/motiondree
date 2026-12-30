import { Easing, interpolate, interpolateColors } from "remotion";
import { WORLD_POSITIONS } from "./config";

export interface WorldCameraPose {
  x: number;    // World X looked at (logical px)
  y: number;    // World Y looked at (logical px)
  zoom: number; // Optical camera magnification
  rx: number;   // 3D Pitch (deg)
  ry: number;   // 3D Yaw (deg)
  rz: number;   // 3D Dutch Roll (deg)
}

interface CameraKeyframe extends WorldCameraPose {
  f: number; // 60fps global frame
  ease?: (t: number) => number; // Easing used TO arrive at this keyframe from the previous one
}

// Authentic After Effects Speed-Graph curves
const GLIDE = Easing.bezier(0.37, 0.0, 0.63, 1.0);      // Smooth emotional breathing within a scene
const PUSH_IN = Easing.bezier(0.25, 0.08, 0.25, 1.0);   // Dramatic emotional zoom surge
const PULL_OUT = Easing.bezier(0.45, 0.0, 0.55, 1.0);   // Pre-whip spatial pull-back
const WHIP = Easing.bezier(0.76, 0.0, 0.22, 1.0);       // High-velocity AE camera whip-pan
const LAND = Easing.bezier(0.16, 1.0, 0.30, 1.0);       // Silky zero-jerk whip landing

const P = WORLD_POSITIONS;

/**
 * Exact frame-by-frame 3D camera choreography reverse-engineered from 15fps transition strips
 * and 4fps timeline frames of the reference edit.
 *
 * Notice the signature emotional cadence:
 *  - Intimate zoom-ins & gentle 3D sway while lyrics illuminate
 *  - Dramatic push-ins on S2 (Voice Memos), S4 (Life out of control), S6 (Calendar),
 *    S7 (tracking right onto "fair" as yellow underline draws), S8 (tracking to blue ↑ Send),
 *    and S9 (Spinning Vinyl)
 *  - Pre-transition pull-back -> high-velocity whip-pan (horizontal or vertical) -> soft landing
 */
const KEYFRAMES: CameraKeyframe[] = [
  // ── S1: FaceTime Audio (0.00s -> 1.85s) ──
  { f: 0,    x: P.s1.x,       y: P.s1.y - 6,   zoom: 1.00, rx:  2.2, ry: -3.2, rz: -1.4 },
  { f: 56,   x: P.s1.x + 4,   y: P.s1.y + 8,   zoom: 1.15, rx:  1.2, ry:  2.0, rz:  1.1, ease: GLIDE },
  { f: 102,  x: P.s1.x,       y: P.s1.y + 12,  zoom: 1.14, rx:  0.6, ry:  2.6, rz:  1.4, ease: GLIDE },

  // ── T1: Pull back & Whip DOWN (S1 -> S2) ──
  { f: 112,  x: P.s1.x,       y: P.s1.y + 42,  zoom: 0.86, rx:  5.5, ry:  0.0, rz:  0.4, ease: PULL_OUT },
  { f: 130,  x: P.s2.x,       y: P.s2.y - 52,  zoom: 0.88, rx: -5.5, ry: -1.5, rz: -1.2, ease: WHIP },
  { f: 140,  x: P.s2.x,       y: P.s2.y - 24,  zoom: 0.98, rx: -1.4, ry: -2.6, rz: -1.3, ease: LAND },

  // ── S2: Voice Memos (2.33s -> 3.65s) — dramatic zoom & pan down onto lyrics + Red Stop ──
  { f: 170,  x: P.s2.x - 16,  y: P.s2.y + 30,  zoom: 1.44, rx:  2.4, ry:  3.4, rz:  1.6, ease: PUSH_IN },
  { f: 208,  x: P.s2.x + 28,  y: P.s2.y + 148, zoom: 1.54, rx:  3.2, ry: -2.4, rz:  2.1, ease: GLIDE },

  // ── T2: Pull back & Whip RIGHT (S2 -> S3) ──
  { f: 224,  x: P.s2.x + 24,  y: P.s2.y + 16,  zoom: 0.82, rx:  0.0, ry: -5.8, rz: -0.6, ease: PULL_OUT },
  { f: 244,  x: P.s3.x - 42,  y: P.s3.y,       zoom: 0.86, rx:  1.2, ry:  5.8, rz:  1.0, ease: WHIP },
  { f: 256,  x: P.s3.x,       y: P.s3.y,       zoom: 0.97, rx:  2.0, ry:  2.4, rz: -0.9, ease: LAND },

  // ── S3: Apple Maps Directions (4.26s -> 6.10s) ──
  { f: 314,  x: P.s3.x - 10,  y: P.s3.y + 12,  zoom: 1.13, rx:  3.2, ry: -2.2, rz:  0.9, ease: GLIDE },
  { f: 362,  x: P.s3.x + 14,  y: P.s3.y + 8,   zoom: 1.17, rx:  2.2, ry: -3.2, rz:  1.3, ease: GLIDE },

  // ── T3: Pull back & Whip RIGHT (S3 -> S4) ──
  { f: 376,  x: P.s3.x + 48,  y: P.s3.y,       zoom: 0.82, rx:  0.0, ry: -5.8, rz: -0.8, ease: PULL_OUT },
  { f: 396,  x: P.s4.x - 42,  y: P.s4.y,       zoom: 0.86, rx: -1.0, ry:  5.8, rz:  1.0, ease: WHIP },
  { f: 407,  x: P.s4.x,       y: P.s4.y,       zoom: 0.95, rx: -1.4, ry:  2.0, rz: -0.8, ease: LAND },

  // ── S4: Driving Speedometer (6.78s -> 8.05s) — massive surge on "Life out of control", pan down to Focus ──
  { f: 452,  x: P.s4.x,       y: P.s4.y - 6,   zoom: 1.60, rx:  3.0, ry: -2.8, rz:  1.7, ease: PUSH_IN },
  { f: 474,  x: P.s4.x,       y: P.s4.y + 130, zoom: 1.28, rx:  2.2, ry:  2.0, rz: -0.5, ease: GLIDE },

  // ── T4: Pull back & Whip DOWN (S4 -> S5) ──
  { f: 486,  x: P.s4.x,       y: P.s4.y + 100, zoom: 0.83, rx:  6.0, ry:  0.0, rz:  0.4, ease: PULL_OUT },
  { f: 504,  x: P.s5.x,       y: P.s5.y - 48,  zoom: 0.86, rx: -5.5, ry: -1.2, rz: -0.9, ease: WHIP },
  { f: 515,  x: P.s5.x,       y: P.s5.y,       zoom: 0.93, rx: -1.0, ry: -2.4, rz: -1.0, ease: LAND },

  // ── S5: Contacts Card (8.58s -> 9.95s) — intimate push onto portrait & "She became a victim" ──
  { f: 562,  x: P.s5.x - 10,  y: P.s5.y - 4,   zoom: 1.16, rx:  2.0, ry:  2.4, rz:  1.1, ease: GLIDE },
  { f: 594,  x: P.s5.x + 8,   y: P.s5.y + 4,   zoom: 1.22, rx:  1.8, ry:  2.8, rz:  1.4, ease: GLIDE },

  // ── T5: Pull back & Whip DOWN (S5 -> S6) ──
  { f: 606,  x: P.s5.x,       y: P.s5.y + 38,  zoom: 0.83, rx:  5.8, ry:  0.0, rz:  0.4, ease: PULL_OUT },
  { f: 624,  x: P.s6.x,       y: P.s6.y - 48,  zoom: 0.86, rx: -5.5, ry:  1.0, rz: -0.8, ease: WHIP },
  { f: 635,  x: P.s6.x,       y: P.s6.y,       zoom: 0.92, rx: -1.4, ry:  2.0, rz: -1.0, ease: LAND },

  // ── S6: Calendar Schedule (10.58s -> 11.98s) — deep push into "to my busy / schedule" ──
  { f: 684,  x: P.s6.x + 32,  y: P.s6.y + 48,  zoom: 1.38, rx:  2.4, ry: -3.0, rz:  1.3, ease: PUSH_IN },
  { f: 716,  x: P.s6.x + 48,  y: P.s6.y + 108, zoom: 1.48, rx:  3.0, ry: -3.6, rz:  1.7, ease: GLIDE },

  // ── T6: Pull back & Whip RIGHT (S6 -> S7) ──
  { f: 729,  x: P.s6.x + 30,  y: P.s6.y + 20,  zoom: 0.82, rx:  0.0, ry: -5.8, rz: -0.6, ease: PULL_OUT },
  { f: 746,  x: P.s7.x - 46,  y: P.s7.y,       zoom: 0.86, rx:  1.2, ry:  5.8, rz:  0.9, ease: WHIP },
  { f: 756,  x: P.s7.x - 16,  y: P.s7.y,       zoom: 0.96, rx:  1.5, ry:  2.4, rz: -0.9, ease: LAND },

  // ── S7: Apple Notes (12.60s -> 14.20s) — emotional track RIGHT & ZOOM onto "fair" underline! ──
  { f: 794,  x: P.s7.x - 42,  y: P.s7.y + 4,   zoom: 1.28, rx:  2.0, ry: -1.4, rz:  0.8, ease: PUSH_IN },
  { f: 838,  x: P.s7.x + 54,  y: P.s7.y + 22,  zoom: 1.56, rx:  3.0, ry: -3.2, rz:  1.6, ease: PUSH_IN },
  { f: 850,  x: P.s7.x + 48,  y: P.s7.y + 22,  zoom: 1.50, rx:  2.6, ry: -2.8, rz:  1.4, ease: GLIDE },

  // ── T7: Pull back revealing full Note + toolbar, then Whip DOWN (S7 -> S8) ──
  { f: 863,  x: P.s7.x + 16,  y: P.s7.y + 38,  zoom: 0.86, rx:  5.5, ry:  0.0, rz:  0.4, ease: PULL_OUT },
  { f: 879,  x: P.s8.x,       y: P.s8.y - 48,  zoom: 0.86, rx: -5.5, ry: -1.2, rz: -0.8, ease: WHIP },
  { f: 890,  x: P.s8.x,       y: P.s8.y,       zoom: 0.95, rx: -1.4, ry: -2.2, rz: -0.9, ease: LAND },

  // ── S8: Audio Message (14.83s -> 16.50s) — track down-right to glowing blue ↑ Send button ──
  { f: 938,  x: P.s8.x + 28,  y: P.s8.y + 32,  zoom: 1.32, rx:  2.2, ry:  2.6, rz:  1.2, ease: PUSH_IN },
  { f: 984,  x: P.s8.x + 115, y: P.s8.y + 92,  zoom: 1.44, rx:  3.4, ry:  3.8, rz:  2.0, ease: GLIDE },

  // ── T8: Pull back & Whip RIGHT (S8 -> S9) ──
  { f: 1000, x: P.s8.x + 42,  y: P.s8.y + 12,  zoom: 0.82, rx:  0.0, ry: -5.8, rz: -0.7, ease: PULL_OUT },
  { f: 1018, x: P.s9.x - 46,  y: P.s9.y,       zoom: 0.86, rx: -0.8, ry:  5.8, rz:  1.0, ease: WHIP },
  { f: 1029, x: P.s9.x,       y: P.s9.y,       zoom: 0.93, rx: -1.0, ry:  2.4, rz: -1.0, ease: LAND },

  // ── S9: Spinning 12" Vinyl (17.15s -> 18.40s) — surge deep into spinning record! ──
  { f: 1076, x: P.s9.x,       y: P.s9.y,       zoom: 1.44, rx:  2.8, ry: -3.0, rz:  1.8, ease: PUSH_IN },
  { f: 1098, x: P.s9.x,       y: P.s9.y,       zoom: 1.36, rx:  2.0, ry: -2.0, rz:  1.2, ease: GLIDE },

  // ── T9: Pull back showing full Vinyl disc, then Whip RIGHT (S9 -> S10) ──
  { f: 1114, x: P.s9.x + 32,  y: P.s9.y,       zoom: 0.82, rx:  0.0, ry: -5.8, rz: -0.7, ease: PULL_OUT },
  { f: 1132, x: P.s10.x - 46, y: P.s10.y,      zoom: 0.86, rx:  1.0, ry:  5.8, rz:  1.0, ease: WHIP },
  { f: 1144, x: P.s10.x,      y: P.s10.y,      zoom: 0.95, rx:  1.5, ry:  2.0, rz: -0.8, ease: LAND },

  // ── S10: "For You" Finale (19.06s -> 21.00s) — warm emotional slow push-in ──
  { f: 1205, x: P.s10.x,      y: P.s10.y + 4,  zoom: 1.05, rx:  1.0, ry: -1.2, rz:  0.5, ease: GLIDE },
  { f: 1260, x: P.s10.x,      y: P.s10.y + 8,  zoom: 1.13, rx:  0.5, ry: -2.0, rz:  1.0, ease: GLIDE },
];

function evalRawCamera(frame: number): WorldCameraPose {
  if (frame <= KEYFRAMES[0].f) {
    const k = KEYFRAMES[0];
    return { x: k.x, y: k.y, zoom: k.zoom, rx: k.rx, ry: k.ry, rz: k.rz };
  }
  const last = KEYFRAMES[KEYFRAMES.length - 1];
  if (frame >= last.f) {
    return { x: last.x, y: last.y, zoom: last.zoom, rx: last.rx, ry: last.ry, rz: last.rz };
  }

  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (frame >= a.f && frame <= b.f) {
      const tRaw = (frame - a.f) / Math.max(1, b.f - a.f);
      const t = (b.ease ?? GLIDE)(Math.max(0, Math.min(1, tRaw)));
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        zoom: a.zoom + (b.zoom - a.zoom) * t,
        rx: a.rx + (b.rx - a.rx) * t,
        ry: a.ry + (b.ry - a.ry) * t,
        rz: a.rz + (b.rz - a.rz) * t,
      };
    }
  }
  return { x: last.x, y: last.y, zoom: last.zoom, rx: last.rx, ry: last.ry, rz: last.rz };
}

/**
 * Evaluates the live 3D camera pose + subtle organic handheld breathing (zero robotic stiffness!)
 */
export function getCameraPose(frame: number): WorldCameraPose {
  const base = evalRawCamera(frame);
  const breathX = Math.sin(frame * 0.042) * 3.8;
  const breathY = Math.cos(frame * 0.035) * 3.2;
  const breathRz = Math.sin(frame * 0.029) * 0.45;
  return {
    x: base.x + breathX,
    y: base.y + breathY,
    zoom: base.zoom,
    rx: base.rx,
    ry: base.ry,
    rz: base.rz + breathRz,
  };
}

/**
 * Computes physically accurate directional shutter motion blur from instantaneous
 * screen-space camera velocity (ZERO blur during slow glides -> 100% razor-sharp 4K;
 * silky horizontal/vertical streak blur right across the peak of every whip-pan!).
 */
export function getDirectionalMotionBlur(frame: number): { bx: number; by: number } {
  const now = evalRawCamera(frame);
  const prev = evalRawCamera(Math.max(0, frame - 1));
  const next = evalRawCamera(Math.min(1260, frame + 1));

  // Central difference for symmetric zero-lag shutter blur
  const vx = ((next.x - prev.x) * 0.5) * now.zoom;
  const vy = ((next.y - prev.y) * 0.5) * now.zoom;

  const bx = Math.max(0, Math.min(26, (Math.abs(vx) - 11) * 0.24));
  const by = Math.max(0, Math.min(26, (Math.abs(vy) - 11) * 0.24));
  return { bx, by };
}

/**
 * Continuous world-ambient color palette holding each app's pure rich signature color
 * throughout its full scene duration and morphing ONLY across the exact 20-frame whip-pan!
 */
const MOOD_FRAMES = [
  0,    112,  // S1 FaceTime: warm plum rose (pure hold -> morphs during T1 112..134)
  134,  224,  // S2 Voice Memos: deep crimson wine
  246,  376,  // S3 Apple Maps: deep ocean teal
  398,  486,  // S4 Driving Speed: deep midnight cobalt
  508,  606,  // S5 Contacts: warm dusty mauve rose
  628,  729,  // S6 Calendar: rich berry plum
  750,  863,  // S7 Notes: warm late-night sepia mocha
  884,  1000, // S8 Audio Message: twilight sapphire blue
  1022, 1114, // S9 Spinning Vinyl: deep ruby cherry
  1136, 1260, // S10 For You Finale: warm romantic rose-burgundy
];

const TOP_COLORS = [
  "#823C56", "#823C56",
  "#862040", "#862040",
  "#1E5F7B", "#1E5F7B",
  "#1D4C84", "#1D4C84",
  "#8A4D63", "#8A4D63",
  "#862F50", "#862F50",
  "#8A7263", "#8A7263",
  "#325A98", "#325A98",
  "#9B2A47", "#9B2A47",
  "#8F3955", "#8F3955",
];
const MID_COLORS = [
  "#542136", "#542136",
  "#531328", "#531328",
  "#123C54", "#123C54",
  "#112C54", "#112C54",
  "#5E2E42", "#5E2E42",
  "#561D35", "#561D35",
  "#5B4A41", "#5B4A41",
  "#1D3868", "#1D3868",
  "#63172D", "#63172D",
  "#5E2139", "#5E2139",
];
const BOT_COLORS = [
  "#260D18", "#260D18",
  "#240711", "#240711",
  "#091F2E", "#091F2E",
  "#081229", "#081229",
  "#2C131E", "#2C131E",
  "#250B18", "#250B18",
  "#2A211D", "#2A211D",
  "#0C1935", "#0C1935",
  "#290913", "#290913",
  "#260B17", "#260B17",
];

export function getContinuousMoodColors(frame: number): {
  top: string;
  mid: string;
  bottom: string;
} {
  const f = interpolate(frame, [0, 1260], [0, 1260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return {
    top: interpolateColors(f, MOOD_FRAMES, TOP_COLORS),
    mid: interpolateColors(f, MOOD_FRAMES, MID_COLORS),
    bottom: interpolateColors(f, MOOD_FRAMES, BOT_COLORS),
  };
}
