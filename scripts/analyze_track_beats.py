"""Download official Apple Music 30s preview of The Weeknd & Playboi Carti 'Timeless',
convert to 26.00s 320kbps MP3, and extract exact 60fps FFT bass energy & beat transients
into src/noir/beatMap.ts.
"""
import json
import os
import subprocess
import urllib.parse
import urllib.request
import wave
import numpy as np

STUDIO_DIR = r"c:\Users\james\Downloads\motionsss\apple-motion-studio"
FFMPEG = os.path.join(STUDIO_DIR, "node_modules", "ffmpeg-static", "ffmpeg.exe")
AUDIO_DIR = os.path.join(STUDIO_DIR, "public", "audio")
PHOTO_DIR = os.path.join(STUDIO_DIR, "public", "photos")
NOIR_DIR = os.path.join(STUDIO_DIR, "src", "noir")
os.makedirs(AUDIO_DIR, exist_ok=True)
os.makedirs(NOIR_DIR, exist_ok=True)

FPS = 60
DURATION_SEC = 26.0
TOTAL_FRAMES = int(FPS * DURATION_SEC)  # 1560

headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

# 1. Query Apple Music Search API for original The Weeknd & Playboi Carti - Timeless
q = "https://itunes.apple.com/search?" + urllib.parse.urlencode({
    "term": "Timeless The Weeknd Playboi Carti",
    "entity": "song",
    "limit": 10,
})
req = urllib.request.Request(q, headers=headers)
with urllib.request.urlopen(req, timeout=20) as r:
    results = json.loads(r.read().decode()).get("results", [])

chosen = None
for item in results:
    title = item.get("trackName", "")
    artist = item.get("artistName", "")
    if "Timeless" in title and "Weeknd" in artist and "Remix" not in title and item.get("previewUrl"):
        chosen = item
        break
if not chosen:
    for item in results:
        if "Timeless" in item.get("trackName", "") and item.get("previewUrl"):
            chosen = item
            break

if not chosen:
    raise RuntimeError("Could not find Timeless preview on Apple Music API")

print("Selected track:", chosen.get("artistName"), "-", chosen.get("trackName"))
print("Album:", chosen.get("collectionName"))
print("Preview URL:", chosen.get("previewUrl"))

raw_m4a = os.path.join(AUDIO_DIR, "timeless_preview.m4a")
mp3_out = os.path.join(AUDIO_DIR, "noir-timeless.mp3")
wav_tmp = os.path.join(AUDIO_DIR, "noir-timeless-tmp.wav")

with urllib.request.urlopen(urllib.request.Request(chosen["previewUrl"], headers=headers), timeout=30) as resp:
    with open(raw_m4a, "wb") as f:
        f.write(resp.read())

# Also grab official 1400x1400 album art for Timeless
art_url = chosen.get("artworkUrl100", "").replace("100x100bb.jpg", "1400x1400bb.jpg")
if art_url:
    with urllib.request.urlopen(urllib.request.Request(art_url, headers=headers), timeout=20) as resp:
        with open(os.path.join(PHOTO_DIR, "album_timeless.jpg"), "wb") as f:
            f.write(resp.read())
    print("Saved official Timeless artwork: album_timeless.jpg")

# 2. Convert to exact 26.00s 320kbps MP3 (with smooth 0.15s fade-in and 0.6s fade-out) + mono 22050Hz WAV for FFT
subprocess.run([
    FFMPEG, "-y", "-i", raw_m4a, "-t", f"{DURATION_SEC:.2f}",
    "-af", "afade=t=in:st=0:d=0.15,afade=t=out:st=25.2:d=0.8",
    "-acodec", "libmp3lame", "-b:a", "320k", mp3_out
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

subprocess.run([
    FFMPEG, "-y", "-i", mp3_out, "-ac", "1", "-ar", "22050", "-sample_fmt", "s16", wav_tmp
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# 3. Real STFT / FFT bass-band (25-150 Hz) + high-hat/snare (2500-8000 Hz) energy extraction per 60fps video frame!
with wave.open(wav_tmp, "rb") as wf:
    sr = wf.getframerate()
    n_frames_wav = wf.getnframes()
    pcm = np.frombuffer(wf.readframes(n_frames_wav), dtype=np.int16).astype(np.float32) / 32768.0

win_size = 1024
hann = np.hanning(win_size)
freqs = np.fft.rfftfreq(win_size, d=1.0 / sr)
bass_mask = (freqs >= 25.0) & (freqs <= 155.0)
high_mask = (freqs >= 2200.0) & (freqs <= 8500.0)

bass_raw = np.zeros(TOTAL_FRAMES, dtype=np.float32)
high_raw = np.zeros(TOTAL_FRAMES, dtype=np.float32)

for f_idx in range(TOTAL_FRAMES):
    center = int((f_idx / FPS) * sr)
    start = max(0, center - win_size // 2)
    seg = pcm[start : start + win_size]
    if len(seg) < win_size:
        seg = np.pad(seg, (0, win_size - len(seg)))
    spec = np.abs(np.fft.rfft(seg * hann))
    bass_raw[f_idx] = float(np.sqrt(np.mean(spec[bass_mask] ** 2)))
    high_raw[f_idx] = float(np.sqrt(np.mean(spec[high_mask] ** 2)))

# Normalize robustly via 97th percentile & light exponential decay smoothing for buttery visual pump
def normalize_smooth(arr, decay=0.72):
    p97 = float(np.percentile(arr, 97)) or 1.0
    norm = np.clip(arr / p97, 0.0, 1.0)
    out = np.zeros_like(norm)
    val = 0.0
    for i, x in enumerate(norm):
        val = max(float(x), val * decay)
        out[i] = val
    return np.round(out, 3)

bass_env = normalize_smooth(bass_raw, decay=0.78)
high_env = normalize_smooth(high_raw, decay=0.68)

# Spectral-flux beat onset detection (minimum 18 frames = 0.30s spacing between major hits)
flux = np.maximum(0.0, np.diff(bass_raw, prepend=bass_raw[0]))
thresh = float(np.percentile(flux, 86))
beat_frames = []
last_b = -30
for i in range(6, TOTAL_FRAMES - 12):
    if flux[i] >= thresh and (i - last_b) >= 18:
        # Local peak within +/-4 frames
        if flux[i] == np.max(flux[max(0, i - 4) : min(TOTAL_FRAMES, i + 5)]):
            beat_frames.append(int(i))
            last_b = i

print(f"Extracted {TOTAL_FRAMES} FFT frames | {len(beat_frames)} beat peaks")
print("First 18 beat frames:", beat_frames[:18])

# Clean up temp files
for tmp in [raw_m4a, wav_tmp]:
    if os.path.exists(tmp):
        os.remove(tmp)

# Write src/noir/beatMap.ts
ts_path = os.path.join(NOIR_DIR, "beatMap.ts")
with open(ts_path, "w", encoding="utf-8") as f:
    f.write("// Auto-generated 60fps FFT audio analysis for 'Timeless' (26.00s = 1560 frames)\n")
    f.write(f"export const NOIR_TRACK_TITLE = {json.dumps(chosen.get('trackName', 'Timeless'))};\n")
    f.write(f"export const NOIR_TRACK_ARTIST = {json.dumps(chosen.get('artistName', 'The Weeknd & Playboi Carti'))};\n")
    f.write(f"export const BASS_ENERGY: readonly number[] = {json.dumps([round(float(x), 3) for x in bass_env])};\n")
    f.write(f"export const HIGH_ENERGY: readonly number[] = {json.dumps([round(float(x), 3) for x in high_env])};\n")
    f.write(f"export const BEAT_FRAMES: readonly number[] = {json.dumps(beat_frames)};\n\n")
    f.write("export function getBass(frame: number): number {\n")
    f.write("  const idx = Math.max(0, Math.min(BASS_ENERGY.length - 1, Math.round(frame)));\n")
    f.write("  return BASS_ENERGY[idx] ?? 0;\n")
    f.write("}\n\n")
    f.write("export function getHigh(frame: number): number {\n")
    f.write("  const idx = Math.max(0, Math.min(HIGH_ENERGY.length - 1, Math.round(frame)));\n")
    f.write("  return HIGH_ENERGY[idx] ?? 0;\n")
    f.write("}\n\n")
    f.write("/** Returns a 0..1 smooth impulse peaking sharply right on each real musical beat transient */\n")
    f.write("export function getBeatPulse(frame: number, decayFrames = 10): number {\n")
    f.write("  let best = 0;\n")
    f.write("  for (let i = 0; i < BEAT_FRAMES.length; i++) {\n")
    f.write("    const d = frame - BEAT_FRAMES[i];\n")
    f.write("    if (d >= 0 && d < decayFrames * 2.5) {\n")
    f.write("      const p = Math.exp(-d / decayFrames);\n")
    f.write("      if (p > best) best = p;\n")
    f.write("    }\n")
    f.write("  }\n")
    f.write("  return best;\n")
    f.write("}\n")

print("Wrote:", ts_path)
