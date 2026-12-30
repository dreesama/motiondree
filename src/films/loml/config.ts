import { z } from "zod";

export const LomlConfigSchema = z.object({
  trackTitle: z.string(),
  artistName: z.string(),
  albumTitle: z.string(),
  dateStamp: z.string(),
  shortDate: z.string(),
  audioSrc: z.string(),
  audioVolume: z.number(),
  camouflagedTag: z.string(), // Subtly hidden in Apple Maps street, M5 menu bar, and Polaroid EXIF
  accentGold: z.string(),
  accentBlue: z.string(),
  enableFilmGrain: z.boolean(),

  lyrics: z.object({
    // Exact 1:1 timestamps synced to public/audio/loml.mp3!
    s1NotesTitle: z.string(),
    s1Line1: z.string(),      // 01.50s: "I said, I don't mind"
    s1Line2: z.string(),      // 03.75s: "it takes time"
    s2Line1: z.string(),      // 06.25s: "I thought I was better safe"
    s2Line2: z.string(),      // 08.75s: "than starry-eyed"
    s3Lead: z.string(),       // 11.00s: "I felt"
    s3Highlight: z.string(),  // 12.25s: "aglow"
    s3Tail: z.string(),       // 14.00s: "like this"
    s4Line1: z.string(),      // 16.00s: "Never before"
    s4Line2: z.string(),      // 18.50s: "and never since"
    s5Lead: z.string(),       // 20.50s: "If you know it in one glimpse,"
    s5Highlight: z.string(),  // 23.25s: "it's legendary"
    s6Line1: z.string(),      // 25.25s: "You and I go from one kiss"
    s6Line2: z.string(),      // 27.75s: "to gettin' married"
  }),

  photos: z.object({
    albumCover: z.string(),
    notesPhotoA: z.string(),
    notesPhotoB: z.string(),
    mapsPinA: z.string(),
    mapsPinB: z.string(),
    aglowFramed: z.string(),
    stageCards: z.array(z.string()),
    spatialRing: z.array(z.string()),
    keepsakeA: z.string(),
    keepsakeB: z.string(),
    avatar: z.string(),
  }),
});

export type LomlConfig = z.infer<typeof LomlConfigSchema>;

export const DEFAULT_LOML_CONFIG: LomlConfig = {
  trackTitle: "loml",
  artistName: "Taylor Swift",
  albumTitle: "THE TORTURED POETS DEPARTMENT",
  dateStamp: "December 30, 2026 · 11:59 PM",
  shortDate: "Dec 30",
  audioSrc: "audio/loml.mp3",
  audioVolume: 1,
  camouflagedTag: "dreemotion",
  accentGold: "#E6B86A",
  accentBlue: "#0A84FF",
  enableFilmGrain: true,

  lyrics: {
    s1NotesTitle: "loml",
    s1Line1: "I said, I don't mind",
    s1Line2: "it takes time",
    s2Line1: "I thought I was better safe",
    s2Line2: "than starry-eyed",
    s3Lead: "I felt",
    s3Highlight: "aglow",
    s3Tail: "like this",
    s4Line1: "Never before",
    s4Line2: "and never since",
    s5Lead: "If you know it in one glimpse,",
    s5Highlight: "it's legendary",
    s6Line1: "You and I go from one kiss",
    s6Line2: "to gettin' married",
  },

  photos: {
    albumCover: "photos/album_ttpd.jpg",
    notesPhotoA: "photos/bsm_03.jpg",
    notesPhotoB: "photos/bsm_04.jpg",
    mapsPinA: "photos/bsm_05.jpg",
    mapsPinB: "photos/bsm_12.jpg",
    aglowFramed: "photos/bsm_13.jpg",
    stageCards: [
      "photos/bsm_09.jpg",
      "photos/bsm_10.jpg",
      "photos/bsm_16.jpg",
    ],
    spatialRing: [
      "photos/bsm_01.jpg",
      "photos/bsm_02.jpg",
      "photos/bsm_04.jpg",
      "photos/bsm_07.jpg",
      "photos/bsm_14.jpg",
    ],
    keepsakeA: "photos/bsm_11.jpg",
    keepsakeB: "photos/bsm_17.jpg",
    avatar: "photos/bsm_09.jpg",
  },
};

export const LOML_FPS = 60;
export const LOML_DURATION_SECONDS = 30.0;
export const LOML_TOTAL_FRAMES = Math.round(LOML_DURATION_SECONDS * LOML_FPS); // 1800 frames
export const LOML_MORPH = 22; // Generous 22-frame (0.37s) fluid morph overlap between beats!

// Exact 60fps phrase boundaries verified directly against loml.mp3 RMS valleys & vocal onsets!
export const LOML_TIMELINE = {
  s1: { from: 0, duration: 360 + LOML_MORPH },      // 00.00s -> 06.00s  "I said, I don't mind / it takes time"
  s2: { from: 360, duration: 285 + LOML_MORPH },    // 06.00s -> 10.75s  "I thought I was better safe than starry-eyed"
  s3: { from: 645, duration: 300 + LOML_MORPH },    // 10.75s -> 15.75s  "I felt aglow like this"
  s4: { from: 945, duration: 270 + LOML_MORPH },    // 15.75s -> 20.25s  "Never before and never since"
  s5: { from: 1215, duration: 285 + LOML_MORPH },   // 20.25s -> 25.00s  "If you know it in one glimpse, it's legendary"
  s6: { from: 1500, duration: 300 },                // 25.00s -> 30.00s  "You and I go from one kiss to gettin' married" -> seamless loop
} as const;
