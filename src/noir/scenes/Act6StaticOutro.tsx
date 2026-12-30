import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { CURVES, easeRange, FONTS } from "../../lib/motion";
import { getNoirScale, NoirPrismConfig } from "../noirConfig";

interface Act6Props {
  config: NoirPrismConfig;
  duration: number;
}

/**
 * Act 6: 100% STATIC `dreemotion` Watermark Outro (ZERO zoom, scale, or tracking drift)
 * Smooth fade-in over #050608 -> crisp static hold -> clean fade back to #050608 for seamless loop!
 */
export const Act6StaticOutro: React.FC<Act6Props> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { U } = getNoirScale(width, height);

  const bgOpacity = easeRange(frame, [0, 22], [0, 1], CURVES.cinematicEase);
  const textIn = easeRange(frame, [18, 38], [0, 1], CURVES.cinematicEase);
  const textOut = easeRange(frame, [duration - 24, duration - 2], [1, 0], CURVES.cinematicEase);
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
          fontSize: 52 * U,
          fontWeight: 600,
          letterSpacing: 6 * U,
          paddingLeft: 6 * U,
          color: "#FFFFFF",
          textShadow: `0 0 ${26 * U}px rgba(255,255,255,0.16)`,
        }}
      >
        {config.watermarkName}
      </div>
    </AbsoluteFill>
  );
};
