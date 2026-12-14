import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

/**
 * Raw image -> WebP & dist/plate-dims.js builder
 *
 * Expected input folders:
 *   resources/raw/red/<id>.(png|jpg|jpeg|webp|tif|bmp)   -> dist/media/red/<id>.webp (max 960px)
 *   resources/raw/blue/<id>.(png|jpg|jpeg|webp|tif|bmp)  -> dist/media/blue/<id>.webp (max 1200px)
 *
 * Auto-generated outputs:
 *   dist/media/red/<id>.webp
 *   dist/media/blue/<id>.webp
 *   dist/media/thumbs/<id>-red.webp   (max 480px)
 *   dist/media/thumbs/<id>-blue.webp  (max 480px)
 *   dist/plate-dims.js                (export const PLATE_DIMS = { ... };)
 *
 * Usage:
 *   node scripts-media.mjs
 *   node scripts-media.mjs --clean    # also remove orphaned webp files not in resources/raw
 *   node scripts-media.mjs --force    # re-convert all images even if unchanged
 */

const root = path.dirname(fileURLToPath(import.meta.url));
const cleanMode = process.argv.includes('--clean');
const forceMode = process.argv.includes('--force');

mkdirSync(path.join(root, 'resources/raw/red'), { recursive: true });
mkdirSync(path.join(root, 'resources/raw/blue'), { recursive: true });
mkdirSync(path.join(root, 'dist/media/red'), { recursive: true });
mkdirSync(path.join(root, 'dist/media/blue'), { recursive: true });
mkdirSync(path.join(root, 'dist/media/thumbs'), { recursive: true });

const py = `
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
import re
import subprocess
from PIL import Image, ImageOps

root = ${JSON.stringify(root)}
clean_mode = ${cleanMode ? 'True' : 'False'}
force_mode = ${forceMode ? 'True' : 'False'}

RAW_ROOT = os.path.join(root, "resources", "raw")
MEDIA_ROOT = os.path.join(root, "dist", "media")
DIMS_OUT = os.path.join(root, "dist", "plate-dims.js")
CACHE_PATH = os.path.join(root, ".media-cache.json")

VALID_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".tif", ".tiff", ".bmp"}

SPECS = {
    "red":  {"max_w": 960,  "max_h": 1440, "quality": 80},
    "blue": {"max_w": 1200, "max_h": 1200, "quality": 82},
}
THUMB_SPEC = {"max_w": 480, "max_h": 640, "quality": 75}


def to_slug(filename):
    stem = os.path.splitext(filename)[0].strip().lower()
    slug = re.sub(r"[^a-z0-9_-]+", "-", stem).strip("-")
    return slug or stem


def sha256_file(path_str):
    h = hashlib.sha256()
    with open(path_str, "rb") as f:
        while True:
            chunk = f.read(1048576)
            if not chunk:
                break
            h.update(chunk)
    return h.hexdigest()


def read_image_dims(img_path):
    with Image.open(img_path) as im:
        return list(im.size)


def resolve_existing_dims(dst_path, entry, mtime_key, dims_key):
    try:
        dst_mtime_ns = os.stat(dst_path).st_mtime_ns
        if (
            isinstance(entry, dict)
            and entry.get(mtime_key) == dst_mtime_ns
            and isinstance(entry.get(dims_key), list)
            and len(entry[dims_key]) == 2
        ):
            return entry[dims_key], False
        return read_image_dims(dst_path), False
    except Exception:
        return None, True


def convert_to_webp(src_path, dst_path, max_w, max_h, quality):
    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
            im = im.convert("RGBA")
        else:
            im = im.convert("RGB")
        im.thumbnail((max_w, max_h), Image.Resampling.LANCZOS)
        w, h = im.size
        im.save(dst_path, format="WEBP", quality=quality, method=6)
        return [w, h]


def load_cache():
    if force_mode or not os.path.isfile(CACHE_PATH):
        return {}
    try:
        with open(CACHE_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
        if isinstance(data, dict) and data.get("version") == 1 and isinstance(data.get("files"), dict):
            return data["files"]
    except Exception:
        pass
    return {}


def get_dirty_raw_files():
    if not os.path.exists(os.path.join(root, ".git")):
        return False, set()
    try:
        proc = subprocess.run(
            ["git", "-C", root, "status", "--porcelain", "-z", "--", "resources/raw"],
            capture_output=True,
            check=True,
        )
        raw_out = proc.stdout.decode("utf-8", errors="replace")
        tokens = raw_out.split(chr(0))
        dirty = set()
        idx = 0
        while idx < len(tokens):
            tok = tokens[idx]
            if not tok:
                idx += 1
                continue
            xy = tok[:2]
            rel = tok[3:].replace(chr(92), "/")
            dirty.add(rel)
            if xy[0] in ("R", "C") or xy[1] in ("R", "C"):
                idx += 2
            else:
                idx += 1
        return True, dirty
    except Exception:
        return False, set()


prev_files = load_cache()
git_ok, dirty_raw_files = get_dirty_raw_files()

tasks = []
for mode in ("red", "blue"):
    raw_dir = os.path.join(RAW_ROOT, mode)
    out_dir = os.path.join(MEDIA_ROOT, mode)
    thumb_dir = os.path.join(MEDIA_ROOT, "thumbs")
    os.makedirs(raw_dir, exist_ok=True)
    os.makedirs(out_dir, exist_ok=True)
    os.makedirs(thumb_dir, exist_ok=True)

    files = sorted(
        f for f in os.listdir(raw_dir)
        if os.path.isfile(os.path.join(raw_dir, f))
        and os.path.splitext(f)[1].lower() in VALID_EXTS
    )
    for fname in files:
        tasks.append((mode, fname))


def process_one(item):
    mode, fname = item
    slug = to_slug(fname)
    src = os.path.join(RAW_ROOT, mode, fname)
    main_name = f"{slug}.webp"
    main_dst = os.path.join(MEDIA_ROOT, mode, main_name)
    thumb_name = f"{slug}-{mode}.webp"
    thumb_dst = os.path.join(MEDIA_ROOT, "thumbs", thumb_name)

    main_spec = SPECS[mode]
    thumb_spec = THUMB_SPEC

    src_stat = os.stat(src)
    src_size = src_stat.st_size
    src_mtime_ns = src_stat.st_mtime_ns

    main_exists = os.path.isfile(main_dst)
    thumb_exists = os.path.isfile(thumb_dst)
    need_main = force_mode or (not main_exists)
    need_thumb = force_mode or (not thumb_exists)

    cache_key = f"{mode}/{fname}"
    entry = prev_files.get(cache_key)
    src_sha = None

    if not force_mode and (not need_main or not need_thumb):
        if isinstance(entry, dict):
            if entry.get("size") == src_size and entry.get("mtime_ns") == src_mtime_ns:
                source_changed = False
                src_sha = entry.get("sha256")
            else:
                src_sha = sha256_file(src)
                source_changed = (src_sha != entry.get("sha256"))

            if source_changed:
                need_main = True
                need_thumb = True
            else:
                if entry.get("main_spec") != main_spec:
                    need_main = True
                if entry.get("thumb_spec") != thumb_spec:
                    need_thumb = True
        else:
            rel_src = f"resources/raw/{mode}/{fname}"
            min_dst_mtime = min(
                os.path.getmtime(main_dst) if main_exists else 0.0,
                os.path.getmtime(thumb_dst) if thumb_exists else 0.0,
            )
            if git_ok:
                source_changed = (rel_src in dirty_raw_files) or (src_stat.st_mtime > min_dst_mtime + 10.0)
            else:
                source_changed = (src_stat.st_mtime > min_dst_mtime)
            if source_changed:
                need_main = True
                need_thumb = True

    main_dims = None
    thumb_dims = None

    if not need_main:
        main_dims, need_main = resolve_existing_dims(main_dst, entry, "main_mtime_ns", "main_dims")
    if not need_thumb:
        thumb_dims, need_thumb = resolve_existing_dims(thumb_dst, entry, "thumb_mtime_ns", "thumb_dims")

    if need_main:
        main_dims = convert_to_webp(src, main_dst, main_spec["max_w"], main_spec["max_h"], main_spec["quality"])
    if need_thumb:
        thumb_dims = convert_to_webp(src, thumb_dst, thumb_spec["max_w"], thumb_spec["max_h"], thumb_spec["quality"])

    if src_sha is None:
        src_sha = sha256_file(src)

    new_entry = {
        "size": src_size,
        "mtime_ns": src_mtime_ns,
        "sha256": src_sha,
        "main_spec": main_spec,
        "thumb_spec": thumb_spec,
        "main_dims": main_dims,
        "thumb_dims": thumb_dims,
        "main_mtime_ns": os.stat(main_dst).st_mtime_ns,
        "thumb_mtime_ns": os.stat(thumb_dst).st_mtime_ns,
    }

    return {
        "mode": mode,
        "fname": fname,
        "cache_key": cache_key,
        "main_name": main_name,
        "thumb_name": thumb_name,
        "main_dims": main_dims,
        "thumb_dims": thumb_dims,
        "converted": need_main or need_thumb,
        "entry": new_entry,
    }


max_workers = min(8, max(1, os.cpu_count() or 4))
if len(tasks) <= 1:
    results = [process_one(t) for t in tasks]
else:
    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        results = list(pool.map(process_one, tasks))

dims = {}
expected_files = {"red": set(), "blue": set(), "thumbs": set()}
new_cache_files = {}
converted_count = 0
skipped_count = 0

for res in results:
    mode = res["mode"]
    main_name = res["main_name"]
    thumb_name = res["thumb_name"]
    w, h = res["main_dims"]
    tw, th = res["thumb_dims"]

    dims[f"media/{mode}/{main_name}"] = [w, h]
    expected_files[mode].add(main_name)
    dims[f"media/thumbs/{thumb_name}"] = [tw, th]
    expected_files["thumbs"].add(thumb_name)
    new_cache_files[res["cache_key"]] = res["entry"]

    if res["converted"]:
        converted_count += 1
        print(f"  [{mode:4s}] {res['fname']} -> media/{mode}/{main_name} ({w}x{h}), thumb ({tw}x{th})")
    else:
        skipped_count += 1

removed_count = 0
if clean_mode:
    for sub in ("red", "blue", "thumbs"):
        target_dir = os.path.join(MEDIA_ROOT, sub)
        for existing in os.listdir(target_dir):
            if existing.endswith(".webp") and existing not in expected_files[sub]:
                os.remove(os.path.join(target_dir, existing))
                removed_count += 1
                print(f"  [clean] removed stale media/{sub}/{existing}")

sorted_dims = dict(sorted(dims.items()))
header = "// Auto-generated by scripts-media.mjs — do not edit manually\\n"
content = header + "export const PLATE_DIMS = " + json.dumps(sorted_dims, ensure_ascii=False, indent=2) + ";\\n"
existing_dims_content = None
if os.path.isfile(DIMS_OUT):
    with open(DIMS_OUT, "r", encoding="utf-8") as f:
        existing_dims_content = f.read()
if existing_dims_content != content:
    with open(DIMS_OUT, "w", encoding="utf-8") as f:
        f.write(content)

with open(CACHE_PATH, "w", encoding="utf-8") as f:
    json.dump({"version": 1, "files": new_cache_files}, f, ensure_ascii=False, indent=2)

print(
    f"\\nDone: converted {converted_count}, skipped {skipped_count} unchanged raw image(s), "
    f"wrote {len(sorted_dims)} entries to dist/plate-dims.js"
    + (f" (cleaned {removed_count} stale)" if clean_mode else "")
)
`;

const pythonCmd = process.platform === 'win32' ? 'python' : 'python3';
execFileSync(pythonCmd, ['-c', py], { stdio: 'inherit' });