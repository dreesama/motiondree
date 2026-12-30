import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LomlConfig, LOML_TIMELINE, LOML_TOTAL_FRAMES } from "./config";
import {
  CinemaPolishOverlay,
  getScale,
  MacM5DynamicIsland,
} from "../../components/AppleUI";
import { Scene1AppleNotes } from "./Scene1AppleNotes";
import { Scene2ContactPosterIsland } from "./Scene2ContactPosterIsland";
import { Scene3EditorialAglow } from "./Scene3EditorialAglow";
import { Scene4StageManagerReminders } from "./Scene4StageManagerReminders";
import { Scene5VisionOSSpatial } from "./Scene5VisionOSSpatial";
import { Scene6AirDropMonochrome } from "./Scene6AirDropMonochrome";

/**
 * Persistent MacBook Pro M5 Dynamic Island Live Activity Overlay
 * Smoothly breathes and expands on exact vocal/music energy swells across the full 30s film,
 * then settles back to 0.0 at 30.00s for seamless looping!
 */
const PersistentM5Island: React.FC<{ config: LomlConfig; S: number }> = ({
  config,
  S,
}) => {
  const frame = useCurrentFrame();

  // Exact musical-energy expansion curve synced to loml.mp3 vocal peaks!
  const expand = interpolate(
    frame,
    [
      0, 45, 200, 240, 340,
      490, 540, 630,
      700, 760, 880,
      945, 1080, 1130, 1195,
      1230, 1380, 1445, 1495,
      1545, 1600, 1715, 1785, 1800,
    ],
    [
      0.0, 0.08, 0.14, 0.40, 0.14,
      0.18, 0.52, 0.22,
      0.24, 0.72, 0.30,
      0.12, 0.16, 0.40, 0.18,
      0.66, 0.78, 0.90, 0.52,
      0.56, 0.74, 0.32, 0.0, 0.0,
    ],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const t = LOML_TIMELINE;
  let statusTag = "M5 · NOTES";
  if (frame >= t.s6.from) statusTag = "M5 · STILL";
  else if (frame >= t.s5.from) statusTag = "VISIONOS";
  else if (frame >= t.s4.from) statusTag = "STAGE MGR";
  else if (frame >= t.s3.from) statusTag = "APPLE MUSIC";
  else if (frame >= t.s2.from) statusTag = "MAPS · 3D";

  // Subtle vertical offset when macOS M5 menu bar is active in Scene 4 so notch seats cleanly at top!
  const inS4 = frame >= t.s4.from - 10 && frame <= t.s5.from + 10;
  const topPx = inS4 ? 10 : 20;

  return (
    <div
      style={{
        position: "absolute",
        top: topPx * S,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 40,
        pointerEvents: "none",
      }}
    >
      <MacM5DynamicIsland
        S={S}
        albumSrc={config.photos.albumCover}
        trackTitle={config.trackTitle}
        artistName={config.artistName}
        statusTag={statusTag}
        expand={expand}
        accent={config.accentGold}
      />
    </div>
  );
};

export const LomlFilm: React.FC<LomlConfig> = (config) => {
  const { width, height } = useVideoConfig();
  const S = getScale(width, height);
  const t = LOML_TIMELINE;

  return (
    <AbsoluteFill style={{ backgroundColor: "#DCE4F0" }}>
      {/* Soundtrack with silky fade-in & fade-out for seamless 30s looping */}
      <Audio
        src={staticFile(config.audioSrc)}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(
            f,
            [LOML_TOTAL_FRAMES - 30, LOML_TOTAL_FRAMES - 2],
            [1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          return config.audioVolume * fadeIn * fadeOut;
        }}
      />

      <Sequence from={t.s1.from} durationInFrames={t.s1.duration} name="S1: iOS 26 Liquid Glass Notes + iMessage">
        <Scene1AppleNotes config={config} duration={t.s1.duration} />
      </Sequence>

      <Sequence from={t.s2.from} durationInFrames={t.s2.duration} name="S2: Three.js 3D Apple Maps Flyover">
        <Scene2ContactPosterIsland config={config} duration={t.s2.duration} />
      </Sequence>

      <Sequence from={t.s3.from} durationInFrames={t.s3.duration} name="S3: Starlight Aglow + 3D TTPD Vinyl">
        <Scene3EditorialAglow config={config} duration={t.s3.duration} />
      </Sequence>

      <Sequence from={t.s4.from} durationInFrames={t.s4.duration} name="S4: macOS M5 Stage Manager + Liquid Glass">
        <Scene4StageManagerReminders config={config} duration={t.s4.duration} />
      </Sequence>

      <Sequence from={t.s5.from} durationInFrames={t.s5.duration} name="S5: visionOS Spatial Glass Ring + Legendary">
        <Scene5VisionOSSpatial config={config} duration={t.s5.duration} />
      </Sequence>

      <Sequence from={t.s6.from} durationInFrames={t.s6.duration} name="S6: Framed Polaroid Keepsake -> Seamless Loop">
        <Scene6AirDropMonochrome config={config} duration={t.s6.duration} />
      </Sequence>

      {/* Persistent Latest MacBook Pro M5 Dynamic Island Live Activity */}
      <PersistentM5Island config={config} S={S} />

      {config.enableFilmGrain && (
        <CinemaPolishOverlay S={S} grainOpacity={0.026} vignetteOpacity={0.12} />
      )}
    </AbsoluteFill>
  );
};
