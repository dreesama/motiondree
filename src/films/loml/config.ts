import { z } from "zod";

export const LomlConfigSchema = z.object({
  trackTitle: z.string(),
  artistName: z.string(),
  albumTitle: z.string(),
  modelName: z.string(),
  modelHandle: z.string(),
  dateStamp: z.string(),
  shortDate: z.string(),
  audioSrc: z.string(),
  audioVolume: z.number(),
  watermarkName: z.string(),
  accentGold: z.string(),
  accentEmber: z.string(),
  enableFilmGrain: z.boolean(),

  lyrics: z.object({
    notesTitle: z.string(),
    notesTypedLine: z.string(),
    notesBodySub: z.string(),
    imessageBubble: z.string(),
    posterSubtitle: z.string(),
    vinylQuoteTop: z.string(),
    vinylQuoteBottom: z.string(),
    editorialLead: z.string(),
    editorialHighlight: z.string(),
    editorialSecond: z.string(),
    reminderItem1: z.string(),
    reminderItem2: z.string(),
    reminderStrikethrough: z.string(),
    reminderPunchline: z.string(),
    spatialLead: z.string(),
    spatialHighlight: z.string(),
    spatialSecond: z.string(),
    airdropLine: z.string(),
    monochromeQuote: z.string(),
  }),

  photos: z.object({
    albumCover: z.string(),
    notesCamera: z.string(),
    notesFlower: z.string(),
    contactPosterBg: z.string(),
    contactPosterCutout: z.string(),
    editorialPrimary: z.string(),
    editorialSecondary: z.string(),
    stageStack: z.array(z.string()),
    spatialCarousel: z.array(z.string()),
    airdropPreview: z.string(),
    monochromeA: z.string(),
    monochromeB: z.string(),
    avatar: z.string(),
  }),
});

export type LomlConfig = z.infer<typeof LomlConfigSchema>;

export const DEFAULT_LOML_CONFIG: LomlConfig = {
  trackTitle: "loml",
  artistName: "Taylor Swift",
  albumTitle: "THE TORTURED POETS DEPARTMENT",
  modelName: "Baek Song-min",
  modelHandle: "mayay____y",
  dateStamp: "December 30, 2026 at 11:59 PM",
  shortDate: "December 30",
  audioSrc: "audio/loml.mp3",
  audioVolume: 1,
  watermarkName: "dreemotion",
  accentGold: "#E6B86A",
  accentEmber: "#D96B38",
  enableFilmGrain: true,

  lyrics: {
    notesTitle: "loss of my life",
    notesTypedLine: "It was legendary.",
    notesBodySub: "Talking rings and talking cradles — I wish I could un-recall how we almost had it all.",
    imessageBubble: "it was momentary",
    posterSubtitle: "it was unnecessary",
    vinylQuoteTop: "It was unnecessary",
    vinylQuoteBottom: "Should've let it stay buried",
    editorialLead: "Oh, what a",
    editorialHighlight: "valiant roar",
    editorialSecond: "What a bland goodbye",
    reminderItem1: "The coward claimed he was a lion",
    reminderItem2: "Combing through the braids of lies",
    reminderStrikethrough: "\"I'll never leave\"",
    reminderPunchline: "Never mind.",
    spatialLead: "Our field of dreams,",
    spatialHighlight: "engulfed in fire",
    spatialSecond: "Your arson's match, your somber eyes",
    airdropLine: "And I'll still see it until I die",
    monochromeQuote: "you're the loss of my life",
  },

  photos: {
    albumCover: "photos/album_ttpd.jpg",
    notesCamera: "photos/bsm_03.jpg",
    notesFlower: "photos/bsm_04.jpg",
    contactPosterBg: "photos/bsm_13.jpg",
    contactPosterCutout: "photos/bsm_13_cutout.png",
    editorialPrimary: "photos/bsm_05.jpg",
    editorialSecondary: "photos/bsm_12.jpg",
    stageStack: [
      "photos/bsm_09.jpg",
      "photos/bsm_10.jpg",
      "photos/bsm_16.jpg",
    ],
    spatialCarousel: [
      "photos/bsm_01.jpg",
      "photos/bsm_02.jpg",
      "photos/bsm_04.jpg",
      "photos/bsm_07.jpg",
      "photos/bsm_14.jpg",
    ],
    airdropPreview: "photos/bsm_11.jpg",
    monochromeA: "photos/bsm_11.jpg",
    monochromeB: "photos/bsm_17.jpg",
    avatar: "photos/bsm_09.jpg",
  },
};

export const LOML_FPS = 60;
export const LOML_DURATION_SECONDS = 30.0;
export const LOML_TOTAL_FRAMES = Math.round(LOML_DURATION_SECONDS * LOML_FPS); // 1800 frames
export const LOML_XOVER = 14;

export const LOML_TIMELINE = {
  s1: { from: 0, duration: 288 + LOML_XOVER },      // 00.0s -> 04.8s  Apple Notes + iMessage
  s2: { from: 288, duration: 288 + LOML_XOVER },    // 04.8s -> 09.6s  iOS 18 Contact Poster + Dynamic Island -> 3D Vinyl
  s3: { from: 576, duration: 288 + LOML_XOVER },    // 09.6s -> 14.4s  Three.js Starlight + Apple News+ Spread
  s4: { from: 864, duration: 288 + LOML_XOVER },    // 14.4s -> 19.2s  macOS Stage Manager + Apple Reminders Strikethrough
  s5: { from: 1152, duration: 300 + LOML_XOVER },   // 19.2s -> 24.2s  visionOS Spatial Carousel + Camera AF Lock
  s6: { from: 1452, duration: 256 },                // 24.2s -> 28.47s iOS 18 AirDrop Sheet -> Leica Monochrome + Footer
  s7: { from: 1692, duration: 108 },                // 28.2s -> 30.0s  100% Static dreemotion Seamless-Loop Outro
} as const;
