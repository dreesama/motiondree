import { execFileSync, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const require = createRequire(import.meta.url);

const DEFAULT_VERIFY_VIDEO = path.resolve(root, "../dedicated-min-4k-v4.mp4");
const DEFAULT_PREVIEW_SHEET = path.join(root, "out", "qa_preview_sheet.jpg");
const DEFAULT_WALKTHROUGH_SHEET =
  "C:\\Users\\james\\.gemini\\antigravity\\brain\\7da89cae-dd3e-48ed-931e-b572e4d187f2\\dedicated_v4_walkthrough_stills.jpg";

// Baseline immutable masters (recorded in orchestrator_1/BASELINE.md)
const PROTECTED_MASTERS = [
  {
    name: "dedicated-min-4k-v1.mp4",
    bytes: 39370070,
    sha256: "b66e3889c9c002181b72eda476074c78f2ce3805ed2995b0123f22e658c49e39",
  },
  {
    name: "dedicated-min-4k-v2.mp4",
    bytes: 42523078,
    sha256: "0ee4dbe81d2d1642e66289d5e093f8156bdae231f13e2a931afbcbe39153523d",
  },
  {
    name: "dedicated-min-4k-v3.mp4",
    bytes: 43827089,
    sha256: "e6b8d8e130944eb9bc0ee1284a11aa05b7e8679f686918bfec97c65dfc4d2064",
  },
];

// 30 frames (6x5 grid): all 10 scene entries/holds, peak zooms in S2/S4/S6/S7/S8/S9, and all 9 transition midpoints
const PREVIEW_SHOTS = [
  { frame: 48, label: "f0048 S1 FaceTime" },
  { frame: 92, label: "f0092 S1 Late" },
  { frame: 122, label: "f0122 T1 FT-VM" },
  { frame: 150, label: "f0150 S2 VM Entry" },
  { frame: 191, label: "f0191 S2 VM Peak" },
  { frame: 240, label: "f0240 T2 VM-Maps" },
  { frame: 268, label: "f0268 S3 Maps Entry" },
  { frame: 320, label: "f0320 S3 Maps Peak" },
  { frame: 384, label: "f0384 T3 Maps-Spd" },
  { frame: 414, label: "f0414 S4 Spd Entry" },
  { frame: 440, label: "f0440 S4 Spd Peak" },
  { frame: 475, label: "f0475 S4b FocusPk" },
  { frame: 496, label: "f0496 T4 Spd-Cnt" },
  { frame: 550, label: "f0550 S5 Cnt Hold" },
  { frame: 580, label: "f0580 S5 Cnt Fav" },
  { frame: 616, label: "f0616 T5 Cnt-Cal" },
  { frame: 648, label: "f0648 S6 Cal Entry" },
  { frame: 691, label: "f0691 S6 Cal Peak" },
  { frame: 738, label: "f0738 T6 Cal-Not" },
  { frame: 768, label: "f0768 S7 Not Entry" },
  { frame: 831, label: "f0831 S7 Not Peak" },
  { frame: 870, label: "f0870 T7 Not-Aud" },
  { frame: 900, label: "f0900 S8 Aud Entry" },
  { frame: 956, label: "f0956 S8 Aud Peak" },
  { frame: 1010, label: "f1010 T8 Aud-Vin" },
  { frame: 1038, label: "f1038 S9 Vin Entry" },
  { frame: 1073, label: "f1073 S9 Vin Peak" },
  { frame: 1124, label: "f1124 T9 Vin-FY" },
  { frame: 1205, label: "f1205 S10 ForYou" },
  { frame: 1245, label: "f1245 S10 Close" },
];

// 15 frames (5x3 grid): all 10 scenes + 5 key transition midpoints
const WALKTHROUGH_SHOTS = [
  { frame: 48, label: "f0048 S1 FaceTime" },
  { frame: 122, label: "f0122 T1 FT-VM" },
  { frame: 186, label: "f0186 S2 VoiceMemos" },
  { frame: 240, label: "f0240 T2 VM-Maps" },
  { frame: 320, label: "f0320 S3 Maps" },
  { frame: 440, label: "f0440 S4 Speed" },
  { frame: 496, label: "f0496 T4 Spd-Cnt" },
  { frame: 565, label: "f0565 S5 Contacts" },
  { frame: 691, label: "f0691 S6 Calendar" },
  { frame: 831, label: "f0831 S7 Notes" },
  { frame: 870, label: "f0870 T7 Not-Aud" },
  { frame: 956, label: "f0956 S8 AudioMsg" },
  { frame: 1073, label: "f1073 S9 Vinyl" },
  { frame: 1124, label: "f1124 T9 Vin-FY" },
  { frame: 1215, label: "f1215 S10 ForYou" },
];

function resolveBinary(candidates, label) {
  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    `Could not locate ${label} binary. Checked:\n  - ${candidates.filter(Boolean).join("\n  - ")}`
  );
}

function getBinaries() {
  const ffmpegBin = resolveBinary(
    [
      path.join(
        root,
        "node_modules",
        "ffmpeg-static",
        process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg"
      ),
      path.join(
        root,
        "node_modules",
        "@remotion",
        "compositor-win32-x64-msvc",
        "ffmpeg.exe"
      ),
    ],
    "ffmpeg"
  );
  const ffprobeBin = resolveBinary(
    [
      path.join(
        root,
        "node_modules",
        "@remotion",
        "compositor-win32-x64-msvc",
        "ffprobe.exe"
      ),
      path.join(
        root,
        "node_modules",
        "ffprobe-static",
        "bin",
        process.platform,
        process.arch,
        process.platform === "win32" ? "ffprobe.exe" : "ffprobe"
      ),
    ],
    "ffprobe"
  );
  return { ffmpegBin, ffprobeBin };
}

function resolveDrawtextFont() {
  const candidates = [
    "C:\\Windows\\Fonts\\consola.ttf",
    "C:\\Windows\\Fonts\\arial.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) {
      // Escape colon and backslashes for ffmpeg filtergraph option value
      return c.replace(/\\/g, "/").replace(/:/g, "\\:");
    }
  }
  return null;
}

function escapeDrawtext(text) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/:/g, "\\:")
    .replace(/'/g, "\\'");
}

function buildLabelFilter(label, fontPath) {
  const fontArg = fontPath ? `fontfile='${fontPath}':` : "";
  const safeText = escapeDrawtext(label);
  return [
    "drawbox=x=8:y=8:w=228:h=26:color=black@0.72:t=fill",
    `drawtext=${fontArg}text='${safeText}':fontcolor=white:fontsize=16:x=16:y=14`,
  ].join(",");
}

function parseArgs(argv) {
  const args = argv.slice(2);
  let mode = null;
  let videoPath = DEFAULT_VERIFY_VIDEO;
  let outPath = null;
  let sheetPath = DEFAULT_WALKTHROUGH_SHEET;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--help" || a === "-h") {
      return { help: true };
    } else if (a === "--preview") {
      mode = "preview";
    } else if (a === "--verify") {
      mode = "verify";
      if (i + 1 < args.length && !args[i + 1].startsWith("--")) {
        videoPath = path.resolve(root, args[++i]);
      }
    } else if (a === "--out") {
      if (i + 1 >= args.length) throw new Error("--out requires a file path");
      outPath = path.resolve(root, args[++i]);
    } else if (a === "--sheet") {
      if (i + 1 >= args.length) throw new Error("--sheet requires a file path");
      sheetPath = path.resolve(root, args[++i]);
    } else if (!a.startsWith("--") && mode === "verify") {
      videoPath = path.resolve(root, a);
    } else {
      throw new Error(`Unknown argument: ${a}`);
    }
  }

  if (!mode) {
    mode = "preview";
  }

  return {
    help: false,
    mode,
    videoPath,
    outPath: outPath ?? DEFAULT_PREVIEW_SHEET,
    sheetPath,
  };
}

async function renderPreviewFrames(shots, rawDir) {
  const bundlerEntry = path.join(root, "node_modules", "@remotion", "bundler", "dist", "index.js");
  const rendererEntry = path.join(root, "node_modules", "@remotion", "renderer", "dist", "index.js");

  if (fs.existsSync(bundlerEntry) && fs.existsSync(rendererEntry)) {
    let serveUrl = null;
    let browser = null;
    try {
      const bundler = await import(pathToFileURL(bundlerEntry).href);
      const renderer = await import(pathToFileURL(rendererEntry).href);

      console.log("[preview] Bundling src/index.ts once via @remotion/bundler...");
      serveUrl = await bundler.bundle({
        entryPoint: path.join(root, "src", "index.ts"),
        onProgress: (p) => {
          if (p === 100) console.log("[preview] Bundle complete (100%).");
        },
      });

      console.log("[preview] Opening headless Chrome (ANGLE) for fast still batch...");
      browser = await renderer.openBrowser("chrome", {
        chromiumOptions: { gl: "angle" },
      });

      const composition = await renderer.selectComposition({
        serveUrl,
        id: "DedicatedSquare4KOverscan",
        puppeteerInstance: browser,
        chromiumOptions: { gl: "angle" },
      });

      for (let i = 0; i < shots.length; i++) {
        const shot = shots[i];
        const rawPng = path.join(rawDir, `raw_${String(i).padStart(2, "0")}.png`);
        process.stdout.write(
          `\r[preview] Rendering still ${i + 1}/${shots.length}: ${shot.label} (frame ${shot.frame})...   `
        );
        await renderer.renderStill({
          composition,
          serveUrl,
          output: rawPng,
          frame: shot.frame,
          scale: 0.5,
          imageFormat: "png",
          overwrite: true,
          puppeteerInstance: browser,
          chromiumOptions: { gl: "angle" },
        });
      }
      process.stdout.write("\n");
      return;
    } catch (err) {
      console.warn(
        `\n[preview] Programmatic @remotion/renderer path failed (${err.message}); falling back to remotion CLI...`
      );
    } finally {
      if (browser) {
        try {
          await browser.close({ silent: true });
        } catch {
          // ignore close errors
        }
      }
      if (serveUrl && fs.existsSync(serveUrl)) {
        try {
          fs.rmSync(serveUrl, { recursive: true, force: true });
        } catch {
          // ignore cleanup errors
        }
      }
    }
  }

  const remotionBin = resolveBinary(
    [
      path.join(
        root,
        "node_modules",
        ".bin",
        process.platform === "win32" ? "remotion.cmd" : "remotion"
      ),
    ],
    "remotion CLI"
  );

  for (let i = 0; i < shots.length; i++) {
    const shot = shots[i];
    const rawPng = path.join(rawDir, `raw_${String(i).padStart(2, "0")}.png`);
    console.log(`[preview] CLI still ${i + 1}/${shots.length}: ${shot.label}`);
    execFileSync(
      remotionBin,
      [
        "still",
        "src/index.ts",
        "DedicatedSquare4KOverscan",
        rawPng,
        `--frame=${shot.frame}`,
        "--scale=0.5",
        "--gl=angle",
      ],
      { cwd: root, stdio: "inherit", shell: process.platform === "win32" }
    );
  }
}

async function runPreview(outPath) {
  const { ffmpegBin } = getBinaries();
  const fontPath = resolveDrawtextFont();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "qa_dedicated_preview_"));
  const rawDir = path.join(tmpDir, "raw");
  const tileDir = path.join(tmpDir, "tiles");
  fs.mkdirSync(rawDir, { recursive: true });
  fs.mkdirSync(tileDir, { recursive: true });
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  try {
    await renderPreviewFrames(PREVIEW_SHOTS, rawDir);

    console.log(
      "[preview] Applying 1:1 fisheye crop (k1=0.25, k2=0.04, crop=1080:1080:150:150) & labeling tiles..."
    );
    for (let i = 0; i < PREVIEW_SHOTS.length; i++) {
      const shot = PREVIEW_SHOTS[i];
      const rawPng = path.join(rawDir, `raw_${String(i).padStart(2, "0")}.png`);
      const tilePng = path.join(tileDir, `tile_${String(i).padStart(2, "0")}.png`);
      const vf = [
        "lenscorrection=cx=0.5:cy=0.5:k1=0.25:k2=0.04:i=bilinear",
        "crop=1080:1080:150:150",
        "scale=432:432:flags=lanczos",
        buildLabelFilter(shot.label, fontPath),
      ].join(",");
      execFileSync(
        ffmpegBin,
        ["-v", "error", "-y", "-i", rawPng, "-vf", vf, tilePng],
        { cwd: root }
      );
    }

    console.log(`[preview] Assembling 6x5 contact sheet -> ${outPath}`);
    execFileSync(
      ffmpegBin,
      [
        "-v",
        "error",
        "-y",
        "-i",
        path.join(tileDir, "tile_%02d.png"),
        "-vf",
        "tile=6x5:padding=4:margin=4:color=0x111116",
        "-q:v",
        "3",
        outPath,
      ],
      { cwd: root }
    );
    console.log(`[preview] PASS — Preview contact sheet saved to: ${outPath}`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function sha256File(filePath) {
  const hash = crypto.createHash("sha256");
  const fd = fs.openSync(filePath, "r");
  const buf = Buffer.allocUnsafe(1024 * 1024);
  try {
    let bytesRead = 0;
    while ((bytesRead = fs.readSync(fd, buf, 0, buf.length, null)) > 0) {
      hash.update(buf.subarray(0, bytesRead));
    }
  } finally {
    fs.closeSync(fd);
  }
  return hash.digest("hex");
}

function median(values) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

function verifyStreamSpecs(ffprobeBin, videoPath) {
  console.log(`[verify] Probing streams via ffprobe: ${videoPath}`);
  const raw = execFileSync(
    ffprobeBin,
    [
      "-v",
      "error",
      "-show_format",
      "-show_streams",
      "-count_frames",
      "-print_format",
      "json",
      videoPath,
    ],
    { cwd: root, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }
  );
  const probe = JSON.parse(raw);
  const streams = probe.streams ?? [];
  const vStream = streams.find((s) => s.codec_type === "video");
  const aStream = streams.find((s) => s.codec_type === "audio");

  if (!vStream) throw new Error("Missing video stream");
  if (!aStream) throw new Error("Missing audio stream");

  const width = Number(vStream.width);
  const height = Number(vStream.height);
  const rFrameRate = vStream.r_frame_rate;
  const nbFrames = Number(vStream.nb_read_frames ?? vStream.nb_frames);
  const vDuration = Number(vStream.duration ?? probe.format?.duration);

  const aCodec = aStream.codec_name;
  const aChannels = Number(aStream.channels);
  const aLayout = aStream.channel_layout;
  const aSampleRate = Number(aStream.sample_rate);

  const errors = [];
  if (width !== 2160 || height !== 2160) {
    errors.push(`Expected 2160x2160 video, got ${width}x${height}`);
  }
  if (rFrameRate !== "60/1") {
    errors.push(`Expected r_frame_rate=60/1, got ${rFrameRate}`);
  }
  if (nbFrames !== 1260) {
    errors.push(`Expected 1260 video frames, got ${nbFrames}`);
  }
  if (!Number.isFinite(vDuration) || Math.abs(vDuration - 21.0) > 0.05) {
    errors.push(`Expected 21.00s video duration, got ${vDuration}`);
  }
  if (aCodec !== "aac") {
    errors.push(`Expected aac audio codec, got ${aCodec}`);
  }
  if (aChannels !== 2 || aLayout !== "stereo") {
    errors.push(`Expected stereo (2ch) audio, got ${aChannels}ch (${aLayout})`);
  }
  if (aSampleRate !== 48000) {
    errors.push(`Expected 48000 Hz audio sample rate, got ${aSampleRate}`);
  }

  console.log(
    `[verify] Stream summary: ${width}x${height} @ ${rFrameRate}, ${nbFrames} frames, ` +
      `${vDuration.toFixed(3)}s | audio: ${aCodec} ${aLayout} ${aSampleRate} Hz`
  );
  if (errors.length > 0) {
    throw new Error(`Stream verification failed:\n  - ${errors.join("\n  - ")}`);
  }
}

function verifyProtectedMasters() {
  console.log("[verify] Checking protected v1..v3 masters remain untouched...");
  const errors = [];
  for (const m of PROTECTED_MASTERS) {
    const filePath = path.resolve(root, "..", m.name);
    if (!fs.existsSync(filePath)) {
      errors.push(`Missing protected master: ${filePath}`);
      continue;
    }
    const stat = fs.statSync(filePath);
    if (stat.size <= 0 || stat.size !== m.bytes) {
      errors.push(
        `${m.name} size mismatch: expected ${m.bytes} bytes, got ${stat.size} bytes`
      );
      continue;
    }
    const actualHash = sha256File(filePath);
    if (actualHash !== m.sha256) {
      errors.push(
        `${m.name} SHA256 mismatch: expected ${m.sha256}, got ${actualHash}`
      );
      continue;
    }
    console.log(
      `[verify]   OK ${m.name}: ${stat.size.toLocaleString()} bytes, SHA256 ${actualHash.slice(0, 12)}...`
    );
  }
  if (errors.length > 0) {
    throw new Error(
      `Protected master integrity check failed:\n  - ${errors.join("\n  - ")}`
    );
  }
}

function verifyFrameDiffSmoothness(ffmpegBin, videoPath) {
  console.log("[verify] Computing per-frame L1 diff across all 1260 frames...");
  const W = 160;
  const H = 160;
  const frameBytes = W * H;

  const res = spawnSync(
    ffmpegBin,
    [
      "-v",
      "error",
      "-i",
      videoPath,
      "-vf",
      `scale=${W}:${H}:flags=area`,
      "-f",
      "rawvideo",
      "-pix_fmt",
      "gray",
      "-",
    ],
    { cwd: root, maxBuffer: 128 * 1024 * 1024 }
  );

  if (res.status !== 0) {
    throw new Error(
      `ffmpeg rawvideo decode failed (exit ${res.status}): ${res.stderr?.toString("utf8") ?? ""}`
    );
  }

  const buf = res.stdout;
  const nFrames = Math.floor(buf.length / frameBytes);
  if (nFrames !== 1260) {
    throw new Error(`Expected 1260 decoded gray frames, got ${nFrames}`);
  }

  const diffs = new Float64Array(nFrames - 1);
  for (let f = 1; f < nFrames; f++) {
    let sum = 0;
    const prevOff = (f - 1) * frameBytes;
    const curOff = f * frameBytes;
    for (let i = 0; i < frameBytes; i++) {
      sum += Math.abs(buf[curOff + i] - buf[prevOff + i]);
    }
    diffs[f - 1] = sum / frameBytes;
  }

  let maxDiff = 0;
  let maxFrame = 1;
  let sumDiff = 0;
  for (let i = 0; i < diffs.length; i++) {
    const d = diffs[i];
    sumDiff += d;
    if (d > maxDiff) {
      maxDiff = d;
      maxFrame = i + 1;
    }
  }
  const meanDiff = sumDiff / diffs.length;
  const sorted = Array.from(diffs).sort((a, b) => a - b);
  const p95Diff = sorted[Math.floor(sorted.length * 0.95)];
  const p99Diff = sorted[Math.floor(sorted.length * 0.99)];

  // Detect isolated 1-frame flicker/pops or hard single-frame cuts
  const pops = [];
  for (let f = 1; f < nFrames - 1; f++) {
    const inDiff = diffs[f - 1];
    const outDiff = diffs[f];
    const neighbors = [];
    for (const k of [f - 3, f - 2, f + 1, f + 2]) {
      if (k >= 0 && k < diffs.length) neighbors.push(diffs[k]);
    }
    const localMed = median(neighbors);
    const localMax = Math.max(diffs[f - 2] ?? 0, diffs[f + 1] ?? 0);
    const minPair = Math.min(inDiff, outDiff);

    if (
      minPair > Math.max(8.0, 2.5 * localMed) &&
      minPair > localMax * 1.8
    ) {
      pops.push({
        frame: f,
        type: "isolated_pop",
        inDiff: +inDiff.toFixed(2),
        outDiff: +outDiff.toFixed(2),
        localMed: +localMed.toFixed(2),
      });
    }
  }
  for (let i = 0; i < diffs.length; i++) {
    if (diffs[i] > 35.0) {
      pops.push({
        frame: i + 1,
        type: "hard_step",
        diff: +diffs[i].toFixed(2),
      });
    }
  }

  console.log(
    `[verify] Frame-diff stats (${nFrames} frames): max=${maxDiff.toFixed(2)} (at f${maxFrame}), ` +
      `mean=${meanDiff.toFixed(2)}, p95=${p95Diff.toFixed(2)}, p99=${p99Diff.toFixed(2)}, pops=${pops.length}`
  );

  if (pops.length > 0) {
    throw new Error(
      `Frame-diff smoothness check detected ${pops.length} pop(s): ${JSON.stringify(pops)}`
    );
  }
}

function extractWalkthroughSheet(ffmpegBin, videoPath, sheetPath) {
  console.log(
    `[verify] Extracting 15-tile (5x3) walkthrough sheet -> ${sheetPath}`
  );
  const fontPath = resolveDrawtextFont();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "qa_dedicated_verify_"));
  fs.mkdirSync(path.dirname(sheetPath), { recursive: true });

  try {
    const selectExpr = WALKTHROUGH_SHOTS.map((s) => `eq(n\\,${s.frame})`).join("+");
    const rawPattern = path.join(tmpDir, "raw_%02d.png");

    // Single exact-frame pass (1-based %02d output from select)
    execFileSync(
      ffmpegBin,
      [
        "-v",
        "error",
        "-y",
        "-i",
        videoPath,
        "-vf",
        `select='${selectExpr}',scale=480:480:flags=lanczos`,
        "-vsync",
        "0",
        rawPattern,
      ],
      { cwd: root }
    );

    for (let i = 0; i < WALKTHROUGH_SHOTS.length; i++) {
      const idx = String(i + 1).padStart(2, "0");
      const rawPng = path.join(tmpDir, `raw_${idx}.png`);
      if (!fs.existsSync(rawPng)) {
        throw new Error(`Expected extracted frame ${rawPng} missing`);
      }
      const tilePng = path.join(tmpDir, `tile_${idx}.png`);
      execFileSync(
        ffmpegBin,
        [
          "-v",
          "error",
          "-y",
          "-i",
          rawPng,
          "-vf",
          buildLabelFilter(WALKTHROUGH_SHOTS[i].label, fontPath),
          tilePng,
        ],
        { cwd: root }
      );
    }

    execFileSync(
      ffmpegBin,
      [
        "-v",
        "error",
        "-y",
        "-i",
        path.join(tmpDir, "tile_%02d.png"),
        "-vf",
        "tile=5x3:padding=4:margin=4:color=0x111116",
        "-q:v",
        "3",
        sheetPath,
      ],
      { cwd: root }
    );
    console.log(`[verify] Walkthrough contact sheet saved to: ${sheetPath}`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function runVerify(videoPath, sheetPath) {
  const { ffmpegBin, ffprobeBin } = getBinaries();
  if (!fs.existsSync(videoPath)) {
    throw new Error(`Target video does not exist: ${videoPath}`);
  }
  const stat = fs.statSync(videoPath);
  if (stat.size <= 0) {
    throw new Error(`Target video is empty: ${videoPath}`);
  }
  console.log(
    `[verify] Target: ${videoPath} (${stat.size.toLocaleString()} bytes)`
  );

  verifyStreamSpecs(ffprobeBin, videoPath);
  verifyProtectedMasters();
  verifyFrameDiffSmoothness(ffmpegBin, videoPath);
  extractWalkthroughSheet(ffmpegBin, videoPath, sheetPath);
  console.log("[verify] ALL CHECKS PASSED.");
}

async function main() {
  const opts = parseArgs(process.argv);
  if (opts.help) {
    console.log(
      [
        "Usage:",
        "  node scripts/qa_dedicated.mjs --preview [--out <sheet.jpg>]",
        "  node scripts/qa_dedicated.mjs --verify [videoPath] [--sheet <walkthrough.jpg>]",
      ].join("\n")
    );
    return;
  }

  if (opts.mode === "preview") {
    await runPreview(opts.outPath);
  } else {
    runVerify(opts.videoPath, opts.sheetPath);
  }
}

main().catch((err) => {
  console.error(`\n[ERROR] ${err.stack || err.message}`);
  process.exit(1);
});
