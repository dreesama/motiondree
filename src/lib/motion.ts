import { Easing, interpolate, spring } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";

// Load ultra-crisp editorial fonts (paired with Apple SF Pro system fallbacks)
const interFont = loadInter("normal", {
  weights: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

const cormorantFont = loadCormorant("italic", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const jakartaFont = loadPlusJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const FONTS = {
  sfDisplay: `-apple-system, BlinkMacSystemFont, "SF Pro Display", ${interFont.fontFamily}, "Helvetica Neue", sans-serif`,
  sfText: `-apple-system, BlinkMacSystemFont, "SF Pro Text", ${interFont.fontFamily}, "Helvetica Neue", sans-serif`,
  swiss: `${jakartaFont.fontFamily}, "Helvetica Neue", ${interFont.fontFamily}, sans-serif`,
  editorialSerif: `${cormorantFont.fontFamily}, "New York", Georgia, serif`,
};

// Signature Alight Motion / After Effects Speed Graph Curves
export const CURVES = {
  // Ultra-snappy whip entry with silky long settle (classic AM speed graph!)
  whipOut: Easing.bezier(0.16, 1, 0.3, 1),
  // Fast exit whip into a cut
  whipIn: Easing.bezier(0.7, 0, 0.84, 0),
  // Dramatic S-curve camera glide (Apple Keynote signature)
  appleGlide: Easing.bezier(0.22, 1, 0.36, 1),
  // Snappy symmetric transition curve
  expoInOut: Easing.bezier(0.87, 0, 0.13, 1),
  // Smooth cinematic push-in
  cinematicEase: Easing.bezier(0.33, 1, 0.68, 1),
  // Subtle overshoot pop
  popOut: Easing.bezier(0.34, 1.4, 0.64, 1),
  // Quartic ease in-out for 3D flips
  flip3D: Easing.bezier(0.76, 0, 0.24, 1),
};

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function easeRange(
  frame: number,
  input: [number, number],
  output: [number, number],
  easing = CURVES.appleGlide
): number {
  return interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
}

export function appleSpring(
  frame: number,
  fps: number,
  delay = 0,
  preset: "snappy" | "smooth" | "bouncy" | "heavy" = "smooth"
): number {
  const configs = {
    snappy: { damping: 18, stiffness: 240, mass: 0.75 },
    smooth: { damping: 24, stiffness: 140, mass: 1.0 },
    bouncy: { damping: 12, stiffness: 210, mass: 0.85 },
    heavy: { damping: 28, stiffness: 95, mass: 1.25 },
  };
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: configs[preset],
  });
}

export interface Camera3DState {
  x?: number; // px in logical 1440x1080 space
  y?: number;
  z?: number;
  rx?: number; // degrees
  ry?: number;
  rz?: number;
  scale?: number;
  perspective?: number;
}

/**
 * Builds a GPU-accelerated 3D camera transform string, scaled natively to the
 * active 4K resolution multiplier `S` so every pixel rasterizes sharply at 4K.
 */
export function cameraTransform(state: Camera3DState, S: number): string {
  const p = (state.perspective ?? 1800) * S;
  const x = (state.x ?? 0) * S;
  const y = (state.y ?? 0) * S;
  const z = (state.z ?? 0) * S;
  const rx = state.rx ?? 0;
  const ry = state.ry ?? 0;
  const rz = state.rz ?? 0;
  const sc = state.scale ?? 1;

  return `perspective(${p.toFixed(1)}px) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg) scale(${sc.toFixed(4)})`;
}

/**
 * Subtle organic camera breathing (handheld cinema micro-drift)
 */
export function cameraDrift(frame: number, amp = 1) {
  return {
    x: Math.sin(frame * 0.032) * 3.5 * amp,
    y: Math.cos(frame * 0.025) * 2.5 * amp,
    rz: Math.sin(frame * 0.021) * 0.32 * amp,
  };
}
