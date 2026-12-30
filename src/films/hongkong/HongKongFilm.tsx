import React from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  HK_CHAPTERS,
  HK_LOOP_RETURN_START,
  HK_TOTAL_FRAMES,
  HongKongConfig,
} from "./config";
import { CinemaPolishOverlay } from "../../components/AppleUI";
import {
  ensureHkFonts,
  getHkScale,
  HkOpticalTransitionGlow,
  HkPeriodicRainOverlay,
} from "./SharedHK";
import {
  Chapter1HarbourWindow,
  Chapter2TramFilmstrip,
  Chapter3TunnelTaxi,
} from "./Chapters123";
import {
  Chapter4KowloonTriptych,
  Chapter5AnamorphicLoopFinale,
} from "./Chapters45";

/**
 * FILM 5: "HONG KONG NOCTURNE · 香港夜曲" — The Weeknd (feat. 王菲 / Faye Wong) × Go Youn-jung
 *
 * Brand-new Wong Kar-wai 35mm CineStill 800T × Apple Spatial Cinema Glass aesthetic:
 * - Zero Dynamic Island, zero fisheye, zero footer, zero outro watermark card
 * - Mathematically closed 20-bar (34.8667s / 2092 frames @ 60fps) INFINITE VISUAL + AUDIO LOOP
 *   (every rain streak, breath wave, and scene transition wraps seamlessly so Frame 2092 === Frame 0!)
 */
export const HongKongFilm: React.FC<HongKongConfig> = (config) => {
  ensureHkFonts();
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getHkScale(width, height);

  return (
    <AbsoluteFill style={{ backgroundColor: "#060C0B", overflow: "hidden" }}>
      {/* Pre-mastered equal-power seamless 20-bar looping audio (ZERO click/fade gap on repeat!) */}
      <Audio
        src={staticFile(config.audioSrc)}
        endAt={HK_TOTAL_FRAMES}
        volume={config.audioVolume}
      />

      {/* Five Liquid C2-Quintic Dolly Chapters arranged as a Closed Circular Loop */}
      <Chapter2TramFilmstrip config={config} frame={frame} S={S} />
      <Chapter3TunnelTaxi config={config} frame={frame} S={S} />
      <Chapter4KowloonTriptych config={config} frame={frame} S={S} />
      <Chapter5AnamorphicLoopFinale config={config} frame={frame} S={S} />
      {/* Chapter 1 renders both at Opening (0..450) and as the Seamless Loop Return Anchor (1972..2092) */}
      <Chapter1HarbourWindow config={config} frame={frame} S={S} />

      {/* Continuous 100% Periodic Midnight Rain-Streaked Glass Overlay (Frame 2092 === Frame 0!) */}
      <HkPeriodicRainOverlay S={S} frame={frame} />

      {/* Subtle 35mm CineStill 800T Warm Optical Transition Light-Sweeps across Chapter Cuts */}
      <HkOpticalTransitionGlow
        S={S}
        frame={frame}
        centers={[
          HK_CHAPTERS.c1End,
          HK_CHAPTERS.c2End,
          HK_CHAPTERS.c3End,
          HK_CHAPTERS.c4End,
          HK_LOOP_RETURN_START + 55,
        ]}
      />

      {/* Crisp Static 35mm Fine Film Grain + Deep Nocturnal Vignette (ZERO flicker!) */}
      {config.enableFilmGrain && (
        <CinemaPolishOverlay S={S} grainOpacity={0.024} vignetteOpacity={0.22} staticGrain />
      )}
    </AbsoluteFill>
  );
};
