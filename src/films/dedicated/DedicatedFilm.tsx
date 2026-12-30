import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DEDICATED_TOTAL_FRAMES,
  DedicatedConfig,
  WORLD_POSITIONS,
} from "./config";
import {
  getCameraPose,
  getDirectionalMotionBlur,
} from "./cameraTrack";
import { CinemaPolishOverlay } from "../../components/AppleUI";
import {
  ContinuousMoodBackdrop,
  getSquareScale,
  VolumetricGlassShafts,
} from "./SharedUI";
import {
  Tile1FaceTime,
  Tile2VoiceMemos,
  Tile3AppleMaps,
  Tile4DrivingSpeed,
  Tile5Contacts,
} from "./ScenesPart1";
import {
  Tile6Calendar,
  Tile7NotesUnderline,
  Tile8AudioMessage,
  Tile9SpinningVinyl,
  Tile10ForYouFinale,
} from "./ScenesPart2";

/**
 * Master Continuous 3D Spatial Camera World Film (v2 — ZERO Dynamic Island,
 * 1:1 continuous whip-pan camera choreography + velocity-driven directional shutter blur +
 * continuous ambient glass color morph + volumetric diagonal glass light shafts!
 * Rendered overscanned at 2760x2760 -> passed through 4K radial optical fisheye & halation
 * pipeline -> native 2160x2160 4K 60fps master!)
 */
export const DedicatedFilm: React.FC<DedicatedConfig> = (config) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getSquareScale(width, height);

  const cam = getCameraPose(frame);
  const { bx, by } = getDirectionalMotionBlur(frame);
  const hasMotionBlur = bx > 0.35 || by > 0.35;

  // Mount only world tiles within generous visibility radius of the live camera (max 2-3 active -> blazing fast!)
  const isNear = (pos: { x: number; y: number }) =>
    Math.abs(cam.x - pos.x) < 1950 && Math.abs(cam.y - pos.y) < 1950;

  // Subtle 8-frame clean intro fade-in (no premature black outro — holds warmly right through 21.00s!)
  const introAlpha = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#14080E", overflow: "hidden" }}>
      {/* Exact original audio from uploaded reference, trimmed cleanly at 21.00s before TikTok bumper */}
      <Audio
        src={staticFile(config.audioSrc)}
        endAt={DEDICATED_TOTAL_FRAMES}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(
            f,
            [DEDICATED_TOTAL_FRAMES - 12, DEDICATED_TOTAL_FRAMES - 1],
            [1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          return config.audioVolume * fadeIn * fadeOut;
        }}
      />

      {/* Hidden SVG Directional Motion Blur Filter driven live by instantaneous camera velocity */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <defs>
          <filter
            id="dedicated-whip-blur"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={`${(bx * S).toFixed(2)} ${(by * S).toFixed(2)}`}
            />
          </filter>
        </defs>
      </svg>

      {/* Layer 1: Continuous Full-Canvas Morphing Ambient Mood Backdrop (ZERO transition seams!) */}
      <ContinuousMoodBackdrop S={S} />

      {/* Layer 2: Single Continuous 3D Spatial Camera Rig + Velocity-Driven Directional Shutter Blur */}
      <AbsoluteFill
        style={{
          opacity: introAlpha,
          filter: hasMotionBlur ? "url(#dedicated-whip-blur)" : undefined,
        }}
      >
        {/* 3D Perspective Camera Rig centered dead on the viewport (works identically at 2160 & 2760 overscan!) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 0,
            height: 0,
            transform: `perspective(${(1350 * S).toFixed(1)}px) scale(${cam.zoom.toFixed(4)}) rotateX(${cam.rx.toFixed(3)}deg) rotateY(${cam.ry.toFixed(3)}deg) rotateZ(${cam.rz.toFixed(3)}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {/* World Plane Translated Opposite to Camera Target (x, y) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              transform: `translate3d(${(-cam.x * S).toFixed(2)}px, ${(-cam.y * S).toFixed(2)}px, 0px)`,
            }}
          >
            {isNear(WORLD_POSITIONS.s1) && <Tile1FaceTime config={config} frame={frame} S={S} />}
            {isNear(WORLD_POSITIONS.s2) && <Tile2VoiceMemos config={config} frame={frame} S={S} />}
            {isNear(WORLD_POSITIONS.s3) && <Tile3AppleMaps config={config} frame={frame} S={S} />}
            {isNear(WORLD_POSITIONS.s4) && <Tile4DrivingSpeed config={config} frame={frame} S={S} />}
            {isNear(WORLD_POSITIONS.s5) && <Tile5Contacts config={config} frame={frame} S={S} />}
            {isNear(WORLD_POSITIONS.s6) && <Tile6Calendar config={config} frame={frame} S={S} />}
            {isNear(WORLD_POSITIONS.s7) && <Tile7NotesUnderline config={config} frame={frame} S={S} />}
            {isNear(WORLD_POSITIONS.s8) && <Tile8AudioMessage config={config} frame={frame} S={S} />}
            {isNear(WORLD_POSITIONS.s9) && <Tile9SpinningVinyl config={config} frame={frame} S={S} />}
            {isNear(WORLD_POSITIONS.s10) && <Tile10ForYouFinale config={config} frame={frame} S={S} />}
          </div>
        </div>
      </AbsoluteFill>

      {/* Layer 3: Signature Dreamy Diagonal Volumetric Glass Light Shafts (continuous parallax across all 10 screens!) */}
      <VolumetricGlassShafts S={S} camX={cam.x} camY={cam.y} />

      {/* Layer 4: Delicate Static 35mm Fine Film Grain + Subtle Optical Vignette (ZERO flicker, ZERO Dynamic Island!) */}
      {config.enableFilmGrain && (
        <CinemaPolishOverlay S={S} grainOpacity={0.022} vignetteOpacity={0.18} staticGrain />
      )}
    </AbsoluteFill>
  );
};
