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
import { CodefestFilm } from "./films/codefest/CodefestFilm";
import {
  CODEFEST_FPS,
  CODEFEST_TOTAL_FRAMES,
  CodefestConfigSchema,
  DEFAULT_CODEFEST_CONFIG,
} from "./films/codefest/config";
import { DedicatedFilm } from "./films/dedicated/DedicatedFilm";
import {
  DEDICATED_FPS,
  DEDICATED_TOTAL_FRAMES,
  DedicatedConfigSchema,
  DEFAULT_DEDICATED_CONFIG,
} from "./films/dedicated/config";
import { HongKongFilm } from "./films/hongkong/HongKongFilm";
import {
  DEFAULT_HONGKONG_CONFIG,
  HK_FPS,
  HK_TOTAL_FRAMES,
  HongKongConfigSchema,
} from "./films/hongkong/config";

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

      {/* ==================== FILM 3: STI NATIONAL CODEFEST JOURNEY (30s) ==================== */}
      <Composition
        id="Codefest4x3"
        component={CodefestFilm}
        durationInFrames={CODEFEST_TOTAL_FRAMES}
        fps={CODEFEST_FPS}
        width={2880}
        height={2160}
        schema={CodefestConfigSchema}
        defaultProps={DEFAULT_CODEFEST_CONFIG}
      />

      <Composition
        id="Codefest16x9"
        component={CodefestFilm}
        durationInFrames={CODEFEST_TOTAL_FRAMES}
        fps={CODEFEST_FPS}
        width={3840}
        height={2160}
        schema={CodefestConfigSchema}
        defaultProps={DEFAULT_CODEFEST_CONFIG}
      />

      <Composition
        id="Codefest9x16"
        component={CodefestFilm}
        durationInFrames={CODEFEST_TOTAL_FRAMES}
        fps={CODEFEST_FPS}
        width={2160}
        height={3840}
        schema={CodefestConfigSchema}
        defaultProps={DEFAULT_CODEFEST_CONFIG}
      />

      {/* ==================== FILM 4: DEDICATED 10-APP iOS RECREATION (21s) ==================== */}
      <Composition
        id="DedicatedSquare4K"
        component={DedicatedFilm}
        durationInFrames={DEDICATED_TOTAL_FRAMES}
        fps={DEDICATED_FPS}
        width={2160}
        height={2160}
        schema={DedicatedConfigSchema}
        defaultProps={DEFAULT_DEDICATED_CONFIG}
      />

      {/* Overscanned 2760x2760 4K canvas -> 3-channel radial optical fisheye + halation -> 2160x2160 */}
      <Composition
        id="DedicatedSquare4KOverscan"
        component={DedicatedFilm}
        durationInFrames={DEDICATED_TOTAL_FRAMES}
        fps={DEDICATED_FPS}
        width={2760}
        height={2760}
        schema={DedicatedConfigSchema}
        defaultProps={DEFAULT_DEDICATED_CONFIG}
      />

      <Composition
        id="Dedicated4x3"
        component={DedicatedFilm}
        durationInFrames={DEDICATED_TOTAL_FRAMES}
        fps={DEDICATED_FPS}
        width={2880}
        height={2160}
        schema={DedicatedConfigSchema}
        defaultProps={DEFAULT_DEDICATED_CONFIG}
      />

      <Composition
        id="Dedicated9x16"
        component={DedicatedFilm}
        durationInFrames={DEDICATED_TOTAL_FRAMES}
        fps={DEDICATED_FPS}
        width={2160}
        height={3840}
        schema={DedicatedConfigSchema}
        defaultProps={DEFAULT_DEDICATED_CONFIG}
      />

      {/* ==================== FILM 5: HONG KONG NOCTURNE · 香港夜曲 (34.87s LOOP) ==================== */}
      <Composition
        id="HongKong4x3"
        component={HongKongFilm}
        durationInFrames={HK_TOTAL_FRAMES}
        fps={HK_FPS}
        width={2880}
        height={2160}
        schema={HongKongConfigSchema}
        defaultProps={DEFAULT_HONGKONG_CONFIG}
      />

      <Composition
        id="HongKong16x9"
        component={HongKongFilm}
        durationInFrames={HK_TOTAL_FRAMES}
        fps={HK_FPS}
        width={3840}
        height={2160}
        schema={HongKongConfigSchema}
        defaultProps={DEFAULT_HONGKONG_CONFIG}
      />

      <Composition
        id="HongKong9x16"
        component={HongKongFilm}
        durationInFrames={HK_TOTAL_FRAMES}
        fps={HK_FPS}
        width={2160}
        height={3840}
        schema={HongKongConfigSchema}
        defaultProps={DEFAULT_HONGKONG_CONFIG}
      />
    </>
  );
};
