import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MotionStudioConfig, XOVER } from "../config";
import {
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../lib/motion";
import { getScale } from "../components/AppleUI";

interface Scene8Props {
  config: MotionStudioConfig;
  cycle: 1 | 2;
  duration: number;
}

const AppleSpinner: React.FC<{ S: number; frame: number; opacity: number }> = ({
  S,
  frame,
  opacity,
}) => {
  const spokes = 12;
  const active = Math.floor(frame / 3) % spokes;
  return (
    <svg width={52 * S} height={52 * S} viewBox="0 0 60 60" style={{ opacity }}>
      {Array.from({ length: spokes }).map((_, i) => {
        const dist = (i - active + spokes) % spokes;
        const op = 0.16 + 0.84 * (1 - dist / spokes);
        return (
          <rect
            key={i}
            x="28"
            y="6"
            width="4"
            height="13"
            rx="2"
            fill="#FFFFFF"
            opacity={op}
            transform={`rotate(${i * 30} 30 30)`}
          />
        );
      })}
    </svg>
  );
};

export const Scene8MonochromeFinale: React.FC<Scene8Props> = ({
  config,
  cycle,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.85);

  // Seamless zoom-through catch from Scene 7's desaturating Instagram portrait (ZERO awkward desktop bleed!)
  const entryFade = easeRange(frame, [0, XOVER], [0, 1], CURVES.appleGlide);
  const entryZoomSettle = easeRange(frame, [0, 26], [1.26, 1.04], CURVES.whipOut);

  const tCrossStart = 42;
  const tCrossEnd = 68;
  const tSpinnerStart = cycle === 1 ? duration - 40 : duration + 99;

  // Cycle 1: Chanel sheer B&W glow -> Backlit studio B&W
  // Cycle 2: Backlit studio B&W -> Iconic turtleneck B&W finale
  const firstImg = cycle === 1 ? config.photos.monochromeA : config.photos.monochromeB;
  const secondImg = cycle === 1 ? config.photos.monochromeB : config.photos.monochromeC;

  const crossB = easeRange(frame, [tCrossStart, tCrossEnd], [0, 1], CURVES.appleGlide);

  // Refined silky cinema shutter-drag blur (peaks smoothly on entry & portrait crossfade)
  const entryDrag = easeRange(frame, [0, 22], [16, 2.8], CURVES.appleGlide);
  const crossDrag = Math.sin(crossB * Math.PI) * 14;
  const breathDrag = 2.2 + Math.sin(frame * 0.08) * 1.2;
  const horizBlurX = entryDrag + crossDrag + breathDrag;

  // Silky luxury slow push & lateral sweep (NO awkward vertical drop!)
  const panX = interpolate(frame, [0, Math.min(duration, tSpinnerStart)], [20, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slowPush = interpolate(frame, [20, Math.min(duration, tSpinnerStart)], [0, 0.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camScale = entryZoomSettle + slowPush;

  const photoOpacity =
    cycle === 1
      ? easeRange(frame, [tSpinnerStart - 10, tSpinnerStart + 2], [1, 0], CURVES.appleGlide)
      : easeRange(frame, [duration - 28, duration], [1, 0], CURVES.cinematicEase);

  const footerOpacity =
    easeRange(frame, [8, 24], [0, 1], CURVES.appleGlide) * photoOpacity;

  const spinnerOpacity =
    cycle === 1
      ? easeRange(frame, [tSpinnerStart - 2, tSpinnerStart + 8], [0, 1]) *
        easeRange(frame, [duration - 12, duration - 4], [1, 0])
      : 0;

  const whiteBloomOut =
    cycle === 1
      ? easeRange(frame, [duration - 10, duration - 2], [0, 0.8], CURVES.appleGlide)
      : 0;

  const filterId = `cinemaDrag-${cycle}`;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040405",
        overflow: "hidden",
        opacity: entryFade,
      }}
    >
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id={filterId} x="-20%" y="-10%" width="140%" height="120%">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={`${(horizBlurX * 0.5 * S).toFixed(2)} ${(0.65 * S).toFixed(2)}`}
            />
          </filter>
        </defs>
      </svg>

      {photoOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: photoOpacity }}>
          <AbsoluteFill
            style={{
              transform: cameraTransform(
                {
                  x: panX + drift.x,
                  y: drift.y,
                  rz: drift.rz * 0.6,
                  scale: camScale,
                  perspective: 1750,
                },
                S
              ),
            }}
          >
            <Img
              src={staticFile(firstImg)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 19%",
                opacity: 1 - crossB,
                filter: `grayscale(1) contrast(1.22) brightness(1.04) url(#${filterId})`,
              }}
            />

            {crossB > 0.01 && (
              <Img
                src={staticFile(secondImg)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 21%",
                  opacity: crossB,
                  filter: `grayscale(1) contrast(1.18) brightness(1.04) url(#${filterId})`,
                }}
              />
            )}

            {/* Luminous crisp core pass for Go Youn-jung's eyes */}
            <Img
              src={staticFile(crossB < 0.5 ? firstImg : secondImg)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 20%",
                opacity: 0.44 * (1 - Math.sin(crossB * Math.PI)),
                filter: "grayscale(1) contrast(1.15)",
              }}
            />
          </AbsoluteFill>

          {/* Soft Leica Optical Vignette + Lower-Left Readability Scrim */}
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, transparent 45%, rgba(0,0,0,0.68) 100%)",
            }}
          />

          {/* Clean Minimalist Editorial Film Footer ("Blank Space / Taylor Swift × Go Youn-jung / dreemotion • December 24") */}
          <div
            style={{
              position: "absolute",
              left: 48 * S,
              bottom: 42 * S,
              opacity: footerOpacity,
              fontFamily: FONTS.sfText,
              color: "rgba(255,255,255,0.92)",
              lineHeight: 1.42,
              textShadow: `0 ${2 * S}px ${14 * S}px rgba(0,0,0,0.75)`,
            }}
          >
            <div style={{ fontSize: 23 * S, fontWeight: 700, letterSpacing: -0.2 * S }}>
              {config.footerTitle}
            </div>
            <div style={{ fontSize: 18 * S, fontWeight: 500, opacity: 0.86 }}>
              {config.footerCollab}
            </div>
            <div style={{ fontSize: 15 * S, fontWeight: 400, opacity: 0.66, letterSpacing: 0.3 * S }}>
              {config.footerMeta}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {spinnerOpacity > 0.01 && (
        <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <AppleSpinner S={S} frame={Math.max(0, frame - tSpinnerStart)} opacity={spinnerOpacity} />
        </AbsoluteFill>
      )}

      {whiteBloomOut > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#FFFFFF", opacity: whiteBloomOut }} />
      )}
    </AbsoluteFill>
  );
};

/**
 * 100% STATIC Minimalist `dreemotion` Outro Watermark (ZERO zooming or scaling!)
 * Clean opacity fade in -> crisp static hold -> smooth dissolve to pure cinema black for a seamless loop!
 */
export const SceneOutroCard: React.FC<{
  config: MotionStudioConfig;
  duration: number;
}> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getScale(width, height);

  const bgOpacity = easeRange(frame, [0, 22], [0, 1], CURVES.cinematicEase);
  const textIn = easeRange(frame, [14, 30], [0, 1], CURVES.cinematicEase);
  const textOut = easeRange(frame, [duration - 20, duration - 2], [1, 0], CURVES.cinematicEase);
  const textOpacity = textIn * textOut;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `rgba(5, 6, 8, ${bgOpacity.toFixed(3)})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          opacity: textOpacity,
          fontFamily: FONTS.sfDisplay,
          fontSize: 52 * S,
          fontWeight: 600,
          letterSpacing: 6 * S,
          paddingLeft: 6 * S,
          color: "#FFFFFF",
          textShadow: `0 0 ${26 * S}px rgba(255,255,255,0.18)`,
        }}
      >
        {config.watermarkName}
      </div>
    </AbsoluteFill>
  );
};
