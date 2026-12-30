import { z } from "zod";
import { NOIR_TRACK_ARTIST, NOIR_TRACK_TITLE } from "./beatMap";

export const NoirPrismConfigSchema = z.object({
  headline: z.string(),
  subheadline: z.string(),
  issueLabel: z.string(),
  cityLabel: z.string(),
  yearLabel: z.string(),
  subjectName: z.string(),
  trackTitle: z.string(),
  artistName: z.string(),
  audioSrc: z.string(),
  audioVolume: z.number(),
  watermarkName: z.string(),
  accentGold: z.string(),
  accentSilver: z.string(),
  enableFilmGrain: z.boolean(),
  photos: z.object({
    monolithHero: z.string(),
    monolithCutout: z.string(),
    contactStripRow1: z.array(z.string()),
    contactStripRow2: z.array(z.string()),
    contactStripRow3: z.array(z.string()),
    magazineSpreadBg: z.string(),
    magazineCutout: z.string(),
    prismGallery: z.array(z.string()),
    splitCascade: z.array(z.string()),
    finaleSpotlight: z.string(),
    finaleSecondary: z.string(),
    prismRefractionPlate: z.string(),
    albumArt: z.string(),
  }),
});

export type NoirPrismConfig = z.infer<typeof NoirPrismConfigSchema>;

export const DEFAULT_NOIR_CONFIG: NoirPrismConfig = {
  headline: "TIMELESS",
  subheadline: "HAUTE COUTURE · EDITION NOIR",
  issueLabel: "ISSUE 01",
  cityLabel: "SEOUL",
  yearLabel: "2026",
  subjectName: "Go Youn-jung",
  trackTitle: NOIR_TRACK_TITLE,
  artistName: NOIR_TRACK_ARTIST,
  audioSrc: "audio/noir-timeless.mp3",
  audioVolume: 1,
  watermarkName: "dreemotion",
  accentGold: "#E2C39B",
  accentSilver: "#D6E0EC",
  enableFilmGrain: true,
  photos: {
    monolithHero: "photos/gyj_03.jpg",
    monolithCutout: "photos/gyj_03_cutout.png",
    contactStripRow1: [
      "photos/gyj_16.png",
      "photos/gyj_17.png",
      "photos/gyj_18.png",
      "photos/gyj_19.png",
      "photos/gyj_20.png",
    ],
    contactStripRow2: [
      "photos/gyj_01.jpg",
      "photos/gyj_02.jpg",
      "photos/gyj_03.jpg",
      "photos/gyj_04.jpg",
      "photos/gyj_06.jpg",
    ],
    contactStripRow3: [
      "photos/gyj_00.png",
      "photos/gyj_09.png",
      "photos/gyj_10.jpg",
      "photos/gyj_12.png",
      "photos/fresh_00.jpg",
    ],
    magazineSpreadBg: "photos/gyj_04.jpg",
    magazineCutout: "photos/gyj_04_cutout.png",
    prismGallery: [
      "photos/gyj_19.png",
      "photos/gyj_03.jpg",
      "photos/gyj_06.jpg",
      "photos/gyj_00.png",
      "photos/gyj_16.png",
      "photos/gyj_04.jpg",
    ],
    splitCascade: [
      "photos/gyj_17.png",
      "photos/gyj_01.jpg",
      "photos/gyj_20.png",
      "photos/gyj_09.png",
    ],
    finaleSpotlight: "photos/fresh_00.jpg",
    finaleSecondary: "photos/fresh_19.jpg",
    prismRefractionPlate: "photos/prism_refraction_bg.jpg",
    albumArt: "photos/album_timeless.jpg",
  },
};

export const NOIR_FPS = 60;
export const NOIR_DURATION_SEC = 26.0;
export const NOIR_TOTAL_FRAMES = Math.round(NOIR_FPS * NOIR_DURATION_SEC); // 1560 frames
export const NOIR_XOVER = 14;

// Exact beat-aligned 6-act structure locked to 'Timeless' FFT peaks (263, 556, 841, 1167, 1426)!
export const NOIR_TIMELINE = {
  act1: { from: 0, duration: 263 + NOIR_XOVER },        // 00.00s -> 04.38s (+14f overlap)
  act2: { from: 263, duration: 293 + NOIR_XOVER },      // 04.38s -> 09.27s
  act3: { from: 556, duration: 285 + NOIR_XOVER },      // 09.27s -> 14.02s
  act4: { from: 841, duration: 326 + NOIR_XOVER },      // 14.02s -> 19.45s
  act5: { from: 1167, duration: 259 + 18 },             // 19.45s -> 23.77s (+18f cinema dissolve)
  act6: { from: 1426, duration: 134 },                  // 23.77s -> 26.00s (static dreemotion seamless loop)
} as const;

/**
 * Responsive 4K design scale:
 * - For 9:16 Vertical 4K (2160x3840): U = 2.0, portrait = true
 * - For 4:3 Cinema 4K (2880x2160): U = 1.65, portrait = false
 * - For 16:9 Widescreen 4K (3840x2160): U = 1.65, portrait = false
 */
export function getNoirScale(width: number, height: number) {
  const isPortrait = height > width;
  const U = isPortrait
    ? Math.min(width / 1080, height / 1920)
    : Math.min(width / 1440, height / 1080);
  return { U, isPortrait, width, height };
}
