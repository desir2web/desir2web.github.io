"""Rebuild optimized WebP assets from originals saved in ignored tmp/.

Requires Pillow. Full-resolution artwork and screenshot transparency are kept.
Run once on originals; reruns use the saved originals, never compressed output.
"""
from pathlib import Path
import json
import re
import shutil
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'assets'
WORK = ROOT / 'tmp/raster-optimization'
BACKUP = WORK / 'originals'
BACKUP.mkdir(parents=True, exist_ok=True)
manifest_path = WORK / 'sources.json'
if manifest_path.exists():
    sources = json.loads(manifest_path.read_text())
else:
    sources = [str(p.relative_to(ASSETS)) for p in ASSETS.rglob('*')
               if p.suffix.lower() in ('.png', '.webp')]
    manifest_path.write_text(json.dumps(sources, indent=2))

ECHO = {'portrait-metal.webp', 'skull-engine.webp', 'serpent-exhaust.webp',
        'wing-wheel.webp', 'expertise-detailed-hover.webp', 'gauntlet.webp'}
MAIN = {'portrait-v6.png', 'skull-engine-v5.webp', 'serpent-exhaust-v5.webp',
        'wing-wheel-v5.webp', 'expertise-v5.webp', 'gauntlet-v5.webp'}
report = []
responsive = {}

for name in sources:
    source = BACKUP / 'assets' / name
    target = (ASSETS / name).with_suffix('.webp')
    if not source.exists():
        source.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ASSETS / name, source)
    image = Image.open(source).convert('RGBA')
    original_size = image.size
    is_mask = Path(name).name.startswith('spray-')
    is_echo = name in ECHO
    quality = 55 if is_echo else 90 if name in MAIN or name.startswith('screenshots/') else 88
    if is_echo or is_mask:
        image.thumbnail((768, 1152) if is_mask else (900, 1100), Image.Resampling.LANCZOS)
        alpha = image.getchannel('A').point(lambda v: round(v / 8) * 8 if v < 252 else 255)
        if is_mask:
            image = Image.new('RGBA', image.size, 'white')
        image.putalpha(alpha)
    image.save(target, 'WEBP', quality=quality, lossless=is_mask, method=6)
    # Avoid increasing existing WebP files which were already efficient.
    if source.suffix == '.webp' and target.stat().st_size >= source.stat().st_size:
        shutil.copy2(source, target)
    report.append(dict(source=name, target=str(target.relative_to(ASSETS)),
                       before=source.stat().st_size, after=target.stat().st_size,
                       category='mask' if is_mask else 'echo' if is_echo else 'content',
                       dimensions=list(image.size)))
    if name in MAIN or name.startswith('screenshots/') or is_echo:
        entries = []
        widths = [480] if is_echo else [320, 640, 960]
        for width in widths:
            if width >= image.width:
                continue
            smaller = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
            variant = target.with_name(f'{target.stem}-{width}w.webp')
            smaller.save(variant, 'WEBP', quality=quality, method=6)
            entries.append((f'/assets/{variant.relative_to(ASSETS)}', width))
        entries.append((f'/assets/{target.relative_to(ASSETS)}', image.width))
        responsive['/assets/' + name] = (target, entries, original_size)
    print(name, '->', target.name, source.stat().st_size, target.stat().st_size, flush=True)

def sizes_for(name, html, index):
    if name == '/assets/portrait-v6.png':
        return '(max-width: 650px) calc((100vw - 44px) * .84), (max-width: 1000px) 47vw, (max-width: 1440px) 52vw, 739px'
    if not '/screenshots/' in name:
        return '(max-width: 650px) min(78vw, 280px), (max-width: 1440px) calc(23vw - 22px), 306px'
    if '/Watch-Settings-' in name:
        # These screens are height-driven, overlapping and independently moving.
        return '(max-width: 650px) 300px, 320px'
    if '/Watch-' in name:
        return '(max-width: 650px) calc((100vw - 60px) / 2), (max-width: 1440px) 14vw, 210px'
    section_start = html.rfind('<section', 0, index)
    if 'voca-hero' in html[section_start:index].split('>')[0]:
        return '(max-width: 650px) calc((100vw - 44px) * .56), (max-width: 1000px) 24vw, 300px'
    return '(max-width: 650px) calc((100vw - 44px) * .38), (max-width: 1440px) 24vw, 336px'

for page in [ROOT / 'index.html', ROOT / 'vocaword/index.html', ROOT / 'vocaword/privacy/index.html']:
    backup = BACKUP / page.relative_to(ROOT)
    if not backup.exists():
        backup.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(page, backup)
    html = backup.read_text()
    def replace_image(match):
        tag = match.group()
        src = re.search(r'\bsrc="([^"]+)"', tag)
        if not src or src[1] not in responsive:
            return tag
        name = src[1]
        target, entries, dimensions = responsive[name]
        tag = tag.replace(f'src="{name}"', f'src="/assets/{target.relative_to(ASSETS)}"')
        srcset = ', '.join(f'{url} {width}w' for url, width in entries)
        sizes = sizes_for(name, html, match.start())
        tag = tag.replace('<img ', f'<img srcset="{srcset}" sizes="{sizes}" ', 1)
        tag = re.sub(r'width="\d+" height="\d+"', f'width="{dimensions[0]}" height="{dimensions[1]}"', tag)
        return tag
    page.write_text(re.sub(r'<img\b[^>]*>', replace_image, html))

# PNG originals live outside the public assets folder, for easy comparisons.
for name in sources:
    if name.endswith('.png') and (ASSETS / name).exists():
        (ASSETS / name).unlink()
(WORK / 'compression.json').write_text(json.dumps(report, indent=2))
