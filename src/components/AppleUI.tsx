import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FONTS } from "../lib/motion";

/**
 * Native 4K scaling helper hook:
 * Logical design canvas is 1440x1080 (4:3).
 * At 4K (2880x2160), S = 2.0, so every border-radius, font size, blur, and shadow
 * rasterizes at TRUE 4K native vector resolution (never bitmap upscaled!).
 */
export function getScale(width: number, height: number): number {
  return Math.min(width / 1440, height / 1080);
}

/**
 * Authentic iOS 18 / macOS Sequoia frosted glass material
 */
export const AppleGlass: React.FC<{
  S: number;
  radius?: number;
  blur?: number;
  tint?: string;
  borderAlpha?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  S,
  radius = 28,
  blur = 34,
  tint = "rgba(42, 42, 48, 0.46)",
  borderAlpha = 0.24,
  style,
  children,
}) => {
  return (
    <div
      style={{
        background: tint,
        backdropFilter: `blur(${blur * S}px) saturate(185%)`,
        WebkitBackdropFilter: `blur(${blur * S}px) saturate(185%)`,
        borderRadius: radius * S,
        border: `${Math.max(1, 1.2 * S)}px solid rgba(255, 255, 255, ${borderAlpha})`,
        boxShadow: `0 ${20 * S}px ${55 * S}px rgba(0, 0, 0, 0.34), inset 0 ${1 * S}px 0 rgba(255, 255, 255, 0.34)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Official-style Apple Logo vector
 */
export const AppleGlyph: React.FC<{ size: number; color?: string }> = ({
  size,
  color = "#FFFFFF",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    style={{ display: "block", flexShrink: 0 }}
  >
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
  </svg>
);

/**
 * Apple Music Wordmark Badge ( Music)
 */
export const AppleMusicWordmark: React.FC<{
  S: number;
  size?: number;
  color?: string;
  accent?: string;
}> = ({ S, size = 34, color = "#FFFFFF", accent = "#FA233B" }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10 * S,
      fontFamily: FONTS.sfDisplay,
      fontWeight: 700,
      fontSize: size * S,
      letterSpacing: -0.6 * S,
      color,
    }}
  >
    <div
      style={{
        width: size * 1.15 * S,
        height: size * 1.15 * S,
        borderRadius: size * 0.28 * S,
        background: `linear-gradient(145deg, #FF4E6A 0%, ${accent} 58%, #C8102E 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 ${6 * S}px ${20 * S}px rgba(250, 35, 59, 0.42)`,
      }}
    >
      <svg
        width={size * 0.68 * S}
        height={size * 0.68 * S}
        viewBox="0 0 24 24"
        fill="#FFFFFF"
      >
        <path d="M19 3v12.55A4 4 0 1 1 17 12V7.6l-8 1.9V17.55A4 4 0 1 1 7 14V6.2c0-.72.5-1.35 1.2-1.52l9.2-2.16A1.3 1.3 0 0 1 19 3Z" />
      </svg>
    </div>
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4 * S }}>
      <AppleGlyph size={size * 0.88 * S} color={color} />
      <span>Music</span>
    </span>
  </div>
);

/**
 * Live 60fps Apple Music animated audio waveform bars
 */
export const AudioEqualizer: React.FC<{
  S: number;
  color?: string;
  size?: number;
}> = ({ S, color = "#FA233B", size = 24 }) => {
  const frame = useCurrentFrame();
  const bars = [0, 1, 2, 3];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 3 * S,
        height: size * S,
      }}
    >
      {bars.map((i) => {
        const h =
          0.25 +
          0.75 *
            (0.5 + 0.5 * Math.sin(frame * (0.28 + i * 0.07) + i * 1.7));
        return (
          <div
            key={i}
            style={{
              width: 3.5 * S,
              height: `${Math.round(h * 100)}%`,
              borderRadius: 2 * S,
              background: color,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Authentic macOS Sequoia Window Chrome (Light or Dark)
 */
export const MacWindow: React.FC<{
  S: number;
  title?: string;
  dark?: boolean;
  width: number;
  height: number;
  titlebarHeight?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  S,
  title = "",
  dark = false,
  width,
  height,
  titlebarHeight = 40,
  style,
  children,
}) => {
  const bg = dark ? "#141416" : "#ECECEE";
  const barBg = dark
    ? "linear-gradient(180deg, #27272B 0%, #1E1E22 100%)"
    : "linear-gradient(180deg, #F6F6F8 0%, #E5E5E8 100%)";
  const borderCol = dark
    ? "rgba(255, 255, 255, 0.16)"
    : "rgba(255, 255, 255, 0.72)";

  return (
    <div
      style={{
        width: width * S,
        height: height * S,
        borderRadius: 16 * S,
        background: bg,
        overflow: "hidden",
        border: `${Math.max(1, 1.2 * S)}px solid ${borderCol}`,
        boxShadow: `0 ${36 * S}px ${90 * S}px rgba(0, 0, 0, 0.45), 0 ${6 * S}px ${18 * S}px rgba(0, 0, 0, 0.25)`,
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {/* macOS Titlebar */}
      <div
        style={{
          height: titlebarHeight * S,
          background: barBg,
          borderBottom: `${Math.max(1, 1 * S)}px solid ${
            dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)"
          }`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 16 * S,
            display: "flex",
            gap: 9 * S,
            alignItems: "center",
          }}
        >
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <div
              key={c}
              style={{
                width: 13 * S,
                height: 13 * S,
                borderRadius: "50%",
                background: c,
                boxShadow: `inset 0 0 0 ${0.7 * S}px rgba(0,0,0,0.16)`,
              }}
            />
          ))}
        </div>
        {title ? (
          <div
            style={{
              fontFamily: FONTS.sfText,
              fontSize: 15 * S,
              fontWeight: 600,
              color: dark ? "rgba(255,255,255,0.78)" : "rgba(0,0,0,0.74)",
              letterSpacing: -0.1 * S,
            }}
          >
            {title}
          </div>
        ) : null}
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
};

/**
 * Iconic macOS Blue Finder Folder Icon (crisp SVG)
 */
export const MacFolderIcon: React.FC<{
  S: number;
  size?: number;
  label?: string;
}> = ({ S, size = 86, label }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 6 * S,
    }}
  >
    <svg
      width={size * S}
      height={size * 0.82 * S}
      viewBox="0 0 120 98"
      style={{ filter: `drop-shadow(0 ${8 * S}px ${14 * S}px rgba(0,0,0,0.32))` }}
    >
      <defs>
        <linearGradient id="macFolderBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#65C7FF" />
          <stop offset="100%" stopColor="#268EEB" />
        </linearGradient>
        <linearGradient id="macFolderFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#80D4FF" />
          <stop offset="100%" stopColor="#2792F5" />
        </linearGradient>
      </defs>
      <path
        d="M6 16 C6 10 10 6 16 6 L42 6 C46 6 49 8 52 12 L56 17 L104 17 C110 17 114 21 114 27 L114 82 C114 88 110 92 104 92 L16 92 C10 92 6 88 6 82 Z"
        fill="url(#macFolderBack)"
      />
      <rect
        x="4"
        y="24"
        width="112"
        height="68"
        rx="10"
        fill="url(#macFolderFront)"
      />
      <rect
        x="6"
        y="25"
        width="108"
        height="2.5"
        rx="1.5"
        fill="rgba(255,255,255,0.45)"
      />
    </svg>
    {label ? (
      <div
        style={{
          fontFamily: FONTS.sfText,
          fontSize: 13 * S,
          fontWeight: 500,
          color: "#FFFFFF",
          textShadow: `0 ${1 * S}px ${4 * S}px rgba(0,0,0,0.65)`,
        }}
      >
        {label}
      </div>
    ) : null}
  </div>
);

/**
 * Authentic macOS Pointer Cursor
 */
export const MacCursor: React.FC<{ S: number; size?: number }> = ({
  S,
  size = 34,
}) => (
  <svg
    width={size * S}
    height={size * 1.3 * S}
    viewBox="0 0 28 36"
    style={{
      filter: `drop-shadow(0 ${3 * S}px ${6 * S}px rgba(0,0,0,0.45))`,
    }}
  >
    <path
      d="M3 2 L3 29 L9.8 22.8 L14.6 33 L19.2 30.8 L14.4 20.6 L23.5 20.6 Z"
      fill="#0A0A0C"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Rich macOS Sequoia / Sonoma Silk Abstract Wallpaper Backdrop
 */
export const MacDesktopWallpaper: React.FC<{
  S: number;
  width?: number;
  height?: number;
}> = ({ S, width = 2800, height = 1400 }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      top: 0,
      width: width * S,
      height: height * S,
      background:
        "radial-gradient(ellipse 65% 55% at 18% 22%, #2B629D 0%, transparent 65%), radial-gradient(ellipse 60% 60% at 78% 18%, #D4966A 0%, transparent 60%), radial-gradient(ellipse 70% 55% at 48% 72%, #8C3B5E 0%, transparent 65%), radial-gradient(ellipse 55% 60% at 88% 78%, #1C4B6E 0%, transparent 65%), linear-gradient(135deg, #10233A 0%, #1C3552 38%, #2E2B4B 68%, #101E33 100%)",
      overflow: "hidden",
    }}
  >
    {/* Subtle silky wave ribbons mimicking macOS Sonoma/Sequoia */}
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 2800 1400"
      preserveAspectRatio="none"
      style={{ opacity: 0.45, mixBlendMode: "screen" }}
    >
      <defs>
        <linearGradient id="silk1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5BB8FF" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#F5A67A" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#B057FF" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="silk2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#48E5C2" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#FF758F" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <path
        d="M -100 950 C 450 480, 980 1120, 1550 640 C 2050 220, 2450 760, 2950 420 L 2950 1450 L -100 1450 Z"
        fill="url(#silk1)"
      />
      <path
        d="M -100 450 C 520 820, 1080 180, 1740 540 C 2180 780, 2500 320, 2950 520 L 2950 1450 L -100 1450 Z"
        fill="url(#silk2)"
      />
    </svg>
  </div>
);

/**
 * Subtle 35mm Cinema Grain + Soft Optical Vignette Overlay
 */
export const CinemaPolishOverlay: React.FC<{
  S: number;
  grainOpacity?: number;
  vignetteOpacity?: number;
  staticGrain?: boolean;
}> = ({ S, grainOpacity = 0.045, vignetteOpacity = 0.24, staticGrain = false }) => {
  const frame = useCurrentFrame();
  // Animated grain shift every 2 frames unless staticGrain is enabled for ultra-clean zero-flicker output
  const seed = staticGrain ? 0 : Math.floor(frame / 2) % 12;
  const shiftX = staticGrain ? 0 : ((seed * 73) % 100) - 50;
  const shiftY = staticGrain ? 0 : ((seed * 41) % 100) - 50;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {grainOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: -120 * S,
            opacity: grainOpacity,
            transform: `translate3d(${shiftX * S}px, ${shiftY * S}px, 0)`,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: `${240 * S}px ${240 * S}px`,
            mixBlendMode: "overlay",
          }}
        />
      )}
      {vignetteOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 85% 85% at 50% 50%, transparent 56%, rgba(0, 0, 0, ${vignetteOpacity}) 100%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * Authentic iOS 26 / macOS M5 Liquid Glass Material
 * Multi-layered refractive glass with luminous caustic top/left specular rim & deep elevation shadow.
 */
export const LiquidGlass: React.FC<{
  S: number;
  radius?: number;
  blur?: number;
  dark?: boolean;
  siriAura?: boolean;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  S,
  radius = 30,
  blur = 46,
  dark = false,
  siriAura = false,
  style,
  children,
}) => (
  <div
    style={{
      position: "relative",
      borderRadius: radius * S,
      background: dark
        ? "linear-gradient(148deg, rgba(255,255,255,0.16) 0%, rgba(22,26,38,0.68) 46%, rgba(8,10,16,0.82) 100%)"
        : "linear-gradient(148deg, rgba(255,255,255,0.66) 0%, rgba(242,246,252,0.40) 48%, rgba(226,234,246,0.34) 100%)",
      backdropFilter: `blur(${blur * S}px) saturate(225%)`,
      WebkitBackdropFilter: `blur(${blur * S}px) saturate(225%)`,
      border: `${Math.max(1, 1.5 * S)}px solid ${
        siriAura
          ? "rgba(255, 222, 178, 0.72)"
          : dark
          ? "rgba(255, 255, 255, 0.28)"
          : "rgba(255, 255, 255, 0.78)"
      }`,
      boxShadow: siriAura
        ? `0 ${28 * S}px ${82 * S}px rgba(0, 0, 0, 0.56), 0 0 ${46 * S}px rgba(164, 120, 255, 0.42), 0 0 ${24 * S}px rgba(72, 198, 255, 0.34), 0 0 ${20 * S}px rgba(255, 206, 134, 0.36), inset 0 ${1.5 * S}px 0 rgba(255, 255, 255, 0.76)`
        : `0 ${28 * S}px ${76 * S}px rgba(4, 8, 18, ${dark ? 0.58 : 0.18}), inset 0 ${1.5 * S}px ${1 * S}px rgba(255, 255, 255, ${dark ? 0.48 : 0.85}), inset 0 ${-1 * S}px 0 rgba(255, 255, 255, 0.18)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/**
 * Latest MacBook Pro M5 Dynamic Island / Liquid-Glass Live Activity Notch
 * Physically morphs smoothly in width & height via `expand` (0 = sleek notch pill, 1 = expanded Live Activity)
 */
export const MacM5DynamicIsland: React.FC<{
  S: number;
  albumSrc: string;
  trackTitle: string;
  artistName: string;
  statusTag?: string;
  expand?: number; // 0..1
  accent?: string;
}> = ({
  S,
  albumSrc,
  trackTitle,
  artistName,
  statusTag = "M5 · LIVE",
  expand = 0,
  accent = "#E6B86A",
}) => {
  const w = 360 + expand * 190;
  const h = 64 + expand * 38;
  return (
    <div
      style={{
        width: w * S,
        height: h * S,
        borderRadius: (36 + expand * 8) * S,
        background: "linear-gradient(180deg, #101218 0%, #040508 100%)",
        border: `${1.5 * S}px solid ${expand > 0.3 ? "rgba(255, 218, 174, 0.42)" : "rgba(255, 255, 255, 0.24)"}`,
        boxShadow: `0 ${22 * S}px ${62 * S}px rgba(0,0,0,0.68), 0 0 ${(22 + expand * 38) * S}px rgba(154, 124, 255, ${(0.20 + expand * 0.36).toFixed(3)}), 0 0 ${(14 + expand * 26) * S}px rgba(70, 196, 255, ${(0.14 + expand * 0.28).toFixed(3)}), inset 0 ${1.2 * S}px 0 rgba(255,255,255,0.34)`,
        padding: `0 ${(20 + expand * 8) * S}px 0 ${(12 + expand * 6) * S}px`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14 * S,
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 * S, minWidth: 0 }}>
        <div
          style={{
            width: (42 + expand * 20) * S,
            height: (42 + expand * 20) * S,
            borderRadius: (10 + expand * 5) * S,
            overflow: "hidden",
            flexShrink: 0,
            boxShadow: `0 ${6 * S}px ${16 * S}px rgba(0,0,0,0.45)`,
          }}
        >
          <Img src={staticFile(albumSrc)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 * S }}>
            <span
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: (18 + expand * 5) * S,
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: -0.3 * S,
              }}
            >
              {trackTitle}
            </span>
            {expand > 0.35 && (
              <span
                style={{
                  fontFamily: FONTS.sfText,
                  fontSize: 11 * S,
                  fontWeight: 700,
                  letterSpacing: 1.1 * S,
                  padding: `${2 * S}px ${8 * S}px`,
                  borderRadius: 999 * S,
                  background: "rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.8)",
                }}
              >
                {statusTag}
              </span>
            )}
          </div>
          <div
            style={{
              fontFamily: FONTS.sfText,
              fontSize: (14 + expand * 3) * S,
              fontWeight: 500,
              color: "rgba(255,255,255,0.62)",
              marginTop: 1 * S,
            }}
          >
            {artistName}
          </div>
        </div>
      </div>
      <AudioEqualizer S={S} color={accent} size={22 + expand * 8} />
    </div>
  );
};

/**
 * Tactile Framed Photo Card (Polaroid OR iOS 26 Liquid Glass Frame)
 * Ensures subjects ALWAYS live inside an intentional artful frame (never raw full-bleed faces!)
 */
export const FramedMemoryCard: React.FC<{
  S: number;
  src: string;
  width: number;
  height: number;
  variant?: "polaroid" | "liquidGlass" | "darkGlass";
  caption?: string;
  microTag?: string;
  imgPos?: string;
  imgFilter?: string;
  siriAura?: boolean;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  S,
  src,
  width,
  height,
  variant = "polaroid",
  caption,
  microTag,
  imgPos = "50% 20%",
  imgFilter = "contrast(1.04) saturate(0.98)",
  siriAura = false,
  style,
  children,
}) => {
  if (variant === "liquidGlass" || variant === "darkGlass") {
    const isDark = variant === "darkGlass";
    return (
      <LiquidGlass
        S={S}
        radius={28}
        blur={42}
        dark={isDark}
        siriAura={siriAura}
        style={{
          width: width * S,
          height: height * S,
          padding: 11 * S,
          display: "flex",
          flexDirection: "column",
          ...style,
        }}
      >
        <div
          style={{
            flex: 1,
            borderRadius: 19 * S,
            overflow: "hidden",
            position: "relative",
            background: "#12141A",
          }}
        >
          <Img
            src={staticFile(src)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: imgPos,
              filter: imgFilter,
            }}
          />
          {children}
        </div>
        {(caption || microTag) && (
          <div
            style={{
              height: 34 * S,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: `0 ${8 * S}px`,
              fontFamily: FONTS.sfText,
              fontSize: 13 * S,
              fontWeight: 600,
              color: isDark ? "rgba(255, 255, 255, 0.84)" : "rgba(18, 22, 32, 0.72)",
            }}
          >
            <span>{caption ?? ""}</span>
            <span style={{ opacity: 0.52, fontSize: 11 * S, letterSpacing: 0.6 * S }}>
              {microTag ?? ""}
            </span>
          </div>
        )}
      </LiquidGlass>
    );
  }

  return (
    <div
      style={{
        width: width * S,
        height: height * S,
        background: "linear-gradient(180deg, #FCFBF8 0%, #F4F1EA 100%)",
        padding: `${15 * S}px ${15 * S}px ${48 * S}px ${15 * S}px`,
        borderRadius: 10 * S,
        border: `${1 * S}px solid rgba(255,255,255,0.92)`,
        boxShadow: `0 ${30 * S}px ${75 * S}px rgba(10, 16, 28, 0.30), 0 ${6 * S}px ${18 * S}px rgba(10, 16, 28, 0.14)`,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: 4 * S,
          overflow: "hidden",
          position: "relative",
          background: "#1B1B1F",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: imgPos,
            filter: imgFilter,
          }}
        />
        {children}
      </div>
      {(caption || microTag) && (
        <div
          style={{
            position: "absolute",
            left: 18 * S,
            right: 18 * S,
            bottom: 13 * S,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.editorialSerif,
              fontStyle: "italic",
              fontSize: 20 * S,
              fontWeight: 600,
              color: "rgba(24, 24, 28, 0.78)",
            }}
          >
            {caption ?? ""}
          </span>
          {microTag && (
            <span
              style={{
                fontFamily: FONTS.sfText,
                fontSize: 10.5 * S,
                fontWeight: 600,
                letterSpacing: 1.1 * S,
                color: "rgba(24, 24, 28, 0.32)",
                textTransform: "uppercase",
              }}
            >
              {microTag}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Authentic iPhone 16 Pro Dynamic Island Live Audio Pill
 */
export const DynamicIslandPill: React.FC<{
  S: number;
  albumSrc: string;
  trackTitle: string;
  artistName: string;
  accent?: string;
  width?: number;
  style?: React.CSSProperties;
}> = ({
  S,
  albumSrc,
  trackTitle,
  artistName,
  accent = "#E6B86A",
  width = 390,
  style,
}) => (
  <div
    style={{
      width: width * S,
      height: 76 * S,
      borderRadius: 999 * S,
      background: "#050507",
      border: `${1.2 * S}px solid rgba(255,255,255,0.16)`,
      boxShadow: `0 ${18 * S}px ${48 * S}px rgba(0,0,0,0.65), inset 0 ${1 * S}px 0 rgba(255,255,255,0.18)`,
      padding: `0 ${22 * S}px 0 ${14 * S}px`,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 14 * S,
      ...style,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 14 * S, minWidth: 0 }}>
      <div
        style={{
          width: 48 * S,
          height: 48 * S,
          borderRadius: 12 * S,
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <Img
          src={staticFile(albumSrc)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontFamily: FONTS.sfDisplay,
            fontSize: 19 * S,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 1.15,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {trackTitle}
        </div>
        <div
          style={{
            fontFamily: FONTS.sfText,
            fontSize: 15 * S,
            fontWeight: 500,
            color: "rgba(255,255,255,0.62)",
            whiteSpace: "nowrap",
          }}
        >
          {artistName}
        </div>
      </div>
    </div>
    <AudioEqualizer S={S} color={accent} size={24} />
  </div>
);

/**
 * Authentic visionOS Translucent Spatial Glass Container
 */
export const VisionOSGlassPanel: React.FC<{
  S: number;
  radius?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ S, radius = 34, style, children }) => (
  <div
    style={{
      borderRadius: radius * S,
      background:
        "linear-gradient(155deg, rgba(255,255,255,0.22) 0%, rgba(180,175,170,0.10) 48%, rgba(30,28,28,0.28) 100%)",
      backdropFilter: `blur(${44 * S}px) saturate(165%)`,
      WebkitBackdropFilter: `blur(${44 * S}px) saturate(165%)`,
      border: `${1.5 * S}px solid rgba(255,255,255,0.34)`,
      boxShadow: `0 ${36 * S}px ${95 * S}px rgba(0,0,0,0.52), inset 0 ${1.5 * S}px 0 rgba(255,255,255,0.48), inset 0 ${-1 * S}px 0 rgba(255,255,255,0.12)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/**
 * Authentic iOS Camera Yellow Autofocus Bracket + Exposure Sun Slider
 */
export const IosFocusBracket: React.FC<{
  S: number;
  size?: number;
  opacity?: number;
  scale?: number;
  color?: string;
}> = ({ S, size = 185, opacity = 1, scale = 1, color = "#FFD60A" }) => (
  <div
    style={{
      position: "relative",
      width: size * S,
      height: size * S,
      opacity,
      transform: `scale(${scale})`,
      pointerEvents: "none",
    }}
  >
    {/* Crisp AF square with subtle mid-edge ticks */}
    <svg width={size * S} height={size * S} viewBox="0 0 100 100" fill="none">
      <rect x="2" y="2" width="96" height="96" stroke={color} strokeWidth="1.6" />
      <line x1="50" y1="2" x2="50" y2="10" stroke={color} strokeWidth="1.6" />
      <line x1="50" y1="90" x2="50" y2="98" stroke={color} strokeWidth="1.6" />
      <line x1="2" y1="50" x2="10" y2="50" stroke={color} strokeWidth="1.6" />
      <line x1="90" y1="50" x2="98" y2="50" stroke={color} strokeWidth="1.6" />
    </svg>
    {/* Exposure Sun Indicator on Right Edge */}
    <div
      style={{
        position: "absolute",
        right: -28 * S,
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4 * S,
      }}
    >
      <div style={{ width: 1.5 * S, height: 34 * S, background: color, opacity: 0.7 }} />
      <svg width={18 * S} height={18 * S} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.1">
        <circle cx="12" cy="12" r="4" fill={color} />
        <path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" strokeLinecap="round" />
      </svg>
      <div style={{ width: 1.5 * S, height: 34 * S, background: color, opacity: 0.7 }} />
    </div>
  </div>
);
