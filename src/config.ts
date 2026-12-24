import { z } from "zod";

export const CycleLyricsSchema = z.object({
  lockNotificationApp: z.string(),
  lockNotificationMessage: z.string(),
  lockNotificationSecondaryApp: z.string(),
  lockNotificationSecondaryMessage: z.string(),
  appleMusicLines: z.array(z.string()),
  appleMusicActiveIndex: z.number(),
  playlistFeaturedTrack: z.string(),
  playlistMorphFrom: z.string(),
  playlistMorphTo: z.string(),
  swissHeaderCaption: z.string(),
  swissWords: z.array(z.string()),
  polaroidLines: z.array(z.string()),
  polaroidHighlightWord: z.string(),
  wheelLeadText: z.string(),
  wheelSerifWord1: z.string(),
  wheelSerifWord2: z.string(),
  wheelQuietText: z.string(),
  wheelHeroItalic: z.string(),
  wheelHeroBold: z.string(),
  photoBoothMenuHighlight: z.string(),
});

export const MotionStudioConfigSchema = z.object({
  trackTitle: z.string(),
  artistName: z.string(),
  albumTitle: z.string(),
  albumSubtitle: z.string(),
  elapsedTime: z.string(),
  remainingTime: z.string(),
  audioSrc: z.string(),
  audioVolume: z.number(),

  clockTime: z.string(),
  clockCompact: z.string(),
  dateLabel: z.string(),
  weekdayTime: z.string(),
  weekdayLabel: z.string(),
  profileHandle: z.string(),
  profileDisplayName: z.string(),
  watermarkName: z.string(),
  footerTitle: z.string(),
  footerCollab: z.string(),
  footerMeta: z.string(),

  photos: z.object({
    lockScreenBgCycle1: z.string(),
    lockScreenCutoutCycle1: z.string(),
    lockScreenBgCycle2: z.string(),
    lockScreenCutoutCycle2: z.string(),
    albumCover: z.string(),
    playlistHeroCycle1: z.string(),
    playlistHeroCycle2: z.string(),
    swissPortraitA: z.string(),
    swissPortraitB: z.string(),
    swissPortraitC: z.string(),
    swissPortraitD: z.string(),
    polaroids: z.array(z.string()),
    wheelPhotos: z.array(z.string()),
    triptychCycle1: z.array(z.string()),
    triptychCycle2: z.array(z.string()),
    triptychFlipCycle1: z.string(),
    triptychFlipCycle2: z.string(),
    monochromeA: z.string(),
    monochromeB: z.string(),
    monochromeC: z.string(),
    profileAvatar: z.string(),
  }),

  cycle1: CycleLyricsSchema,
  cycle2: CycleLyricsSchema,

  accentColor: z.string(),
  cuttingMatColor: z.string(),
  enableFilmGrain: z.boolean(),
});

export type MotionStudioConfig = z.infer<typeof MotionStudioConfigSchema>;
export type CycleLyrics = z.infer<typeof CycleLyricsSchema>;

export const DEFAULT_CONFIG: MotionStudioConfig = {
  trackTitle: "Blank Space",
  artistName: "Taylor Swift",
  albumTitle: "1989",
  albumSubtitle: "D.L.X.",
  elapsedTime: "1:06",
  remainingTime: "-2:57",
  audioSrc: "audio/soundtrack.mp3",
  audioVolume: 1,

  clockTime: "13:18",
  clockCompact: "13.18",
  dateLabel: "Thursday 24 December",
  weekdayLabel: "Thursday",
  weekdayTime: "11:59 PM",
  profileHandle: "goyounjung",
  profileDisplayName: "Go Youn-jung",
  watermarkName: "dreemotion",
  footerTitle: "Blank Space",
  footerCollab: "Taylor Swift × Go Youn-jung",
  footerMeta: "dreemotion  •  December 24",

  photos: {
    // Gorgeous × Goofy 2025–2026 Go Youn-jung blend!
    lockScreenBgCycle1: "photos/p_23.jpg",        // Radiant lacy-blouse 2025/26 smile
    lockScreenCutoutCycle1: "photos/p_23_cutout.png",
    lockScreenBgCycle2: "photos/fresh_08.jpg",    // Sunlit warm giggle editorial
    lockScreenCutoutCycle2: "photos/fresh_08_cutout.png",
    // Official Taylor Swift 1989 (Deluxe Edition) artwork
    albumCover: "photos/album_1989_dlx.jpg",
    playlistHeroCycle1: "photos/p_20.jpg",        // 2025/26 Chanel collar puffed-cheek car pout!
    playlistHeroCycle2: "photos/p_22.jpg",        // Gorgeous Man Utd jersey head-tilt
    swissPortraitA: "photos/p_13.jpg",            // Ethereal theater peace sign
    swissPortraitB: "photos/p_07.jpg",            // Goofy giant pizza bite!
    swissPortraitC: "photos/p_17.jpg",            // Bucket hat Marithe peace sign
    swissPortraitD: "photos/p_08.jpg",            // Playful peeking through black ring!
    polaroids: [
      "photos/p_04.jpg",                          // Resident Playbook scrubs pout + peace
      "photos/p_11.jpg",                          // Grey hoodie giggling laugh
      "photos/p_15.jpg",                          // Outdoor crinkle-eye peace
    ],
    wheelPhotos: [
      "photos/p_07.jpg",                          // Goofy giant pizza bite
      "photos/p_18.jpg",                          // Gorgeous Chanel hand-heart
      "photos/p_16.jpg",                          // Night cheek peace smile
      "photos/p_20.jpg",                          // Chanel collar puffed-cheek pout
      "photos/p_12.jpg",                          // Cozy fleece blanket peace
      "photos/p_14.jpg",                          // Backstage peace smile
      "photos/p_19.jpg",                          // Sunglasses-on-head car candid
      "photos/p_02.jpg",                          // Indoor pout + peace sign
    ],
    triptychCycle1: [
      "photos/p_19.jpg",                          // Sunglasses-on-head car candid
      "photos/p_08.jpg",                          // Peeking through black ring
      "photos/p_16.jpg",                          // Night cheek peace smile
    ],
    triptychFlipCycle1: "photos/p_14.jpg",        // Backstage clothing rack peace smile
    triptychCycle2: [
      "photos/p_11.jpg",                          // Grey hoodie giggling laugh
      "photos/p_04.jpg",                          // Resident Playbook scrubs pout
      "photos/p_12.jpg",                          // Cozy fleece blanket peace
    ],
    triptychFlipCycle2: "photos/p_22.jpg",        // Man Utd jersey stunner
    monochromeA: "photos/p_18.jpg",               // Gorgeous Chanel sheer glow (B&W)
    monochromeB: "photos/fresh_00.jpg",           // Dramatic backlit studio (B&W)
    monochromeC: "photos/fresh_19.jpg",           // Iconic studio B&W turtleneck
    profileAvatar: "photos/p_20.jpg",
  },

  cycle1: {
    lockNotificationApp: "Messages",
    lockNotificationMessage: "so it's gonna be forever",
    lockNotificationSecondaryApp: "Apple Music",
    lockNotificationSecondaryMessage: "Blank Space · Taylor Swift",
    appleMusicLines: [
      "nightmare dressed like a daydream",
      "So it's gonna be forever",
      "Or it's gonna go down in flames",
      "You can tell me when it's over, mm",
      "If the high was worth the pain",
    ],
    appleMusicActiveIndex: 2,
    playlistFeaturedTrack: "You can tell",
    playlistMorphFrom: "Blank Space",
    playlistMorphTo: "It's over",
    swissHeaderCaption: "IF THE HIGH WAS WORTH THE PAIN",
    swissWords: ["IF", "THE HIGH", "WAS", "WORTH", "THE", "PAIN"],
    polaroidLines: ["got", "a long", "list of", "ex lovers"],
    polaroidHighlightWord: "lovers",
    wheelLeadText: "they'll tell..",
    wheelSerifWord1: "Tell",
    wheelSerifWord2: "you.",
    wheelQuietText: "i'm insane..",
    wheelHeroItalic: "I'm",
    wheelHeroBold: "insane",
    photoBoothMenuHighlight: "ProRAW Studio",
  },

  cycle2: {
    lockNotificationApp: "Messages",
    lockNotificationMessage: "'cause we're young and we're reckless",
    lockNotificationSecondaryApp: "Apple Music",
    lockNotificationSecondaryMessage: "1989 (Deluxe) · Taylor Swift",
    appleMusicLines: [
      "So it's gonna be forever",
      "We'll take this way too far",
      "You can tell me when it's over, mm",
      "If the high was worth the pain",
      "Got a long list of ex-lovers",
    ],
    appleMusicActiveIndex: 1,
    playlistFeaturedTrack: "It'll leave you",
    playlistMorphFrom: "Blank Space",
    playlistMorphTo: "Breathless",
    swissHeaderCaption: "OR WITH A NASTY SCAR",
    swissWords: ["OR", "WITH", "A", "NASTY", "SCAR"],
    polaroidLines: ["got", "a long", "list of", "ex lovers"],
    polaroidHighlightWord: "lovers",
    wheelLeadText: "they'll tell..",
    wheelSerifWord1: "Tell",
    wheelSerifWord2: "you.",
    wheelQuietText: "i'm insane..",
    wheelHeroItalic: "I'm",
    wheelHeroBold: "insane",
    photoBoothMenuHighlight: "Noir Studio",
  },

  accentColor: "#FA233B",
  cuttingMatColor: "#114B3F",
  enableFilmGrain: true,
};

export const FPS = 60;
export const TOTAL_DURATION_SECONDS = 41.0;
export const TOTAL_FRAMES = Math.round(TOTAL_DURATION_SECONDS * FPS); // 2460 frames

export const XOVER = 14;

export const TIMELINE = {
  cycle1: {
    s1: { from: 0, duration: 174 + XOVER },
    s2: { from: 174, duration: 147 + XOVER },
    s3: { from: 321, duration: 156 + XOVER },
    s4: { from: 477, duration: 138 + XOVER },
    s5: { from: 615, duration: 150 + XOVER },
    s6: { from: 765, duration: 198 + XOVER },
    s7: { from: 963, duration: 108 + XOVER },
    s8: { from: 1071, duration: 144 + 8 },
  },
  cycle2: {
    s1: { from: 1215, duration: 150 + XOVER },
    s2: { from: 1365, duration: 144 + XOVER },
    s3: { from: 1509, duration: 153 + XOVER },
    s4: { from: 1662, duration: 147 + XOVER },
    s5: { from: 1809, duration: 153 + XOVER },
    s6: { from: 1962, duration: 195 + XOVER },
    s7: { from: 2157, duration: 108 + XOVER },
    s8: { from: 2265, duration: 132 },
    outro: { from: 2376, duration: 84 },
  },
} as const;
