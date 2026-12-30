import React from "react";
import { Composition } from "remotion";
import { AppleMotionFilm } from "./AppleMotionFilm";
import {
  DEFAULT_CONFIG,
  FPS,
  MotionStudioConfigSchema,
  TOTAL_FRAMES,
} from "./config";
import { LomlFilm } from "./films/loml/LomlFilm";
import {
  DEFAULT_LOML_CONFIG,
  LOML_FPS,
  LOML_TOTAL_FRAMES,
  LomlConfigSchema,
} from "./films/loml/config";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ==================== FILM 1: BLANK SPACE (41s) ==================== */}
      <Composition
        id="AppleMotion4x3"
        component={AppleMotionFilm}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={2880}
        height={2160}
        schema={MotionStudioConfigSchema}
        defaultProps={DEFAULT_CONFIG}
      />

      <Composition
        id="AppleMotion16x9"
        component={AppleMotionFilm}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={3840}
        height={2160}
        schema={MotionStudioConfigSchema}
        defaultProps={DEFAULT_CONFIG}
      />

      <Composition
        id="AppleMotion9x16"
        component={AppleMotionFilm}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={2160}
        height={3840}
        schema={MotionStudioConfigSchema}
        defaultProps={DEFAULT_CONFIG}
      />

      {/* ==================== FILM 2: LOML BRIDGE (30s) ==================== */}
      <Composition
        id="Loml4x3"
        component={LomlFilm}
        durationInFrames={LOML_TOTAL_FRAMES}
        fps={LOML_FPS}
        width={2880}
        height={2160}
        schema={LomlConfigSchema}
        defaultProps={DEFAULT_LOML_CONFIG}
      />

      <Composition
        id="Loml16x9"
        component={LomlFilm}
        durationInFrames={LOML_TOTAL_FRAMES}
        fps={LOML_FPS}
        width={3840}
        height={2160}
        schema={LomlConfigSchema}
        defaultProps={DEFAULT_LOML_CONFIG}
      />

      <Composition
        id="Loml9x16"
        component={LomlFilm}
        durationInFrames={LOML_TOTAL_FRAMES}
        fps={LOML_FPS}
        width={2160}
        height={3840}
        schema={LomlConfigSchema}
        defaultProps={DEFAULT_LOML_CONFIG}
      />
    </>
  );
};
