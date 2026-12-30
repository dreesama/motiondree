import { z } from "zod";
import { HK_LOOP_FRAMES } from "./audioEnvelope";

export const HongKongConfigSchema = z.object({
  audioSrc: z.string(),
  audioVolume: z.number(),
  camouflagedTag: z.string(),
  enableFilmGrain: z.boolean(),
  photos: z.object({
    harbourHero: z.string(),
    harbourCutout: z.string(),
    strip1: z.string(),
    strip2: z.string(),
    strip3: z.string(),
    tunnelMain: z.string(),
    tunnelMirror: z.string(),
    triptychLeft: z.string(),
    triptychCenter: z.string(),
    triptychCenterCutout: z.string(),
    triptychRight: z.string(),
    finaleLeft: z.string(),
    finaleRight: z.string(),
  }),
  plates: z.object({
    harbourRain: z.string(),
    tramMidnight: z.string(),
    taxiTunnel: z.string(),
  }),
});

export type HongKongConfig = z.infer<typeof HongKongConfigSchema>;

export const DEFAULT_HONGKONG_CONFIG: HongKongConfig = {
  audioSrc: "audio/hong_kong_loop.mp3",
  audioVolume: 1,
  camouflagedTag: "dreemotion",
  enableFilmGrain: true,
  photos: {
    harbourHero: "photos/gyj_03.jpg",
    harbourCutout: "photos/gyj_03_cutout.png",
    strip1: "photos/fresh_00.jpg",
    strip2: "photos/gyj_04.jpg",
    strip3: "photos/gyj_06.jpg",
    tunnelMain: "photos/p_18.jpg",
    tunnelMirror: "photos/fresh_07.jpg",
    triptychLeft: "photos/gyj_03.jpg",
    triptychCenter: "photos/fresh_00.jpg",
    triptychCenterCutout: "photos/fresh_00_cutout.png",
    triptychRight: "photos/fresh_02.jpg",
    finaleLeft: "photos/gyj_06.jpg",
    finaleRight: "photos/fresh_08.jpg",
  },
  plates: {
    harbourRain: "photos/hongkong/hk_harbour_rain.jpg",
    tramMidnight: "photos/hongkong/hk_tram_midnight.jpg",
    taxiTunnel: "photos/hongkong/hk_taxi_tunnel.jpg",
  },
};

export const HK_FPS = 60;
export const HK_TOTAL_FRAMES = HK_LOOP_FRAMES; // 2092 frames (34.8667s = exact 20-bar loop!)
export const HK_XOVER = 64; // Ultra-silky 1.07s C2 quintic optical dolly overlap!
export const HK_LOOP_RETURN_START = 1972; // Final 120 frames (2.00s) glide seamlessly back into Frame 0!

/**
 * Exact 4-bar musical chapter timeline (1 bar = 104.60 frames = 1.7433s @ 137.67 BPM):
 * Every cut lands squarely on a real musical downbeat of The Weeknd - Hong Kong (feat. Faye Wong)!
 */
export const HK_CHAPTERS = {
  c1End: 418,   // Bar 0 -> 4  ("But don't you hesitate to call / I'm posted in Hong Kong")
  c2End: 837,   // Bar 4 -> 8  ("那次季候風 吹得那樣空")
  c3End: 1255,  // Bar 8 -> 12 ("彷彿世上一切 已經消失所蹤")
  c4End: 1674,  // Bar 12 -> 16 ("你似季候風 抵擋計劃全也無用")
  c5End: 2092,  // Bar 16 -> 20 ("然後是場空 加上不死的心痛" -> seamless return to Frame 0!)
} as const;
