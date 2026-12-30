import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { getBass } from "./beatMap";
import { NoirOpticalFinish } from "./components/NoirShaders";
import {
  getNoirScale,
  NOIR_TIMELINE,
  NOIR_TOTAL_FRAMES,
  NoirPrismConfig,
} from "./noirConfig";
import { Act1ObsidianMonolith } from "./scenes/Act1ObsidianMonolith";
import { Act2ContactSheetVelocity } from "./scenes/Act2ContactSheetVelocity";
import { Act3VogueMagazine3D } from "./scenes/Act3VogueMagazine3D";
import { Act4PrismCarouselDrop } from "./scenes/Act4PrismCarouselDrop";
import { Act5TypeTunnelFinale } from "./scenes/Act5TypeTunnelFinale";
import { Act6StaticOutro } from "./scenes/Act6StaticOutro";

export const NoirPrismFilm: React.FC<NoirPrismConfig> = (config) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { U } = getNoirScale(width, height);
  const bass = getBass(frame);
  const tl = NOIR_TIMELINE;

  return (
    <AbsoluteFill style={{ backgroundColor: "#050608" }}>
      {/* Beat-synced official studio audio ('Timeless') with seamless loop fade in/out */}
      <Audio
        src={staticFile(config.audioSrc)}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(f, [NOIR_TOTAL_FRAMES - 38, NOIR_TOTAL_FRAMES - 2], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return config.audioVolume * fadeIn * fadeOut;
        }}
      />

      <Sequence from={tl.act1.from} durationInFrames={tl.act1.duration} name="Act 1: 3D Obsidian Monolith">
        <Act1ObsidianMonolith config={config} duration={tl.act1.duration} globalFrom={tl.act1.from} />
      </Sequence>

      <Sequence from={tl.act2.from} durationInFrames={tl.act2.duration} name="Act 2: 35mm Contact-Sheet Velocity">
        <Act2ContactSheetVelocity config={config} duration={tl.act2.duration} globalFrom={tl.act2.from} />
      </Sequence>

      <Sequence from={tl.act3.from} durationInFrames={tl.act3.duration} name="Act 3: 3D Vogue Spatial Magazine">
        <Act3VogueMagazine3D config={config} duration={tl.act3.duration} globalFrom={tl.act3.from} />
      </Sequence>

      <Sequence from={tl.act4.from} durationInFrames={tl.act4.duration} name="Act 4: 3D Glass Prism Drop & Split">
        <Act4PrismCarouselDrop config={config} duration={tl.act4.duration} globalFrom={tl.act4.from} />
      </Sequence>

      <Sequence from={tl.act5.from} durationInFrames={tl.act5.duration} name="Act 5: Kinetic Tunnel -> Leica Finale">
        <Act5TypeTunnelFinale config={config} duration={tl.act5.duration} globalFrom={tl.act5.from} />
      </Sequence>

      <Sequence from={tl.act6.from} durationInFrames={tl.act6.duration} name="Act 6: Static dreemotion Outro">
        <Act6StaticOutro config={config} duration={tl.act6.duration} />
      </Sequence>

      {/* Luxury 35mm Cinema Grain & Bass-Breathing Vignette */}
      <NoirOpticalFinish U={U} bass={bass} enableGrain={config.enableFilmGrain} />
    </AbsoluteFill>
  );
};
