import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const PROTECTED_MASTERS = new Set([
  "dedicated-min-4k-v1.mp4",
  "dedicated-min-4k-v2.mp4",
  "dedicated-min-4k-v3.mp4",
]);

const requestedOut = process.argv[2] ?? "../dedicated-min-4k-v4.mp4";
const outPath = path.resolve(root, requestedOut);

// Hard pre-render guard: never overwrite v1..v3 masters (checked before mkdir or Remotion launch)
const normalizedBase = path.basename(outPath).toLowerCase();
const protectedResolved = [...PROTECTED_MASTERS].map((name) =>
  path.resolve(root, "..", name).toLowerCase()
);
if (
  PROTECTED_MASTERS.has(normalizedBase) ||
  protectedResolved.includes(outPath.toLowerCase())
) {
  console.error(
    `[ABORT] Refusing to overwrite protected master render: ${outPath}\n` +
      `Protected filenames: ${[...PROTECTED_MASTERS].join(", ")}. Write to dedicated-min-4k-v4.mp4 instead.`
  );
  process.exit(1);
}

function resolveBinary(candidates, label) {
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    `Could not locate ${label} binary. Checked:\n  - ${candidates.join("\n  - ")}`
  );
}

const tmpRaw = path.join(root, "out", "dedicated-overscan-raw.mp4");
const ffmpegBin = resolveBinary(
  [
    path.join(root, "node_modules", "ffmpeg-static", process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg"),
    path.join(root, "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe"),
  ],
  "ffmpeg"
);
const ffprobeBin = resolveBinary(
  [
    path.join(root, "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffprobe.exe"),
    path.join(root, "node_modules", "ffprobe-static", "bin", process.platform, process.arch, process.platform === "win32" ? "ffprobe.exe" : "ffprobe"),
  ],
  "ffprobe"
);
const remotionBin = resolveBinary(
  [
    path.join(root, "node_modules", ".bin", process.platform === "win32" ? "remotion.cmd" : "remotion"),
  ],
  "remotion CLI"
);

fs.mkdirSync(path.dirname(tmpRaw), { recursive: true });
fs.mkdirSync(path.dirname(outPath), { recursive: true });

console.log(`[0/2] Output target: ${outPath}`);
console.log(`[0/2] Using ffmpeg:  ${ffmpegBin}`);
console.log(`[0/2] Using ffprobe: ${ffprobeBin}`);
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

console.log("[2/2] Applying 4K subpixel radial optical fisheye + subtle chromatic dispersion + refined halation -> 2160x2160...");
// 3-channel radial optical wide-angle fisheye barrel distortion (k1=0.2500, k2=0.04) with ultra-refined +/-0.0035 lateral CA
// + clean native 2160x2160 center crop (crop=2160:2160:300:300) + silky highlight halation (0.68->0.48, sigma=26, opacity=0.17)
const filterComplex = [
  "[0:v]format=gbrp,split=3[r][g][b]",
  "[r]extractplanes=r,lenscorrection=cx=0.5:cy=0.5:k1=0.2535:k2=0.04:i=bilinear[rl]",
  "[g]extractplanes=g,lenscorrection=cx=0.5:cy=0.5:k1=0.2500:k2=0.04:i=bilinear[gl]",
  "[b]extractplanes=b,lenscorrection=cx=0.5:cy=0.5:k1=0.2465:k2=0.04:i=bilinear[bl]",
  "[gl][bl][rl]mergeplanes=0x001020:gbrp,format=rgb24,crop=2160:2160:(iw-2160)/2:(ih-2160)/2,split=2[base][glow_src]",
  "[glow_src]curves=all='0/0 0.68/0 1/0.48',gblur=sigma=26[glow]",
  "[base][glow]blend=all_mode=screen:all_opacity=0.17,format=yuv420p[out]",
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
