import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outPath = path.resolve(root, process.argv[2] ?? "../dedicated-min-4k-v3.mp4");
const tmpRaw = path.join(root, "out", "dedicated-overscan-raw.mp4");
const ffmpegBin = path.join(root, "node_modules", "ffmpeg-static", "ffmpeg.exe");
const remotionBin = path.join(
  root,
  "node_modules",
  ".bin",
  process.platform === "win32" ? "remotion.cmd" : "remotion"
);

fs.mkdirSync(path.dirname(tmpRaw), { recursive: true });
fs.mkdirSync(path.dirname(outPath), { recursive: true });

console.log("[1/2] Rendering 2760x2760 overscanned 4K 60fps continuous 3D camera world...");
execFileSync(
  remotionBin,
  [
    "render",
    "src/index.ts",
    "DedicatedSquare4KOverscan",
    tmpRaw,
    "--codec=h264",
    "--crf=13",
    "--pixel-format=yuv420p",
    "--gl=angle",
    "--concurrency=4",
  ],
  { cwd: root, stdio: "inherit", shell: process.platform === "win32" }
);

console.log("[2/2] Applying 4K subpixel radial optical fisheye + subtle chromatic dispersion + cinema halation -> 2160x2160...");
// 3-channel radial optical wide-angle fisheye barrel distortion (k1=0.250, k2=0.04) with ultra-refined +/-0.0035 lateral CA
// + clean native 2160x2160 center crop (ZERO upscaling, ZERO black corners, natural flattering portraits) + dreamy highlight halation!
const filterComplex = [
  "[0:v]format=gbrp,split=3[r][g][b]",
  "[r]extractplanes=r,lenscorrection=cx=0.5:cy=0.5:k1=0.2535:k2=0.04:i=bilinear[rl]",
  "[g]extractplanes=g,lenscorrection=cx=0.5:cy=0.5:k1=0.2500:k2=0.04:i=bilinear[gl]",
  "[b]extractplanes=b,lenscorrection=cx=0.5:cy=0.5:k1=0.2465:k2=0.04:i=bilinear[bl]",
  "[gl][bl][rl]mergeplanes=0x001020:gbrp,format=rgb24,crop=2160:2160:(iw-2160)/2:(ih-2160)/2,split=2[base][glow_src]",
  "[glow_src]curves=all='0/0 0.62/0 1/0.58',gblur=sigma=24[glow]",
  "[base][glow]blend=all_mode=screen:all_opacity=0.20,format=yuv420p[out]",
].join(";");

execFileSync(
  ffmpegBin,
  [
    "-y",
    "-i",
    tmpRaw,
    "-filter_complex",
    filterComplex,
    "-map",
    "[out]",
    "-map",
    "0:a",
    "-c:v",
    "libx264",
    "-crf",
    "16",
    "-preset",
    "medium",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    "-c:a",
    "copy",
    outPath,
  ],
  { cwd: root, stdio: "inherit" }
);

console.log(`Done! 4K 60fps fisheye master saved to: ${outPath}`);
