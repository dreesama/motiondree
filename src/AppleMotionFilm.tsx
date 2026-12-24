import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { MotionStudioConfig, TIMELINE, TOTAL_FRAMES } from "./config";
import { CinemaPolishOverlay, getScale } from "./components/AppleUI";
import { Scene1LockScreen } from "./scenes/Scene1LockScreen";
import { Scene2AppleMusicLyrics } from "./scenes/Scene2AppleMusicLyrics";
import { Scene3AppleMusicPlaylist } from "./scenes/Scene3AppleMusicPlaylist";
import { Scene4SwissEditorial } from "./scenes/Scene4SwissEditorial";
import { Scene5PolaroidCuttingMat } from "./scenes/Scene5PolaroidCuttingMat";
import { Scene6RadialWheelPhotoBooth } from "./scenes/Scene6RadialWheelPhotoBooth";
import { Scene7MacDesktopGallery } from "./scenes/Scene7MacDesktopGallery";
import {
  Scene8MonochromeFinale,
  SceneOutroCard,
} from "./scenes/Scene8MonochromeFinale";

export const AppleMotionFilm: React.FC<MotionStudioConfig> = (config) => {
  const { width, height } = useVideoConfig();
  const S = getScale(width, height);
  const c1 = TIMELINE.cycle1;
  const c2 = TIMELINE.cycle2;

  return (
    <AbsoluteFill style={{ backgroundColor: "#050608" }}>
      {/* Beat-synced soundtrack with smooth fade-in (0..10f) and fade-out for a silky seamless loop */}
      <Audio
        src={staticFile(config.audioSrc)}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(f, [TOTAL_FRAMES - 36, TOTAL_FRAMES - 2], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return config.audioVolume * fadeIn * fadeOut;
        }}
      />

      {/* ===================== CYCLE 1 (00.00s -> 20.25s) ===================== */}
      <Sequence from={c1.s1.from} durationInFrames={c1.s1.duration} name="C1: iOS Lock Screen Depth">
        <Scene1LockScreen config={config} lyrics={config.cycle1} cycle={1} duration={c1.s1.duration} />
      </Sequence>

      <Sequence from={c1.s2.from} durationInFrames={c1.s2.duration} name="C1: Apple Music Lyrics">
        <Scene2AppleMusicLyrics config={config} lyrics={config.cycle1} cycle={1} duration={c1.s2.duration} />
      </Sequence>

      <Sequence from={c1.s3.from} durationInFrames={c1.s3.duration} name="C1: 3D Card -> Apple Music Playlist">
        <Scene3AppleMusicPlaylist config={config} lyrics={config.cycle1} cycle={1} duration={c1.s3.duration} />
      </Sequence>

      <Sequence from={c1.s4.from} durationInFrames={c1.s4.duration} name="C1: Swiss Editorial Pill Grid">
        <Scene4SwissEditorial config={config} lyrics={config.cycle1} cycle={1} duration={c1.s4.duration} />
      </Sequence>

      <Sequence from={c1.s5.from} durationInFrames={c1.s5.duration} name="C1: Polaroid Cutting Mat">
        <Scene5PolaroidCuttingMat config={config} lyrics={config.cycle1} cycle={1} duration={c1.s5.duration} />
      </Sequence>

      <Sequence from={c1.s6.from} durationInFrames={c1.s6.duration} name="C1: Radial Wheel -> macOS Photo Booth">
        <Scene6RadialWheelPhotoBooth config={config} lyrics={config.cycle1} cycle={1} duration={c1.s6.duration} />
      </Sequence>

      <Sequence from={c1.s7.from} durationInFrames={c1.s7.duration} name="C1: macOS Desktop -> Instagram UI">
        <Scene7MacDesktopGallery config={config} lyrics={config.cycle1} cycle={1} duration={c1.s7.duration} />
      </Sequence>

      <Sequence from={c1.s8.from} durationInFrames={c1.s8.duration} name="C1: Leica Monochrome Finale">
        <Scene8MonochromeFinale config={config} cycle={1} duration={c1.s8.duration} />
      </Sequence>

      {/* ===================== CYCLE 2 (20.25s -> 41.00s) ===================== */}
      <Sequence from={c2.s1.from} durationInFrames={c2.s1.duration} name="C2: iOS Lock Screen Depth">
        <Scene1LockScreen config={config} lyrics={config.cycle2} cycle={2} duration={c2.s1.duration} />
      </Sequence>

      <Sequence from={c2.s2.from} durationInFrames={c2.s2.duration} name="C2: Apple Music Lyrics">
        <Scene2AppleMusicLyrics config={config} lyrics={config.cycle2} cycle={2} duration={c2.s2.duration} />
      </Sequence>

      <Sequence from={c2.s3.from} durationInFrames={c2.s3.duration} name="C2: 3D Card -> Apple Music Playlist">
        <Scene3AppleMusicPlaylist config={config} lyrics={config.cycle2} cycle={2} duration={c2.s3.duration} />
      </Sequence>

      <Sequence from={c2.s4.from} durationInFrames={c2.s4.duration} name="C2: Swiss Editorial (Nasty Scar)">
        <Scene4SwissEditorial config={config} lyrics={config.cycle2} cycle={2} duration={c2.s4.duration} />
      </Sequence>

      <Sequence from={c2.s5.from} durationInFrames={c2.s5.duration} name="C2: Polaroid Cutting Mat">
        <Scene5PolaroidCuttingMat config={config} lyrics={config.cycle2} cycle={2} duration={c2.s5.duration} />
      </Sequence>

      <Sequence from={c2.s6.from} durationInFrames={c2.s6.duration} name="C2: Radial Wheel -> macOS Photo Booth">
        <Scene6RadialWheelPhotoBooth config={config} lyrics={config.cycle2} cycle={2} duration={c2.s6.duration} />
      </Sequence>

      <Sequence from={c2.s7.from} durationInFrames={c2.s7.duration} name="C2: macOS Desktop -> Instagram UI">
        <Scene7MacDesktopGallery config={config} lyrics={config.cycle2} cycle={2} duration={c2.s7.duration} />
      </Sequence>

      <Sequence from={c2.s8.from} durationInFrames={c2.s8.duration} name="C2: Leica Monochrome Finale">
        <Scene8MonochromeFinale config={config} cycle={2} duration={c2.s8.duration} />
      </Sequence>

      <Sequence from={c2.outro.from} durationInFrames={c2.outro.duration} name="Outro: dreexai Watermark">
        <SceneOutroCard config={config} duration={c2.outro.duration} />
      </Sequence>

      {/* Subtle 35mm Cinema Grain & Optical Vignette */}
      {config.enableFilmGrain && (
        <CinemaPolishOverlay S={S} grainOpacity={0.035} vignetteOpacity={0.16} />
      )}
    </AbsoluteFill>
  );
};
