#!/usr/bin/env python3
"""Make a reference copy of FliptapWars for an AI chat (ChatGPT and the like), small enough to upload.

It holds all the code and docs, every image (re-saved as WebP at the same pixel size, so the frame data still
matches), and the art that normally lives inside src/base-art.js, pulled out as images with its frame data.
It is a copy to read and plan changes with, not a buildable game: music, fonts, the GCash QR and the 19 MB
art seed are left out. Changes go back through the owner to a coding agent working in the real repository.

Usage: python3 scripts/make_reference_zip.py OUT.zip [webp-quality, default 62]
"""
import base64, io, json, re, sys, zipfile
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
out_path = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "fliptapwars-reference.zip"
quality = int(sys.argv[2]) if len(sys.argv) > 2 else 62
SKIP_DIRS = {"__pycache__", "node_modules", ".git", "a"}
SKIP_FILES = {"assets/coffee/qr.png", "src/base-art.js", "assets/effects_atlas.png"}
# art the game does not load (described in docs/ASSETS.md): the old 320 px atlases and an unused gag pack
SKIP_RE = re.compile(r"^assets/[a-z]+_atlas\.png$|^addons/complete/arena/assets/antics_vol2/")

START = """# FliptapWars — reference copy (read this first)

FliptapWars is a free, unofficial, fan-made browser fighting game (a tribute to Filipino battle rap), played at
https://sfutie4-ops.github.io/ring-brawlers/ . This zip is a **reference copy** for planning changes and making new art.
The real project lives in a GitHub repository; a coding agent (Claude Code) applies changes there and publishes them.

## What is in here

| folder | what |
|---|---|
| `AGENTS.md` | how the game is built and the rules that must not be broken (read it) |
| `docs/ASSETS.md` | **every asset explained**: sprite sheets, frame data, effects, arenas, gags, sound |
| `art-inbox/README.md` | how new art must be made (sheet layout, sizes, file names) + a ready prompt for new sprites |
| `src/` | the game code (`game.js` engine, `atmosphere.js` lights and air, `story.js`, `antics.js`, …) |
| `build.py`, `scripts/` | how the page is assembled from `src/` and the art |
| `assets/`, `addons/` | all the art, as WebP (PNG files were re-saved as `.webp`, same pixel size, so the JSON frame data still matches); the JSON files next to them are the frame data |
| `art/from-base-art/` | art that the real project keeps inside `src/base-art.js` (left out here, 19 MB): the arenas, effects atlas, move art, ultimates, expressions, cutscene sheets, and the fighters' older original sheets (fallback only: see `docs/ASSETS.md` for where each fighter's current look comes from) |

Left out: music (2 CC0 tracks), fonts, the donation QR, `src/base-art.js`, and art the game does not load (the old
320 px atlases, an unused gag pack). This copy cannot be built as-is.

## How to help with this game

- **New or changed art** (a new fighter, a new look, a gag): follow `art-inbox/README.md` exactly. The most common
  problem is art that is cut by its frame or poses of different sizes: keep every pose about 10 px inside its box,
  feet on one line, transparent background.
- **Code changes**: say which file and function to change and what it should do, or give the changed code.
  `docs/ASSETS.md` names the functions that use each asset.
- **Rules** (from `AGENTS.md`): no official FlipTop logos, footage, audio or lyrics; keep the "unofficial fan-made"
  notices; music only with a CC0 licence; every gag must have a visible cause; never put the owner's phone number,
  name or other personal details anywhere; keep the phone controls, story mode and boards.

The owner passes the results (files and instructions) to the coding agent, which wires them into the real game.
"""


def walk(base):
    for p in sorted((root / base).rglob("*")):
        if p.is_file() and not (SKIP_DIRS & set(p.relative_to(root).parts)):
            yield p


def webp(raw_or_img, q=quality):
    im = raw_or_img if isinstance(raw_or_img, Image.Image) else Image.open(io.BytesIO(raw_or_img))
    im = im.convert("RGBA") if im.mode not in ("RGB", "RGBA") else im
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=q, alpha_quality=min(100, q + 18), method=6)
    return buf.getvalue()


def data_uri(s):
    return base64.b64decode(s.split(",", 1)[1]) if isinstance(s, str) and s.startswith("data:") else None


added = {}
with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    def put(name, data):
        z.writestr(name, data)
        added[name] = len(data)

    put("START-HERE.md", START)
    for f in ["AGENTS.md", "README.md", "ROSTER_DESIGN.md", "build.py", ".github/workflows/publish.yml",
              "tests/site-smoke.cjs", "tests/perf-bench.cjs"]:
        if (root / f).is_file():
            put(f, (root / f).read_bytes())
    for base in ["src", "scripts", "docs", "art-inbox", "api-server"]:
        for p in walk(base):
            rel = p.relative_to(root).as_posix()
            if rel not in SKIP_FILES and p.suffix.lower() not in {".png", ".webp", ".jpg"}:
                put(rel, p.read_bytes())
    # art and its data; images re-saved as WebP at the same pixel size
    for base in ["assets", "addons"]:
        for p in walk(base):
            rel = p.relative_to(root).as_posix()
            ext = p.suffix.lower()
            if rel in SKIP_FILES or SKIP_RE.match(rel) or ext in {".ogg", ".mp3", ".woff2", ".mp4"}:
                continue
            if ext in {".png", ".webp", ".jpg"}:
                put(rel[: -len(p.suffix)] + ".webp", webp(p.read_bytes()))
            else:
                put(rel, p.read_bytes())
    # art kept inside src/base-art.js
    seed = {}
    for line in (root / "src/base-art.js").read_text(encoding="utf-8").splitlines():
        m = re.match(r"const (\w+)=(.*);$", line)
        if m:
            seed[m.group(1)] = m.group(2)
    B = "art/from-base-art/"
    for fighter in json.loads(seed["CH"]):
        key, raw = fighter["name"].lower().replace(" ", "-"), data_uri(fighter.get("img"))
        if raw:
            put(B + f"fighters/{key}.webp", webp(raw))
        put(B + f"fighters/{key}.json", json.dumps({k: v for k, v in fighter.items() if k != "img"}, indent=1))
    put(B + "effects/effects.webp", webp(data_uri(json.loads(seed["FX_SRC"]))))
    put(B + "effects/effects.json", json.dumps(json.loads(seed["FX_META"]), indent=1))
    for a in json.loads(seed["ARENA_ART"]):
        put(B + f"arenas/{a['name']}.webp", webp(data_uri(a["src"])))
    for name, src in zip(["loonie", "abra", "shehyee", "batas", "smugglaz", "aklas", "zaito", "apekz", "sinio"],
                         json.loads(seed["EXTRA_ART"])):
        if src:
            put(B + f"moves/{name}.webp", webp(data_uri(src)))
    for group in ["ULTIMATE_ART", "EXPRESSION_ART"]:
        for a in json.loads(seed[group]):
            put(B + f"{group.split('_')[0].lower()}s/{a['name']}.webp", webp(data_uri(a["src"])))
    for name, src in json.loads(seed["CINEMATIC_ART"]).items():
        put(B + f"cinematics/{name}.webp", webp(data_uri(src)))
    put(B + "cinematics/frames.json", seed["CINEMATIC_FRAMES"])

size = out_path.stat().st_size
print(f"{out_path}: {len(added)} files, {size / 1e6:.1f} MB (WebP quality {quality})")
