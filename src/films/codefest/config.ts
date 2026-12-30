import { z } from "zod";

export const CodefestConfigSchema = z.object({
  eventTitle: z.string(),
  teamName: z.string(),
  members: z.tuple([z.string(), z.string(), z.string()]),
  trackTitle: z.string(),
  artistName: z.string(),
  dateStamp: z.string(),
  shortDate: z.string(),
  audioSrc: z.string(),
  audioVolume: z.number(),
  camouflagedTag: z.string(),
  accentGold: z.string(),
  accentEmber: z.string(),
  accentGreen: z.string(),
  enableFilmGrain: z.boolean(),

  copy: z.object({
    notesTitle: z.string(),
    notesTypedLine: z.string(),
    notesBodySub: z.string(),
    imessageBubble: z.string(),
    terminalProject: z.string(),
    terminalHeading: z.string(),
    terminalSub: z.string(),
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
    airdropSubtitle: z.string(),
    victoryQuote: z.string(),
  }),

  photos: z.object({
    albumCover: z.string(),
    practice: z.string(),
    brainstorm: z.string(),
    desk: z.string(),
    arena: z.string(),
    stage: z.string(),
    victory: z.string(),
  }),
});

export type CodefestConfig = z.infer<typeof CodefestConfigSchema>;

export const DEFAULT_CODEFEST_CONFIG: CodefestConfig = {
  eventTitle: "STI National Codefest",
  teamName: "Team of Three",
  members: ["Member 01", "Member 02", "Member 03"],
  trackTitle: "Good Days",
  artistName: "SZA",
  dateStamp: "02:14 AM · Codefest Prep",
  shortDate: "Codefest",
  audioSrc: "audio/good_days.mp3",
  audioVolume: 1,
  camouflagedTag: "dreemotion",
  accentGold: "#E6B86A",
  accentEmber: "#D96B38",
  accentGreen: "#30D158",
  enableFilmGrain: true,

  copy: {
    notesTitle: "codefest · prep",
    notesTypedLine: "Three minds. One goal.",
    notesBodySub: "Late nights, cold coffee, and endless dry runs — building together before the national stage.",
    imessageBubble: "One more test run.",
    terminalProject: "sti-codefest-app",
    terminalHeading: "Commit after commit.",
    terminalSub: "Hours of practice before competition day",
    editorialLead: "All those late nights",
    editorialHighlight: "built this",
    editorialSecond: "Road to STI National Codefest",
    reminderItem1: "Weeks of practice & mock sprints",
    reminderItem2: "Three teammates moving as one",
    reminderStrikethrough: "\"What if we're not ready?\"",
    reminderPunchline: "We showed up.",
    spatialLead: "STI National Codefest —",
    spatialHighlight: "our moment",
    spatialSecond: "Three teammates · One shared dream",
    airdropSubtitle: "STI National Codefest — Team of 3",
    victoryQuote: "Good days — we made it.",
  },

  photos: {
    albumCover: "photos/codefest/album_good_days.jpg",
    practice: "photos/codefest/team_01_practice.jpg",
    brainstorm: "photos/codefest/team_02_brainstorm.jpg",
    desk: "photos/codefest/team_03_desk.jpg",
    arena: "photos/codefest/team_04_arena.jpg",
    stage: "photos/codefest/team_05_stage.jpg",
    victory: "photos/codefest/team_06_victory.jpg",
  },
};

export const CODEFEST_FPS = 60;
export const CODEFEST_DURATION_SECONDS = 30.0;
export const CODEFEST_TOTAL_FRAMES = Math.round(CODEFEST_DURATION_SECONDS * CODEFEST_FPS); // 1800f
export const CODEFEST_XOVER = 24; // Silky 24-frame (0.40s) symmetric Apple slide cross-glide!

// Exact 60fps phrase boundaries verified directly against public/audio/good_days.mp3 RMS valleys & peaks!
export const CODEFEST_TIMELINE = {
  s1: { from: 0, duration: 360 + CODEFEST_XOVER },      // 00.00s -> 06.00s  Apple Notes + Late-Night Practice + Group iMessage
  s2: { from: 360, duration: 255 + CODEFEST_XOVER },    // 06.00s -> 10.25s  macOS Terminal Git Log + Brainstorm Card
  s3: { from: 615, duration: 360 + CODEFEST_XOVER },    // 10.25s -> 16.25s  Apple News+ STI Codefest Folio Spread
  s4: { from: 975, duration: 285 + CODEFEST_XOVER },    // 16.25s -> 21.00s  macOS Stage Manager + Reminders + Quick Look
  s5: { from: 1260, duration: 240 + CODEFEST_XOVER },   // 21.00s -> 25.00s  visionOS 5-Card Spatial Journey + AF Lock
  s6: { from: 1500, duration: 300 },                    // 25.00s -> 30.00s  AirDrop -> Framed Golden-Hour Victory Gallery
} as const;
