"""Rebuild the showroom derivatives using Pillow 13 (libwebp and libavif)."""
from pathlib import Path
from io import BytesIO
import json
import subprocess

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
DEST = PUBLIC / "images/responsive"
DEST.mkdir(exist_ok=True)
catalogue = subprocess.check_output(["node", "--input-type=module", "-e", """
import { productsData } from './src/data/productsData.js';
import { showroomImage } from './src/data/showroomImages.js';
import { catalogues } from './src/data/catalogues.js';
console.log(JSON.stringify([
  ...productsData.map(p => showroomImage(p)),
  ...catalogues.map(c => c.cover.src),
]));
"""], cwd=ROOT)
paths = set(json.loads(catalogue))
paths.update("/assets/editorial/" + name for name in [
    "aqualux-overhead-shower-640.webp", "aquahevan-hand-shower-640.webp",
    "aquahevan-health-faucet-640.webp", "aquaround-isolated-720.webp",
])
manifest = {}
for url in sorted(paths):
    source = PUBLIC / url.lstrip("/")
    with Image.open(source) as original:
        width, height = original.size
        cover = "/catalogues/" in url
        # Square, contain-fit grid cards occupy ~118–376 CSS px. Scale the
        # portrait width by its aspect ratio so fine details get the same DPR.
        ratio = min(1, width / height)
        targets = [round(slot * ratio) for slot in (160, 320, 480, 640, 960)]
        if cover or "editorial/" in url:
            targets = [240, 320, 480, 640, 768, 960]
        hero = source.stem == "mortise-door-handle-9015"
        candidates = sorted({w for w in targets if w < width * .88} | {width})
        if source.stem in {"knob-1005", "knob-1016"}:
            candidates = sorted({*candidates, 112})
        widths = []
        for w in candidates:
            pixels = original.resize((w, round(height * w / width)), Image.Resampling.LANCZOS)
            buf = BytesIO()
            profile = {"icc_profile": original.info["icc_profile"]} if original.info.get("icc_profile") else {}
            pixels.save(buf, "WEBP", quality=88 if cover else 85, method=6, **profile)
            if len(buf.getvalue()) < source.stat().st_size * .87:
                (DEST / f"{source.stem}-{w}.webp").write_bytes(buf.getvalue())
                widths.append(w)
            if hero and w >= 320:
                pixels.save(DEST / f"{source.stem}-{w}.avif", quality=58,
                            subsampling="4:4:4", speed=6, **profile)
        manifest[url] = {"width": width, "height": height, "widths": widths}
        if hero:
            manifest[url]["avif"] = [w for w in candidates if w >= 320]
(ROOT / "src/data/responsive-images.json").write_text(json.dumps(manifest, indent=2) + "\n")
