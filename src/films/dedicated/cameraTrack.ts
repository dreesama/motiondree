import { Easing, interpolateColors } from "remotion";
import { WORLD_CELL } from "./config";

export interface WorldCameraPose {
  x: number;    // World X looked at (logical px)
  y: number;    // World Y looked at (logical px)
  zoom: number; // Optical camera magnification
  rx: number;   // Gentle physical 3D Pitch inertia (deg)
  ry: number;   // Gentle physical 3D Yaw inertia (deg)
  rz: number;   // Ultra-calm Steadicam roll (deg)
}

/**
 * C2-continuous Quintic Smootherstep (0 velocity AND 0 acceleration at both endpoints!)
 * Blended subtly with a luxury sine-cubic ease for an effortless, weighty Apple commercial glide:
 * ZERO jerky snaps, ZERO dead-stops, ZERO robotic twitchiness.
 */
function smootherstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * c * (c * (c * 6 - 15) + 10);
}

const LUXURY_GLIDE = Easing.bezier(0.55, 0.0, 0.45, 1.0);

function silkStep(frame: number, start: number, end: number): number {
  if (frame <= start) return 0;
  if (frame >= end) return 1;
  const u = (frame - start) / (end - start);
  // 50/50 blend of C2 quintic smootherstep + silky cubic ease -> liquid feather-soft starts & landings!
  return 0.5 * smootherstep(u) + 0.5 * LUXURY_GLIDE(u);
}

/**
 * Smooth raised-cosine bell curve: 0 outside [start, end], smoothly peaking at 1.0
 * at `peakFrac` inside [start, end] with ZERO velocity or acceleration kinks!
 */
function smoothBell(
  frame: number,
  start: number,
  end: number,
  peakFrac = 0.5
): number {
  if (frame <= start || frame >= end) return 0;
  const u = (frame - start) / (end - start);
  if (u <= peakFrac) {
    const a = u / Math.max(0.001, peakFrac);
    return 0.5 - 0.5 * Math.cos(Math.PI * a);
  }
  const b = (1 - u) / Math.max(0.001, 1 - peakFrac);
  return 0.5 - 0.5 * Math.cos(Math.PI * b);
}

/**
 * All 9 spatial transitions across the continuous 10-screen Apple glass world.
 * Each transition is a lush, unhurried 40-frame (~0.67s) silk glide with matching
 * gentle camera pull-back breath and velocity-derived physical tilt inertia.
 */
const TRANSITIONS = [
  { start: 102, end: 142, dx: 0,          dy: WORLD_CELL }, // T1: S1 FaceTime -> S2 Voice Memos (DOWN)
  { start: 220, end: 260, dx: WORLD_CELL, dy: 0          }, // T2: S2 Voice Memos -> S3 Apple Maps (RIGHT)
  { start: 364, end: 404, dx: WORLD_CELL, dy: 0          }, // T3: S3 Apple Maps -> S4 Driving Speed (RIGHT)
  { start: 476, end: 516, dx: 0,          dy: WORLD_CELL }, // T4: S4 Driving -> S5 Contacts (DOWN)
  { start: 596, end: 636, dx: 0,          dy: WORLD_CELL }, // T5: S5 Contacts -> S6 Calendar (DOWN)
  { start: 718, end: 758, dx: WORLD_CELL, dy: 0          }, // T6: S6 Calendar -> S7 Apple Notes (RIGHT)
  { start: 850, end: 890, dx: 0,          dy: WORLD_CELL }, // T7: S7 Notes -> S8 Audio Message (DOWN)
  { start: 990, end: 1030, dx: WORLD_CELL, dy: 0         }, // T8: S8 Audio Msg -> S9 Spinning Vinyl (RIGHT)
  { start: 1104, end: 1144, dx: WORLD_CELL, dy: 0        }, // T9: S9 Vinyl -> S10 For You Finale (RIGHT)
] as const;

/**
 * Emotional within-scene camera arcs (smooth raised-cosine swells — NEVER dead-stopping or slamming!):
 * Each scene gently pushes in to its emotional lyric focal point while keeping headers, timestamps,
 * and lyrics strictly inside the +-578 logical fisheye safe zone, then releases gracefully into the next glide.
 */
const SCENE_ARCS = [
  // S1 FaceTime: calm intimate breath toward Baek Song-min's portrait
  { start: 0,    end: 116,  peak: 0.58, zoomAdd: 0.11, ox: 0,   oy: 10  },
  // S2 Voice Memos: balanced push onto "Don't act like / you don't know" keeping New Recording + timer framed
  { start: 126,  end: 234,  peak: 0.60, zoomAdd: 0.16, ox: 0,   oy: 30  },
  // S3 Apple Maps: calm cinema glide following the glowing cyan route & heart pin
  { start: 244,  end: 380,  peak: 0.56, zoomAdd: 0.13, ox: 8,   oy: 10  },
  // S4 Driving Speedometer: controlled push onto "Life out of control" keeping Driving & Focus unclipped
  { start: 388,  end: 492,  peak: 0.50, zoomAdd: 0.17, ox: 0,   oy: 8   },
  // S4b gentle downward drift toward Focus pill as speedometer peaks at 120 km/h
  { start: 444,  end: 498,  peak: 0.58, zoomAdd: 0.00, ox: 0,   oy: 16  },
  // S5 Contacts: tender, confident slow push on portrait + "She became a victim"
  { start: 500,  end: 612,  peak: 0.58, zoomAdd: 0.16, ox: -6,  oy: 0   },
  // S6 Calendar: graceful push into "to my busy / schedule" keeping Calendar, S 20..F 25 & 8:00..12:00 visible
  { start: 620,  end: 734,  peak: 0.62, zoomAdd: 0.14, ox: 6,   oy: 22  },
  // S7 Apple Notes: poetic cinema rack-in toward "fair" keeping < Notes and "And I know" inside frame
  { start: 742,  end: 866,  peak: 0.72, zoomAdd: 0.17, ox: 18,  oy: 12  },
  // S8 Audio Message: smooth glide toward "care" & Send while keeping < Audio Message & bubble borders clean
  { start: 874,  end: 1006, peak: 0.62, zoomAdd: 0.14, ox: 16,  oy: 16  },
  // S9 Spinning Vinyl: hypnotic smooth swell into spinning 12" disc & "This one's dedicated"
  { start: 1014, end: 1120, peak: 0.56, zoomAdd: 0.14, ox: 0,   oy: 0   },
] as const;

function evalPositionAndZoom(frame: number): { x: number; y: number; zoom: number } {
  let x = 0;
  let y = 0;
  let zoom = 0.93;

  // 1. Sum all 9 ultra-silky spatial glides (zero stops, C2 continuous velocity!)
  for (const tr of TRANSITIONS) {
    const p = silkStep(frame, tr.start, tr.end);
    x += tr.dx * p;
    y += tr.dy * p;

    // Gentle optical crane pull-back breath spanning across each transition (never violent!)
    const breath = smoothBell(frame, tr.start - 14, tr.end + 14, 0.5);
    zoom -= 0.09 * breath;
  }

  // 2. Superimpose smooth raised-cosine emotional scene pushes & focal offsets
  for (const arc of SCENE_ARCS) {
    const b = smoothBell(frame, arc.start, arc.end, arc.peak);
    zoom += arc.zoomAdd * b;
    x += arc.ox * b;
    y += arc.oy * b;
  }

  // 3. S10 "For You" Finale: unhurried, deeply emotional slow push-in right to 21.00s
  const finalePush = silkStep(frame, 1132, 1260);
  zoom += 0.12 * finalePush;
  y += 8 * finalePush;

  return { x, y, zoom };
}

/**
 * Senior-Director Continuous Physics Camera Rig:
 * - Zero piecewise dead-stops or snappy pops
 * - 3D pitch/yaw derived purely from smooth physical camera inertia (max +-2.0 deg -> regal, weighted, never creepy!)
 * - Ultra-gentle Steadicam breathing
 */
export function getCameraPose(frame: number): WorldCameraPose {
  const now = evalPositionAndZoom(frame);
  const prev = evalPositionAndZoom(Math.max(0, frame - 2));
  const next = evalPositionAndZoom(Math.min(1260, frame + 2));

  // Smooth instantaneous world velocity (px per frame)
  const vx = (next.x - prev.x) * 0.25;
  const vy = (next.y - prev.y) * 0.25;

  // Pure physical gimbal inertia: slight weighted lean ONLY while gliding, settles calmly to ~0deg on holds!
  const inertiaRy = Math.max(-2.0, Math.min(2.0, vx * 0.042));
  const inertiaRx = Math.max(-2.0, Math.min(2.0, -vy * 0.042));

  // Ultra-subtle, slow Steadicam organic warmth (imperceptible as wobble, deeply felt as life!)
  const floatX = Math.sin(frame * 0.019) * 3.0;
  const floatY = Math.cos(frame * 0.016) * 2.4;
  const floatRz = Math.sin(frame * 0.014) * 0.55;

  return {
    x: now.x + floatX,
    y: now.y + floatY,
    zoom: now.zoom,
    rx: inertiaRx,
    ry: inertiaRy,
    rz: floatRz,
  };
}

/**
 * Refined 180-degree Cinema Shutter Directional Motion Blur:
 * - 0.0px during every emotional hold (100% crisp 4K!)
 * - Silky, natural 0 -> ~10.5px -> 0 streak blur ONLY across the smooth peak of each 38-frame glide
 *   so cards remain legible & dreamlike as they float past each other!
 */
export function getDirectionalMotionBlur(frame: number): { bx: number; by: number } {
  const now = evalPositionAndZoom(frame);
  const prev = evalPositionAndZoom(Math.max(0, frame - 1));
  const next = evalPositionAndZoom(Math.min(1260, frame + 1));

  const vx = Math.abs(((next.x - prev.x) * 0.5) * now.zoom);
  const vy = Math.abs(((next.y - prev.y) * 0.5) * now.zoom);

  // Smooth quadratic cinema-shutter ramp: 0.0 below 12 px/frame, silky 0 -> 5.0px ONLY across peak glide
  const ramp = (v: number) => {
    const t = Math.max(0, Math.min(1, (v - 12) / 45));
    return Math.pow(t, 1.45) * 5.0;
  };
  return { bx: ramp(vx), by: ramp(vy) };
}

/**
 * Continuous world-ambient color palette synced 1:1 with the 9 silk 40-frame glide windows!
 * Holds each app's pure rich tone cleanly, then dissolves like silk during the glide.
 */
const PALETTES = [
  { top: "#823C56", mid: "#542136", bot: "#260D18" }, // S1 FaceTime: warm plum rose
  { top: "#862040", mid: "#531328", bot: "#240711" }, // S2 Voice Memos: deep crimson wine
  { top: "#1E5F7B", mid: "#123C54", bot: "#091F2E" }, // S3 Apple Maps: deep ocean teal
  { top: "#1D4C84", mid: "#112C54", bot: "#081229" }, // S4 Driving Speed: deep midnight cobalt
  { top: "#8A4D63", mid: "#5E2E42", bot: "#2C131E" }, // S5 Contacts: warm dusty mauve rose
  { top: "#862F50", mid: "#561D35", bot: "#250B18" }, // S6 Calendar: rich berry plum
  { top: "#8A7263", mid: "#5B4A41", bot: "#2A211D" }, // S7 Notes: warm late-night sepia mocha
  { top: "#325A98", mid: "#1D3868", bot: "#0C1935" }, // S8 Audio Message: twilight sapphire blue
  { top: "#9B2A47", mid: "#63172D", bot: "#290913" }, // S9 Spinning Vinyl: deep ruby cherry
  { top: "#8F3955", mid: "#5E2139", bot: "#260B17" }, // S10 For You Finale: warm romantic rose-burgundy
];

export function getContinuousMoodColors(frame: number): {
  top: string;
  mid: string;
  bottom: string;
} {
  // Smooth continuous index 0.0 -> 9.0 driven by the exact same silkStep transitions!
  let idx = 0;
  for (const tr of TRANSITIONS) {
    idx += silkStep(frame, tr.start, tr.end);
  }
  const i0 = Math.max(0, Math.min(PALETTES.length - 1, Math.floor(idx)));
  const i1 = Math.max(0, Math.min(PALETTES.length - 1, i0 + 1));
  const frac = idx - i0;

  return {
    top: interpolateColors(frac, [0, 1], [PALETTES[i0].top, PALETTES[i1].top]),
    mid: interpolateColors(frac, [0, 1], [PALETTES[i0].mid, PALETTES[i1].mid]),
    bottom: interpolateColors(frac, [0, 1], [PALETTES[i0].bot, PALETTES[i1].bot]),
  };
}
