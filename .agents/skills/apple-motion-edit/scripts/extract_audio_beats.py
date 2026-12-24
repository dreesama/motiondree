"""Extract 320kbps MP3 audio and a 4fps timestamped contact sheet from a reference video.

Usage:
    python extract_audio_beats.py <reference.mp4> <output_dir> [ffmpeg_path]
"""
import glob
import os
import subprocess
import sys
import numpy as np
from PIL import Image, ImageDraw


def main():
    if len(sys.argv) < 3:
        print("Usage: python extract_audio_beats.py <video.mp4> <output_dir> [ffmpeg_bin]")
        sys.exit(1)

    video = sys.argv[1]
    out_dir = sys.argv[2]
    ffmpeg = sys.argv[3] if len(sys.argv) > 3 else "ffmpeg"

    frames_dir = os.path.join(out_dir, "frames_4fps")
    os.makedirs(frames_dir, exist_ok=True)

    audio_out = os.path.join(out_dir, "soundtrack.mp3")
    subprocess.run(
        [ffmpeg, "-y", "-i", video, "-vn", "-acodec", "libmp3lame", "-b:a", "320k", audio_out],
        check=True,
    )
    subprocess.run(
        [ffmpeg, "-y", "-i", video, "-vf", "fps=4,scale=240:-1", os.path.join(frames_dir, "f_%04d.jpg")],
        check=True,
    )

    files = sorted(glob.glob(os.path.join(frames_dir, "f_*.jpg")))
    cols = 8
    rows = (len(files) + cols - 1) // cols
    tw, th = 240, 180
    sheet = Image.new("RGB", (cols * tw, rows * th), (10, 10, 10))
    draw = ImageDraw.Draw(sheet)

    prev = None
    print("Major visual transitions (diff > 35):")
    for i, fp in enumerate(files):
        im = Image.open(fp).convert("RGB")
        arr = np.asarray(im, dtype=np.float32)
        if prev is not None:
            diff = float(np.mean(np.abs(arr - prev)))
            if diff > 35:
                t = i * 0.25
                print(f"  t={t:05.2f}s (frame@60fps={int(t * 60):4d}) diff={diff:.1f}")
        prev = arr

        r, c = divmod(i, cols)
        sheet.paste(im.resize((tw, th)), (c * tw, r * th))
        draw.rectangle([c * tw + 2, r * th + 2, c * tw + 74, r * th + 22], fill=(0, 0, 0))
        draw.text((c * tw + 6, r * th + 5), f"{i * 0.25:05.2f}s", fill=(255, 230, 80))

    sheet_path = os.path.join(out_dir, "timeline_sheet.jpg")
    sheet.save(sheet_path, quality=86)
    print(f"Saved audio: {audio_out}")
    print(f"Saved sheet: {sheet_path} ({len(files)} frames)")


if __name__ == "__main__":
    main()
