import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LomlConfig, LOML_XOVER } from "./config";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import { AppleGlass, DynamicIslandPill, getScale } from "../../components/AppleUI";

interface Scene2Props {
  config: LomlConfig;
  duration: number;
}

export const Scene2ContactPosterIsland: React.FC<Scene2Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.75);

  const coreDur = duration - LOML_XOVER;
  const tVinylExpand = Math.round(coreDur * 0.46); // Dynamic Island expands into 3D TTPD Vinyl Sleeve!
  const tExitStart = coreDur - 18;

  const entryFade = easeRange(frame, [0, LOML_XOVER], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);

  // Phase 1: Fullscreen iOS 18 Contact Poster with Depth Effect behind Baek Song-min
  // Phase 2: Dynamic Island expands smoothly into a 3D rotating TTPD Vinyl Sleeve & Record!
  const vinylP = easeRange(frame, [tVinylExpand, tVinylExpand + 34], [0, 1], CURVES.expoInOut);
  const exitP = easeRange(frame, [tExitStart, duration], [0, 1], CURVES.expoInOut);

  const camScale =
    easeRange(frame, [0, 28], [1.14, 1.02], CURVES.whipOut) +
    vinylP * 0.04 +
    exitP * 0.28;
  const camRy = easeRange(frame, [0, 28], [-8, 0], CURVES.whipOut) + vinylP * -5 + exitP * 12;
  const camRx = vinylP * 3 - exitP * 4;
  const exitBlur = exitP * 10;

  // Dynamic Island entrance spring
  const islandIn = appleSpring(frame, fps, 14, "smooth");

  // 3D Vinyl Record sliding out of the TTPD Sleeve & spinning smoothly!
  const vinylSlideOut = easeRange(frame, [tVinylExpand + 18, tVinylExpand + 68], [0, 195], CURVES.appleGlide);
  const vinylSpinDeg = Math.max(0, frame - tVinylExpand) * 1.35;
  const vinylTiltY = interpolate(vinylP, [0, 1], [-22, -9]) + Math.sin(frame * 0.03) * 3.5;

  const posterBlur = vinylP * 26;
  const posterDim = 1 - vinylP * 0.45;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#08080A",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: drift.x,
              y: drift.y,
              rx: camRx,
              ry: camRy,
              rz: drift.rz * 0.6,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter: exitBlur > 0.2 ? `blur(${exitBlur * S}px)` : undefined,
        }}
      >
        {/* LAYER A: iOS 18 Fullscreen Contact Poster (with Depth Effect) */}
        <AbsoluteFill
          style={{
            filter: posterBlur > 0.2 ? `blur(${posterBlur * S}px) brightness(${posterDim})` : undefined,
            transform: `scale(${1.02 + vinylP * 0.08})`,
          }}
        >
          {/* Full background portrait */}
          <Img
            src={staticFile(config.photos.contactPosterBg)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 18%",
              filter: "contrast(1.06) saturate(0.86)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(12,11,10,0.48) 0%, rgba(12,11,10,0.06) 44%, rgba(8,8,10,0.62) 100%)",
            }}
          />

          {/* Giant Translucent Contact Poster Typography BEHIND neural cutout */}
          <div
            style={{
              position: "absolute",
              top: 144 * S,
              left: 0,
              right: 0,
              textAlign: "center",
              opacity: 1 - vinylP,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.sfText,
                fontSize: 22 * S,
                fontWeight: 600,
                letterSpacing: 3.5 * S,
                textTransform: "uppercase",
                color: "rgba(245, 238, 226, 0.82)",
                marginBottom: 4 * S,
              }}
            >
              {config.lyrics.posterSubtitle}
            </div>
            <div
              style={{
                fontFamily: FONTS.editorialSerif,
                fontStyle: "italic",
                fontSize: 196 * S,
                fontWeight: 600,
                lineHeight: 0.92,
                letterSpacing: -4 * S,
                color: "rgba(245, 239, 228, 0.92)",
                textShadow: `0 ${14 * S}px ${48 * S}px rgba(0,0,0,0.42)`,
              }}
            >
              {config.modelName}
            </div>
          </div>

          {/* Neural Subject Cutout IN FRONT of Contact Poster typography */}
          <Img
            src={staticFile(config.photos.contactPosterCutout)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 18%",
              filter: "contrast(1.06) saturate(0.86)",
              pointerEvents: "none",
            }}
          />

          {/* Subtle iOS Contact Poster Bottom Pill (Decline / Message / Call style) */}
          <div
            style={{
              position: "absolute",
              bottom: 66 * S,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              gap: 32 * S,
              opacity: 1 - vinylP * 1.4,
            }}
          >
            <AppleGlass
              S={S}
              radius={999}
              blur={26}
              tint="rgba(22, 22, 26, 0.56)"
              borderAlpha={0.24}
              style={{
                padding: `${14 * S}px ${30 * S}px`,
                fontFamily: FONTS.sfText,
                fontSize: 20 * S,
                fontWeight: 600,
                color: "rgba(255,255,255,0.9)",
              }}
            >
              @{config.modelHandle}  •  {config.trackTitle}
            </AppleGlass>
          </div>
        </AbsoluteFill>

        {/* TOP: Authentic iPhone 16 Pro Dynamic Island Live Waveform Pill */}
        <div
          style={{
            position: "absolute",
            top: 42 * S,
            left: "50%",
            transform: `translateX(-50%) scale(${0.86 + 0.14 * islandIn}) translateY(${(1 - islandIn) * -36 * S}px)`,
            opacity: islandIn * (1 - vinylP * 0.65),
            zIndex: 45,
          }}
        >
          <DynamicIslandPill
            S={S}
            albumSrc={config.photos.albumCover}
            trackTitle={config.trackTitle}
            artistName={config.artistName}
            accent={config.accentGold}
            width={410}
          />
        </div>

        {/* LAYER B: 3D Spinning TTPD Vinyl Sleeve + Black Vinyl Disc (expands cleanly from Dynamic Island!) */}
        {vinylP > 0.01 && (
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              opacity: vinylP,
              transform: `translateY(${(1 - vinylP) * -190 * S}px) scale(${0.42 + 0.58 * vinylP})`,
              zIndex: 35,
            }}
          >
            {/* 3D Vinyl Assembly */}
            <div
              style={{
                position: "relative",
                width: 680 * S,
                height: 490 * S,
                transform: `perspective(${1600 * S}px) rotateY(${vinylTiltY}deg) rotateX(3deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Spinning 12" Matte Black Vinyl Disc sliding smoothly out to the right! */}
              <div
                style={{
                  position: "absolute",
                  left: (95 + vinylSlideOut) * S,
                  top: 20 * S,
                  width: 450 * S,
                  height: 450 * S,
                  borderRadius: "50%",
                  background:
                    "repeating-radial-gradient(circle at center, #141416 0px, #141416 3px, #1E1D1F 4px, #121214 6px)",
                  border: `${2 * S}px solid rgba(255,255,255,0.14)`,
                  boxShadow: `0 ${28 * S}px ${75 * S}px rgba(0,0,0,0.72)`,
                  transform: `rotate(${vinylSpinDeg}deg)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Warm Vinyl Specular Sheen Arc */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    background:
                      "conic-gradient(from 35deg, transparent 0deg, rgba(245,232,210,0.16) 42deg, transparent 92deg, transparent 190deg, rgba(245,232,210,0.12) 230deg, transparent 280deg)",
                  }}
                />
                {/* Center Parchment TTPD Vinyl Label */}
                <div
                  style={{
                    width: 152 * S,
                    height: 152 * S,
                    borderRadius: "50%",
                    background: "#EFE9DF",
                    border: `${2 * S}px solid rgba(0,0,0,0.16)`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    color: "#1B1A18",
                  }}
                >
                  <div style={{ fontFamily: FONTS.editorialSerif, fontStyle: "italic", fontSize: 28 * S, fontWeight: 700 }}>
                    {config.trackTitle}
                  </div>
                  <div style={{ fontFamily: FONTS.sfText, fontSize: 10 * S, fontWeight: 700, letterSpacing: 1.4 * S, opacity: 0.65, marginTop: 2 * S }}>
                    SIDE B · 33 RPM
                  </div>
                  <div style={{ width: 14 * S, height: 14 * S, borderRadius: "50%", background: "#0A0A0C", marginTop: 8 * S }} />
                </div>
              </div>

              {/* Official 1400x1400 THE TORTURED POETS DEPARTMENT Vinyl Sleeve */}
              <div
                style={{
                  position: "absolute",
                  left: 36 * S,
                  top: 0,
                  width: 490 * S,
                  height: 490 * S,
                  borderRadius: 14 * S,
                  overflow: "hidden",
                  boxShadow: `0 ${36 * S}px ${95 * S}px rgba(0,0,0,0.75), inset 0 0 0 ${1.5 * S}px rgba(255,255,255,0.22)`,
                  background: "#E8E2D8",
                }}
              >
                <Img
                  src={staticFile(config.photos.albumCover)}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

            {/* Poetic Lyric Caption Beneath the Vinyl */}
            <div style={{ marginTop: 44 * S, textAlign: "center" }}>
              <div
                style={{
                  fontFamily: FONTS.sfText,
                  fontSize: 22 * S,
                  fontWeight: 500,
                  color: "rgba(242, 237, 228, 0.65)",
                  letterSpacing: 1.2 * S,
                }}
              >
                {config.lyrics.vinylQuoteTop}
              </div>
              <div
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: 64 * S,
                  fontWeight: 500,
                  color: "#F6EFE4",
                  letterSpacing: -1.2 * S,
                  marginTop: 4 * S,
                  textShadow: `0 ${8 * S}px ${32 * S}px rgba(0,0,0,0.55)`,
                }}
              >
                {config.lyrics.vinylQuoteBottom}
              </div>
            </div>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
