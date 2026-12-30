import { z } from "zod";

export const DedicatedConfigSchema = z.object({
  audioSrc: z.string(),
  audioVolume: z.number(),
  camouflagedTag: z.string(),
  enableFilmGrain: z.boolean(),
  photos: z.object({
    facetime: z.string(),
    mapsPin: z.string(),
    contacts: z.string(),
    forYou: z.string(),
  }),
});

export type DedicatedConfig = z.infer<typeof DedicatedConfigSchema>;

export const DEFAULT_DEDICATED_CONFIG: DedicatedConfig = {
  audioSrc: "audio/ref_min.mp3",
  audioVolume: 1,
  camouflagedTag: "dreemotion",
  enableFilmGrain: true,
  photos: {
    facetime: "photos/bsm_17.jpg",   // Minimalist clean close-up portrait for FaceTime circular avatar
    mapsPin: "photos/bsm_05.jpg",    // Warm cafe portrait for floating Apple Maps heart pin
    contacts: "photos/bsm_12.jpg",   // Tailored blazer portrait for iOS Contacts Card
    forYou: "photos/bsm_04.jpg",     // Holding pale ivory flower close-up for "For You" finale!
  },
};

export const DEDICATED_FPS = 60;
export const DEDICATED_DURATION_SECONDS = 21.0; // Exact end of song before TikTok bumper at 21.13s!
export const DEDICATED_TOTAL_FRAMES = Math.round(DEDICATED_DURATION_SECONDS * DEDICATED_FPS); // 1260 frames
export const DEDICATED_XOVER = 16; // Smooth 16-frame (0.27s) symmetric Apple glide overlap!

// Exact 60fps cut points verified directly against the uploaded reference video's RGB transitions & audio beats!
export const DEDICATED_TIMELINE = {
  s1:  { from: 0,    duration: 117 + DEDICATED_XOVER }, // 00.00s -> 01.95s  FaceTime Audio ("All the love I'm giving")
  s2:  { from: 117,  duration: 120 + DEDICATED_XOVER }, // 01.95s -> 03.95s  Voice Memos ("Don't act like you don't know")
  s3:  { from: 237,  duration: 144 + DEDICATED_XOVER }, // 03.95s -> 06.35s  Apple Maps Directions ("I was out there on the road")
  s4:  { from: 381,  duration: 120 + DEDICATED_XOVER }, // 06.35s -> 08.35s  Driving Focus Speedometer ("Life out of control")
  s5:  { from: 501,  duration: 114 + DEDICATED_XOVER }, // 08.35s -> 10.25s  iOS Contacts ("She became a victim")
  s6:  { from: 615,  duration: 120 + DEDICATED_XOVER }, // 10.25s -> 12.25s  iOS Calendar ("to my busy schedule")
  s7:  { from: 735,  duration: 129 + DEDICATED_XOVER }, // 12.25s -> 14.40s  iOS Notes ("And I know that it's not fair")
  s8:  { from: 864,  duration: 144 + DEDICATED_XOVER }, // 14.40s -> 16.80s  iOS Audio Message ("That don't mean that I don't care")
  s9:  { from: 1008, duration: 114 + DEDICATED_XOVER }, // 16.80s -> 18.70s  Spinning Vinyl ("This one's dedicated")
  s10: { from: 1122, duration: 138 },                   // 18.70s -> 21.00s  For You Player ("to that girl out there")
} as const;
