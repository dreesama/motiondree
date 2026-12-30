import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outPath = path.resolve(root, process.argv[2] ?? "../hongkong-gyj-4k-v1.mp4");
const tmpRaw = path.join(root, "out", "hongkong-4k-raw.mp4");
const ffmpegBin = path.join(root, "node_modules", "ffmpeg-static", "ffmpeg.exe");
const remotionBin = path.join(
  root,
  "node_modules",
  ".bin",
  process.platform === "win32" ? "remotion.cmd" : "remotion"
);

fs.mkdirSync(path.dirname(tmpRaw), { recursive: true });
fs.mkdirSync(path.dirname(outPath), { recursive: true });

console.log("[1/2] Rendering 2880x2160 4K 60fps Hong Kong Nocturne looping master...");
execFileSync(
  remotionBin,
  [
    "render",
    "src/index.ts",
    "HongKong4x3",
    tmpRaw,
    "--codec=h264",
    "--crf=13",
    "--pixel-format=yuv420p",
    "--gl=angle",
    "--concurrency=4",
  ],
  { cwd: root, stdio: "inherit", shell: process.platform === "win32" }
);

console.log("[2/2] Applying subtle 35mm CineStill 800T warm tungsten-crimson highlight halation...");
// Authentic 35mm CineStill 800T cinema halation: explicit gbrp planar RGB on BOTH inputs to blend
// preserves 100% exact deep emerald-jade shadows with warm red-amber bloom ONLY on brightest highlights!
const filterComplex = [
  "[0:v]format=gbrp,split=2[base][hi]",
  "[hi]curves=r='0/0 0.62/0 1/0.72':g='0/0 0.68/0 1/0.46':b='0/0 0.74/0 1/0.24',gblur=sigma=26,format=gbrp[hal]",
  "[base][hal]blend=all_mode=screen:all_opacity=0.20,format=yuv420p[out]",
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

try {
  fs.unlinkSync(tmpRaw);
} catch {}

console.log(`Done! 4K 60fps looping master saved to: ${outPath}`);
