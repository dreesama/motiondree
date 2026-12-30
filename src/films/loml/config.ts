import { z } from "zod";

export const LomlConfigSchema = z.object({
  trackTitle: z.string(),
  artistName: z.string(),
  albumTitle: z.string(),
  dateStamp: z.string(),
  shortDate: z.string(),
  audioSrc: z.string(),
  audioVolume: z.number(),
  camouflagedTag: z.string(), // Subtly blended into native Apple UI chrome — zero outro card!
  accentGold: z.string(),
  accentEmber: z.string(),
  enableFilmGrain: z.boolean(),

  lyrics: z.object({
    // Exact 1:1 timestamps synced to public/audio/loml.mp3!
    notesTitle: z.string(),
    notesTypedLine: z.string(),     // 01.50s: "I said, I don't mind"
    notesBodySub: z.string(),
    imessageBubble: z.string(),     // 03.75s: "it takes time"
    posterHeadline: z.string(),     // 06.25s Contact Poster depth title
    vinylQuoteTop: z.string(),      // 06.25s: "I thought I was better safe"
    vinylQuoteBottom: z.string(),   // 08.75s: "than starry-eyed"
    editorialLead: z.string(),      // 11.00s: "I felt"
    editorialHighlight: z.string(), // 12.25s: "aglow"
    editorialSecond: z.string(),    // 14.00s: "like this"
    reminderItem1: z.string(),
    reminderItem2: z.string(),
    reminderStrikethrough: z.string(), // 16.00s: "Never before"
    reminderPunchline: z.string(),     // 18.50s: "and never since"
    spatialLead: z.string(),           // 20.50s: "If you know it in one glimpse,"
    spatialHighlight: z.string(),      // 23.25s: "it's legendary"
    spatialSecond: z.string(),
    airdropLine: z.string(),           // 25.25s: "You and I go from one kiss"
    monochromeQuote: z.string(),       // 27.75s: "to gettin' married"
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
  dateStamp: "December 30, 2026 at 11:59 PM",
  shortDate: "Dec 30",
  audioSrc: "audio/loml.mp3",
  audioVolume: 1,
  camouflagedTag: "dreemotion",
  accentGold: "#E6B86A",
  accentEmber: "#D96B38",
  enableFilmGrain: true,

  lyrics: {
    notesTitle: "loml · draft",
    notesTypedLine: "I said, I don't mind",
    notesBodySub: "Still frames and quiet hours — keeping every word before the melody turns.",
    imessageBubble: "it takes time",
    posterHeadline: "Better Safe",
    vinylQuoteTop: "I thought I was better safe",
    vinylQuoteBottom: "than starry-eyed",
    editorialLead: "I felt",
    editorialHighlight: "aglow",
    editorialSecond: "like this",
    reminderItem1: "I said, I don't mind — it takes time",
    reminderItem2: "Better safe than starry-eyed",
    reminderStrikethrough: "Never before",
    reminderPunchline: "and never since",
    spatialLead: "If you know it in one glimpse,",
    spatialHighlight: "it's legendary",
    spatialSecond: "Every still frame held in warm light",
    airdropLine: "You and I go from one kiss",
    monochromeQuote: "to gettin' married",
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
export const LOML_XOVER = 24; // Silky 24-frame (0.40s) symmetric Apple slide cross-glide between every scene

// Exact 60fps phrase boundaries verified directly against loml.mp3 RMS valleys & vocal onsets!
export const LOML_TIMELINE = {
  s1: { from: 0, duration: 360 + LOML_XOVER },      // 00.00s -> 06.00s  "I said, I don't mind / it takes time"
  s2: { from: 360, duration: 285 + LOML_XOVER },    // 06.00s -> 10.75s  "I thought I was better safe / than starry-eyed"
  s3: { from: 645, duration: 300 + LOML_XOVER },    // 10.75s -> 15.75s  "I felt aglow / like this"
  s4: { from: 945, duration: 270 + LOML_XOVER },    // 15.75s -> 20.25s  "Never before / and never since"
  s5: { from: 1215, duration: 285 + LOML_XOVER },   // 20.25s -> 25.00s  "If you know it in one glimpse, it's legendary"
  s6: { from: 1500, duration: 300 },                // 25.00s -> 30.00s  "You and I go from one kiss / to gettin' married" -> seamless loop
} as const;
