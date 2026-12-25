"""Turn a screenshot or a clip into web-sized files for the site.

  python tools/add_media.py picture.png gallery/new-kraken
  python tools/add_media.py capture.gif clips/kraken-fight

Pictures become one .webp. GIFs and videos become a silent looping .mp4 plus
a .webp still. Needs Pillow (pip install pillow), and ffmpeg for clips.
"""
import subprocess
import sys
from pathlib import Path

MEDIA = Path(__file__).resolve().parent.parent / "assets" / "media"
CLIPS = {".gif", ".mp4", ".webm", ".avi", ".mov", ".mkv"}


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    source, name = Path(sys.argv[1]), sys.argv[2]
    out = MEDIA / name
    if not out.resolve().is_relative_to(MEDIA):
        sys.exit("The name must stay inside assets/media.")
    if out.with_suffix(".webp").exists():
        sys.exit(f"{name} exists already. Pick a new name, so older posts keep their picture.")
    out.parent.mkdir(parents=True, exist_ok=True)

    if source.suffix.lower() in CLIPS:
        size = "scale='trunc(min(1280,iw)/2)*2':-2"
        subprocess.run(["ffmpeg", "-v", "error", "-i", source, "-an", "-vf", size,
                        "-c:v", "libx264", "-crf", "25", "-preset", "slow", "-pix_fmt", "yuv420p",
                        "-movflags", "+faststart", out.with_suffix(".mp4")], check=True)
        still = out.with_suffix(".still.png")
        subprocess.run(["ffmpeg", "-v", "error", "-i", out.with_suffix(".mp4"),
                        "-frames:v", "1", still], check=True)
        save(still, out.with_suffix(".webp"))
        still.unlink()
    else:
        save(source, out.with_suffix(".webp"))
    print(f"Saved. Use it as: {name}")


def save(source: Path, target: Path) -> None:
    from PIL import Image
    with Image.open(source) as picture:
        picture = picture.convert("RGB")
        picture.thumbnail((1600, 1600))
        picture.save(target, quality=84, method=6)


if __name__ == "__main__":
    main()
