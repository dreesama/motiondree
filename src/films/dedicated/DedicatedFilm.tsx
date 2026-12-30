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
  DEDICATED_TIMELINE,
  DEDICATED_TOTAL_FRAMES,
  DedicatedConfig,
} from "./config";
import { CinemaPolishOverlay } from "../../components/AppleUI";
import { DedicatedIsland, getSquareScale } from "./SharedUI";
import {
  Scene1FaceTime,
  Scene2VoiceMemos,
  Scene3AppleMaps,
  Scene4DrivingSpeed,
  Scene5Contacts,
} from "./ScenesPart1";
import {
  Scene6Calendar,
  Scene7NotesUnderline,
  Scene8AudioMessage,
  Scene9SpinningVinyl,
  Scene10ForYouFinale,
} from "./ScenesPart2";

export const DedicatedFilm: React.FC<DedicatedConfig> = (config) => {
  const { width, height } = useVideoConfig();
  const S = getSquareScale(width, height);
  const t = DEDICATED_TIMELINE;

  return (
    <AbsoluteFill style={{ backgroundColor: "#140A10" }}>
      {/* Exact original audio from uploaded reference, trimmed cleanly at 21.00s before TikTok bumper! */}
      <Audio
        src={staticFile(config.audioSrc)}
        endAt={DEDICATED_TOTAL_FRAMES}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 8], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(
            f,
            [DEDICATED_TOTAL_FRAMES - 20, DEDICATED_TOTAL_FRAMES - 1],
            [1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          return config.audioVolume * fadeIn * fadeOut;
        }}
      />

      <Sequence from={t.s1.from} durationInFrames={t.s1.duration} name="S1: FaceTime Audio">
        <Scene1FaceTime config={config} duration={t.s1.duration} />
      </Sequence>
      <Sequence from={t.s2.from} durationInFrames={t.s2.duration} name="S2: Voice Memos">
        <Scene2VoiceMemos config={config} duration={t.s2.duration} />
      </Sequence>
      <Sequence from={t.s3.from} durationInFrames={t.s3.duration} name="S3: Apple Maps Directions">
        <Scene3AppleMaps config={config} duration={t.s3.duration} />
      </Sequence>
      <Sequence from={t.s4.from} durationInFrames={t.s4.duration} name="S4: Driving Focus Speedometer">
        <Scene4DrivingSpeed config={config} duration={t.s4.duration} />
      </Sequence>
      <Sequence from={t.s5.from} durationInFrames={t.s5.duration} name="S5: iOS Contacts Card">
        <Scene5Contacts config={config} duration={t.s5.duration} />
      </Sequence>
      <Sequence from={t.s6.from} durationInFrames={t.s6.duration} name="S6: iOS Calendar Schedule">
        <Scene6Calendar config={config} duration={t.s6.duration} />
      </Sequence>
      <Sequence from={t.s7.from} durationInFrames={t.s7.duration} name="S7: iOS Notes + Apple Pencil">
        <Scene7NotesUnderline config={config} duration={t.s7.duration} />
      </Sequence>
      <Sequence from={t.s8.from} durationInFrames={t.s8.duration} name="S8: iOS Audio Message">
        <Scene8AudioMessage config={config} duration={t.s8.duration} />
      </Sequence>
      <Sequence from={t.s9.from} durationInFrames={t.s9.duration} name="S9: Spinning Vinyl">
        <Scene9SpinningVinyl config={config} duration={t.s9.duration} />
      </Sequence>
      <Sequence from={t.s10.from} durationInFrames={t.s10.duration} name="S10: For You Finale">
        <Scene10ForYouFinale config={config} duration={t.s10.duration} />
      </Sequence>

      {/* Compact Sleek Multi-Feature Dynamic Island synced to all 10 iOS Apps */}
      <DedicatedIsland config={config} S={S} />

      {/* Clean static fine film grain + subtle optical vignette (ZERO flicker!) */}
      {config.enableFilmGrain && (
        <CinemaPolishOverlay S={S} grainOpacity={0.022} vignetteOpacity={0.14} staticGrain />
      )}
    </AbsoluteFill>
  );
};
