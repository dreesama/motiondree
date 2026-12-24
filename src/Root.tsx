import React from "react";
import { Composition } from "remotion";
import { AppleMotionFilm } from "./AppleMotionFilm";
import {
  DEFAULT_CONFIG,
  FPS,
  MotionStudioConfigSchema,
  TOTAL_FRAMES,
} from "./config";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Primary Master: Cinema 4:3 4K UHD (2880x2160 @ 60fps — exact ref3 framing!) */}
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

      {/* Widescreen 16:9 4K UHD Preset (3840x2160 @ 60fps) */}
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

      {/* Vertical 9:16 4K UHD Reels / TikTok Preset (2160x3840 @ 60fps) */}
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
