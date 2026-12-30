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
    forYou: "photos/bsm_04.jpg",     // Holding pale ivory flower close-up for "For You" finale
  },
};

export const DEDICATED_FPS = 60;
export const DEDICATED_DURATION_SECONDS = 21.0; // Exact end of song before TikTok bumper at 21.13s
export const DEDICATED_TOTAL_FRAMES = Math.round(
  DEDICATED_DURATION_SECONDS * DEDICATED_FPS
); // 1260 frames

/**
 * Spatial World Grid spacing (logical 1080x1080 design viewport + 140px seamless glass margin).
 * Every single iOS app lives on ONE continuous 2D spatial world traversed by ONE 3D camera,
 * matching the exact whip-pan geometry of the reference edit (zero crossfade cuts!).
 */
export const WORLD_CELL = 1220;

export const WORLD_POSITIONS = {
  s1:  { col: 0, row: 0, x: 0 * WORLD_CELL, y: 0 * WORLD_CELL }, // FaceTime Audio
  s2:  { col: 0, row: 1, x: 0 * WORLD_CELL, y: 1 * WORLD_CELL }, // Voice Memos (pan DOWN)
  s3:  { col: 1, row: 1, x: 1 * WORLD_CELL, y: 1 * WORLD_CELL }, // Apple Maps (pan RIGHT)
  s4:  { col: 2, row: 1, x: 2 * WORLD_CELL, y: 1 * WORLD_CELL }, // Driving Speedometer (pan RIGHT)
  s5:  { col: 2, row: 2, x: 2 * WORLD_CELL, y: 2 * WORLD_CELL }, // Contacts Card (pan DOWN)
  s6:  { col: 2, row: 3, x: 2 * WORLD_CELL, y: 3 * WORLD_CELL }, // Calendar Schedule (pan DOWN)
  s7:  { col: 3, row: 3, x: 3 * WORLD_CELL, y: 3 * WORLD_CELL }, // Apple Notes (pan RIGHT)
  s8:  { col: 3, row: 4, x: 3 * WORLD_CELL, y: 4 * WORLD_CELL }, // Audio Message (pan DOWN)
  s9:  { col: 4, row: 4, x: 4 * WORLD_CELL, y: 4 * WORLD_CELL }, // Spinning Vinyl (pan RIGHT)
  s10: { col: 5, row: 4, x: 5 * WORLD_CELL, y: 4 * WORLD_CELL }, // For You Finale (pan RIGHT)
} as const;
