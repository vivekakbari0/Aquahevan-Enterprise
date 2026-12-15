"""Generate a shared low-bandwidth preview from the existing catalogue photographs."""
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import subprocess

from PIL import Image, ImageCms

ROOT = Path(__file__).resolve().parents[1]
CELL = 96
COLUMNS = 8
products = json.loads(subprocess.check_output(
    ["node", "--input-type=module", "-e", """
import { productsData } from './src/data/productsData.js';
import { showroomImage } from './src/data/showroomImages.js';
console.log(JSON.stringify(productsData.map(p => [p.id, showroomImage(p)])));
"""], cwd=ROOT
))
rows = (len(products) + COLUMNS - 1) // COLUMNS
atlas = Image.new("RGBA", (COLUMNS * CELL, rows * CELL))
positions = {}
for index, (product_id, url) in enumerate(products):
    x, y = index % COLUMNS * CELL, index // COLUMNS * CELL
    with Image.open(ROOT / "public" / url.lstrip("/")) as source:
        photo = source.convert("RGBA")
        if source.info.get("icc_profile"):
            rgb = ImageCms.profileToProfile(
                photo.convert("RGB"),
                ImageCms.ImageCmsProfile(BytesIO(source.info["icc_profile"])),
                ImageCms.createProfile("sRGB"),
            )
            rgb.putalpha(photo.getchannel("A"))
            photo = rgb
        photo.thumbnail((CELL - 2, CELL - 2), Image.Resampling.LANCZOS)
        atlas.alpha_composite(photo, (x + (CELL - photo.width) // 2, y + (CELL - photo.height) // 2))
    positions[product_id] = [x, y]
buffer = BytesIO()
atlas.save(buffer, "WEBP", quality=67, method=6)
data = buffer.getvalue()
name = f"product-contact-sheet-{sha256(data).hexdigest()[:12]}.webp"
path = ROOT / "public" / "images" / "responsive" / name
path.write_bytes(data)
manifest = {"src": f"/images/responsive/{name}", "width": atlas.width, "height": atlas.height, "cell": CELL, "positions": positions}
(ROOT / "src" / "data" / "catalogue-thumbnails.json").write_text(json.dumps(manifest, indent=2) + "\n")
print(f"{len(positions)} catalogue thumbnails, {len(data):,} bytes")
