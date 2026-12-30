import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import {
  CodefestConfig,
  CODEFEST_TIMELINE,
  CODEFEST_TOTAL_FRAMES,
} from "./config";
import { CinemaPolishOverlay, getScale } from "../../components/AppleUI";
import { CodefestDynamicIsland } from "./CodefestDynamicIsland";
import { Scene1PracticeNotes } from "./Scene1PracticeNotes";
import { Scene2TerminalSprint } from "./Scene2TerminalSprint";
import { Scene3EditorialFolio } from "./Scene3EditorialFolio";
import { Scene4StageReminders } from "./Scene4StageReminders";
import { Scene5SpatialStage } from "./Scene5SpatialStage";
import { Scene6VictoryFinale } from "./Scene6VictoryFinale";

export const CodefestFilm: React.FC<CodefestConfig> = (config) => {
  const { width, height } = useVideoConfig();
  const S = getScale(width, height);
  const t = CODEFEST_TIMELINE;

  return (
    <AbsoluteFill style={{ backgroundColor: "#050608" }}>
      {/* SZA - Good Days with silky fade-in & fade-out for seamless 30s looping */}
      <Audio
        src={staticFile(config.audioSrc)}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(
            f,
            [CODEFEST_TOTAL_FRAMES - 32, CODEFEST_TOTAL_FRAMES - 2],
            [1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          return config.audioVolume * fadeIn * fadeOut;
        }}
      />

      <Sequence from={t.s1.from} durationInFrames={t.s1.duration} name="S1: Late-Night Practice Notes + Team Chat">
        <Scene1PracticeNotes config={config} duration={t.s1.duration} />
      </Sequence>

      <Sequence from={t.s2.from} durationInFrames={t.s2.duration} name="S2: Terminal Git Log + Whiteboard Sprint">
        <Scene2TerminalSprint config={config} duration={t.s2.duration} />
      </Sequence>

      <Sequence from={t.s3.from} durationInFrames={t.s3.duration} name="S3: Apple News+ STI Codefest Folio">
        <Scene3EditorialFolio config={config} duration={t.s3.duration} />
      </Sequence>

      <Sequence from={t.s4.from} durationInFrames={t.s4.duration} name="S4: macOS Stage Manager + Reminders">
        <Scene4StageReminders config={config} duration={t.s4.duration} />
      </Sequence>

      <Sequence from={t.s5.from} durationInFrames={t.s5.duration} name="S5: visionOS Spatial Journey + AF Lock">
        <Scene5SpatialStage config={config} duration={t.s5.duration} />
      </Sequence>

      <Sequence from={t.s6.from} durationInFrames={t.s6.duration} name="S6: AirDrop -> Golden-Hour Victory Gallery">
        <Scene6VictoryFinale config={config} duration={t.s6.duration} />
      </Sequence>

      {/* True 6-Feature Codefest Dynamic Island */}
      <CodefestDynamicIsland config={config} S={S} />

      {/* Ultra-clean static fine film grain + soft vignette (Zero flicker!) */}
      {config.enableFilmGrain && (
        <CinemaPolishOverlay S={S} grainOpacity={0.022} vignetteOpacity={0.14} staticGrain />
      )}
    </AbsoluteFill>
  );
};
