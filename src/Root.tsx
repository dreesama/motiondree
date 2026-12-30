import React from "react";
import { Composition } from "remotion";
import { AppleMotionFilm } from "./AppleMotionFilm";
import {
  DEFAULT_CONFIG,
  FPS,
  MotionStudioConfigSchema,
  TOTAL_FRAMES,
} from "./config";
import { NoirPrismFilm } from "./noir/NoirPrismFilm";
import {
  DEFAULT_NOIR_CONFIG,
  NOIR_FPS,
  NOIR_TOTAL_FRAMES,
  NoirPrismConfigSchema,
} from "./noir/noirConfig";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ==================== STYLE 2: TIMELESS // NOIR PRISM (26s 3D Editorial) ==================== */}
      <Composition
        id="NoirPrism9x16"
        component={NoirPrismFilm}
        durationInFrames={NOIR_TOTAL_FRAMES}
        fps={NOIR_FPS}
        width={2160}
        height={3840}
        schema={NoirPrismConfigSchema}
        defaultProps={DEFAULT_NOIR_CONFIG}
      />

      <Composition
        id="NoirPrism4x3"
        component={NoirPrismFilm}
        durationInFrames={NOIR_TOTAL_FRAMES}
        fps={NOIR_FPS}
        width={2880}
        height={2160}
        schema={NoirPrismConfigSchema}
        defaultProps={DEFAULT_NOIR_CONFIG}
      />

      <Composition
        id="NoirPrism16x9"
        component={NoirPrismFilm}
        durationInFrames={NOIR_TOTAL_FRAMES}
        fps={NOIR_FPS}
        width={3840}
        height={2160}
        schema={NoirPrismConfigSchema}
        defaultProps={DEFAULT_NOIR_CONFIG}
      />

      {/* ==================== STYLE 1: APPLE ECOSYSTEM KINETIC (41s) ==================== */}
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
    </>
  );
};
