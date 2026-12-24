import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CycleLyrics, MotionStudioConfig, XOVER } from "../config";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../lib/motion";
import {
  AppleGlass,
  AppleMusicWordmark,
  AudioEqualizer,
  getScale,
} from "../components/AppleUI";
import { DarkStudioWebGLStage } from "../components/ThreeBackdrop";
import { EditorialAlbumCover } from "./Scene1LockScreen";

interface Scene3Props {
  config: MotionStudioConfig;
  lyrics: CycleLyrics;
  cycle: 1 | 2;
  duration: number;
}

export const Scene3AppleMusicPlaylist: React.FC<Scene3Props> = ({
  config,
  lyrics,
  cycle,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.65);

  const coreDur = duration - XOVER;
  const heroSrc =
    cycle === 1
      ? config.photos.playlistHeroCycle1
      : config.photos.playlistHeroCycle2;

  const tDockStart = 34;
  const tDockEnd = 74;
  const tZoomStart = 76;
  const tMorphBeat = 102;
  const tExitStart = coreDur - 14;

  // Silky overlapping entry & exit
  const entryFade = easeRange(frame, [0, XOVER], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);

  // Smooth 3D card glide-in & dock (NO shiny sheen overlay!)
  const cardEntryP = easeRange(frame, [0, 36], [0, 1], CURVES.appleGlide);
  const dockP = easeRange(frame, [tDockStart, tDockEnd], [0, 1], CURVES.expoInOut);

  const cardX = interpolate(cardEntryP, [0, 1], [180, 0]) + interpolate(dockP, [0, 1], [0, -400]);
  const cardY = interpolate(dockP, [0, 1], [0, -16]);
  const cardScale =
    interpolate(cardEntryP, [0, 1], [1.14, 1.0]) *
    interpolate(dockP, [0, 1], [1.0, 0.72]);
  const cardRy =
    interpolate(cardEntryP, [0, 1], [-26, 4]) +
    interpolate(dockP, [0, 1], [0, -4]);

  const listOpacity = easeRange(frame, [tDockStart + 8, tDockEnd + 4], [0, 1], CURVES.appleGlide);
  const listSlideX = easeRange(frame, [tDockStart + 6, tDockEnd + 8], [110, 0], CURVES.appleGlide);

  // Silky 3D camera push onto tracklist + clean directional whip-slide handoff into Scene 4 (ZERO awkward muddy fade!)
  const zoomP = easeRange(frame, [tZoomStart, tZoomStart + 46], [0, 1], CURVES.appleGlide);
  const exitP = easeRange(frame, [tExitStart, duration], [0, 1], CURVES.expoInOut);

  const camScale = 1 + zoomP * 0.28 - exitP * 0.08;
  const camX = -zoomP * 205 - exitP * 860;
  const camY = -zoomP * 10;
  const camRy = zoomP * 3.5 + exitP * 14;
  const camRx = zoomP * -1.2;

  // Beat-synced lyric morph on Track #4
  const morphP = easeRange(frame, [tMorphBeat - 6, tMorphBeat + 12], [0, 1], CURVES.expoInOut);
  const morphBlur = Math.sin(morphP * Math.PI) * 7;
  const highlightPulse = appleSpring(frame, fps, tMorphBeat, "smooth");

  const tracks = [
    { title: "The Fate of Ophelia", artist: config.artistName, active: false, morph: false },
    { title: "Enchanted", artist: config.artistName, active: false, morph: false },
    { title: lyrics.playlistFeaturedTrack, artist: config.artistName, active: true, morph: false },
    {
      title: morphP < 0.5 ? lyrics.playlistMorphFrom : lyrics.playlistMorphTo,
      artist: config.artistName,
      active: false,
      morph: true,
    },
    { title: "Shake It Off", artist: config.artistName, active: false, morph: false },
    { title: "Begin Again", artist: config.artistName, active: false, morph: false },
  ];

  const exitBlur = exitP * 8;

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
          background:
            "radial-gradient(ellipse 65% 55% at 50% 25%, rgba(255, 255, 255, 0.08) 0%, rgba(12, 12, 16, 0.0) 65%)",
        }}
      />

      {/* Soft Circular WebGL Optical Studio Bokeh */}
      <DarkStudioWebGLStage />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: camX + drift.x,
              y: camY + drift.y,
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
        {/* Top-Left Official Apple Music Header */}
        <div
          style={{
            position: "absolute",
            top: 56 * S,
            left: 68 * S,
            opacity: listOpacity,
            transform: `translateY(${(1 - listOpacity) * -18 * S}px)`,
            zIndex: 25,
          }}
        >
          <AppleMusicWordmark S={S} size={32} accent={config.accentColor} />
        </div>

        {/* Clean Matte Editorial 3D Portrait Card (NO specular shiny sweep!) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 680 * S,
            height: 740 * S,
            marginLeft: -340 * S,
            marginTop: -370 * S,
            transform: `perspective(${1550 * S}px) translate3d(${cardX * S}px, ${cardY * S}px, 0) rotateY(${cardRy}deg) scale(${cardScale})`,
            borderRadius: 34 * S,
            overflow: "hidden",
            boxShadow: `0 ${44 * S}px ${110 * S}px rgba(0,0,0,0.75), inset 0 0 0 ${1.2 * S}px rgba(255,255,255,0.16)`,
            zIndex: 20,
          }}
        >
          <Img
            src={staticFile(heroSrc)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 22%",
              filter: "contrast(1.04) brightness(1.01)",
            }}
          />
        </div>

        {/* RIGHT COLUMN: Apple Music Dark Mode Playlist */}
        <div
          style={{
            position: "absolute",
            left: 618 * S,
            right: 68 * S,
            top: 120 * S,
            opacity: listOpacity,
            transform: `translateX(${listSlideX * S}px)`,
            display: "flex",
            flexDirection: "column",
            zIndex: 18,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.sfDisplay,
              fontSize: 66 * S,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: -1.8 * S,
              lineHeight: 1.05,
            }}
          >
            Liked Songs
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12 * S,
              marginTop: 10 * S,
              marginBottom: 32 * S,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sfText,
                fontSize: 24 * S,
                fontWeight: 600,
                color: config.accentColor,
              }}
            >
              {config.artistName}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 * S }}>
            {tracks.map((track, idx) => {
              const isHighlighted = track.active;
              const isMorphed = track.morph && morphP >= 0.5;
              const rowAccent = isHighlighted || isMorphed;
              const rowDelay = appleSpring(frame, fps, tDockStart + 8 + idx * 3, "smooth");

              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: `${18 * S}px ${24 * S}px`,
                    borderRadius: 18 * S,
                    background: isHighlighted
                      ? "linear-gradient(90deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.06) 100%)"
                      : isMorphed
                      ? `rgba(250, 35, 59, ${0.14 * highlightPulse})`
                      : "transparent",
                    border: isHighlighted
                      ? `${1 * S}px solid rgba(255,255,255,0.18)`
                      : `${1 * S}px solid transparent`,
                    borderBottom: !isHighlighted
                      ? `${1 * S}px solid rgba(255,255,255,0.08)`
                      : undefined,
                    opacity: rowDelay,
                    transform: `translateY(${(1 - rowDelay) * 18 * S}px) scale(${
                      isMorphed ? 1 + 0.02 * Math.sin(highlightPulse * Math.PI) : 1
                    })`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 18 * S }}>
                    <div style={{ width: 26 * S, display: "flex", justifyContent: "center" }}>
                      {isHighlighted ? (
                        <AudioEqualizer S={S} color={config.accentColor} size={24} />
                      ) : (
                        <span
                          style={{
                            fontFamily: FONTS.sfText,
                            fontSize: 19 * S,
                            fontWeight: 500,
                            color: "rgba(255,255,255,0.36)",
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {idx + 1}
                        </span>
                      )}
                    </div>

                    <div>
                      <div
                        style={{
                          fontFamily: FONTS.sfDisplay,
                          fontSize: 31 * S,
                          fontWeight: rowAccent ? 700 : 600,
                          color: rowAccent ? "#FFFFFF" : "rgba(255,255,255,0.84)",
                          letterSpacing: -0.4 * S,
                          filter:
                            track.morph && morphBlur > 0.2
                              ? `blur(${morphBlur * S}px)`
                              : undefined,
                        }}
                      >
                        {track.title}
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.sfText,
                          fontSize: 19 * S,
                          fontWeight: 500,
                          color: isMorphed ? config.accentColor : "rgba(255,255,255,0.48)",
                          marginTop: 2 * S,
                        }}
                      >
                        {track.artist}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: `${5 * S}px ${12 * S}px`,
                      borderRadius: 7 * S,
                      background: "rgba(255,255,255,0.12)",
                      fontFamily: FONTS.sfText,
                      fontSize: 13 * S,
                      fontWeight: 700,
                      letterSpacing: 1.1 * S,
                      color: "rgba(255,255,255,0.72)",
                    }}
                  >
                    EXPLICIT
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom-Left Apple Music Floating Mini-Player with Official 1989 Cover */}
        <div
          style={{
            position: "absolute",
            left: 68 * S,
            bottom: 52 * S,
            width: 486 * S,
            opacity: listOpacity,
            transform: `translateY(${(1 - listOpacity) * 34 * S}px)`,
            zIndex: 25,
          }}
        >
          <AppleGlass
            S={S}
            radius={22}
            blur={32}
            tint="rgba(34, 34, 40, 0.78)"
            borderAlpha={0.18}
            style={{
              padding: `${12 * S}px ${18 * S}px`,
              display: "flex",
              alignItems: "center",
              gap: 16 * S,
            }}
          >
            <EditorialAlbumCover
              S={S}
              src={config.photos.albumCover}
              size={64}
              radius={10}
            />
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: FONTS.sfText,
                  fontSize: 12 * S,
                  fontWeight: 700,
                  letterSpacing: 1.4 * S,
                  color: config.accentColor,
                }}
              >
                NOW PLAYING
              </div>
              <div
                style={{
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 24 * S,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                {config.trackTitle}
              </div>
            </div>
            <AudioEqualizer S={S} color="#FFFFFF" size={24} />
          </AppleGlass>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
