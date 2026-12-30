import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { LomlConfig, LOML_TIMELINE, LOML_TOTAL_FRAMES } from "./config";
import { CinemaPolishOverlay, getScale } from "../../components/AppleUI";
import { DynamicIslandLive } from "./DynamicIslandLive";
import { Scene1AppleNotes } from "./Scene1AppleNotes";
import { Scene2ContactPosterIsland } from "./Scene2ContactPosterIsland";
import { Scene3EditorialAglow } from "./Scene3EditorialAglow";
import { Scene4StageManagerReminders } from "./Scene4StageManagerReminders";
import { Scene5VisionOSSpatial } from "./Scene5VisionOSSpatial";
import { Scene6AirDropMonochrome } from "./Scene6AirDropMonochrome";

export const LomlFilm: React.FC<LomlConfig> = (config) => {
  const { width, height } = useVideoConfig();
  const S = getScale(width, height);
  const t = LOML_TIMELINE;

  return (
    <AbsoluteFill style={{ backgroundColor: "#050608" }}>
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
            [LOML_TOTAL_FRAMES - 32, LOML_TOTAL_FRAMES - 2],
            [1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          return config.audioVolume * fadeIn * fadeOut;
        }}
      />

      <Sequence from={t.s1.from} durationInFrames={t.s1.duration} name="S1: Apple Notes + iMessage">
        <Scene1AppleNotes config={config} duration={t.s1.duration} />
      </Sequence>

      <Sequence from={t.s2.from} durationInFrames={t.s2.duration} name="S2: Contact Poster Card -> 3D Vinyl">
        <Scene2ContactPosterIsland config={config} duration={t.s2.duration} />
      </Sequence>

      <Sequence from={t.s3.from} durationInFrames={t.s3.duration} name="S3: Apple News+ Editorial Folio">
        <Scene3EditorialAglow config={config} duration={t.s3.duration} />
      </Sequence>

      <Sequence from={t.s4.from} durationInFrames={t.s4.duration} name="S4: macOS Stage Manager + Reminders">
        <Scene4StageManagerReminders config={config} duration={t.s4.duration} />
      </Sequence>

      <Sequence from={t.s5.from} durationInFrames={t.s5.duration} name="S5: visionOS Spatial Carousel + AF Lock">
        <Scene5VisionOSSpatial config={config} duration={t.s5.duration} />
      </Sequence>

      <Sequence from={t.s6.from} durationInFrames={t.s6.duration} name="S6: AirDrop Sheet -> Leica Monochrome">
        <Scene6AirDropMonochrome config={config} duration={t.s6.duration} />
      </Sequence>

      {/* True Multi-Feature Dynamic Island (iMessage -> Music -> Focus -> Reminders -> Camera REC -> AirDrop Ring) */}
      <DynamicIslandLive config={config} S={S} />

      {/* Ultra-clean static fine film grain + subtle optical vignette (ZERO 2-frame jumping flicker!) */}
      {config.enableFilmGrain && (
        <CinemaPolishOverlay S={S} grainOpacity={0.022} vignetteOpacity={0.14} staticGrain />
      )}
    </AbsoluteFill>
  );
};
