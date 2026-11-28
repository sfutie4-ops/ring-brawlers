# FliptapWars — how every asset works

This is the map of the game's art and sound: what each file is, its format, and which code uses it. Read it with
`AGENTS.md` (how the game is built and the rules). Paths are relative to the repository root.

## The basics: a sprite frame

Almost every animated thing is a **sprite sheet** (one image with many poses) plus **frame data** (where each pose
is on the sheet). A frame is:

| field | meaning |
|---|---|
| `x, y, w, h` | the pose's box on the sheet, in pixels |
| `ax, ay` | the **anchor** inside that box: the point between the feet, in the box's own pixels. The game puts this point on the floor (`GY = 470`) at the fighter's position. |
| `scale` | how big the pose is drawn: game pixels per sheet pixel (fighters are about 170 game px tall) |
| `bounds` | (some formats) the tight box around the visible art inside the frame |

Rules every pose must follow (or it looks cut or misplaced in the game):
- the whole pose, effects included, stays about **10 px inside its box**: nothing cut by the box edge, nothing
  from the next pose poking in;
- **feet on the same line** in every pose, and the anchor on that line;
- transparent background (real alpha), same size and scale in every pose of a fighter.

The game also cleans poses automatically when it bakes them (`frameArt()` in `src/game.js`): it removes small
stray bits at the edges, fades art that is cut flat at a side or the top, sharpens lightly, and steadies idle and
walk loops (`steadyLoops()`). Good art does not need any of that.

## How fighters are drawn

For each match, `queueMatchWarmup()` (in `src/game.js`) bakes every pose both fighters can show, during the VS
screen:
- **skin** (`buildSkins`): dark outline + the pose with **3D lighting** (`litFrames`: round shading from a key
  light above, the arena's two coloured stage lights as rims). Slow devices get a lighter look (`bakeLit()`).
- **shadow** (`shadowSkin`), **soft glow** (`softSil`, for auras and light flashes), **attack trail**
  (`traceSkin`), **silhouettes** (impact frames).
Which pose is shown when is decided by `selectFrame()` (in `src/game.js`) from the fighter's state
(`idle, walk, crouch, jump, dash, block, hit, down, win, punch, kick, upper, slide, power, sp`…) and time.

## Fighters (14, in roster order)

Where each fighter's **current look** comes from:

| fighters | sheet | frame data | which pose is which |
|---|---|---|---|
| Loonie, Abra, Shehyee, Smugglaz, Apekz, Sinio | `assets/cinematics/loonie-priest.webp`, `abra-renewed`, `shehyee-replacement`, `smugglaz-replacement`, `apekz-replacement`, `sinio-ink` | `assets/cinematics/frames.json`: per sheet `[x,y,w,h,ax,ay,scale]` | `REVISED_FIGHTERS` in `src/cinematics.js` (state → pose numbers, with the shared `STREET_COMBAT_POSES`) |
| Batas, Aklas, Zaito, Badang | `assets/redraw/<name>.webp` | `assets/redraw/<name>.json`: `{scale, frames:[{x,y,w,h,ax,ay,bounds}], animations:{state:[frame indexes]}}` | the `animations` in the same JSON (`redraw_names` in `build.py`) |
| Dello, Tipsy D, BLKD, Target | `addons/complete/roster/sheets/<id>_combat.png` | `addons/complete/roster/manifest.json`: frames `{rect:[x,y,w,h], pivot:[ax,ay], bounds}` | the clips per action in that manifest (`scripts/complete_assets.py`) |

Older looks, still used as a fallback for states a newer sheet does not cover: the nine original sheets inside
`src/base-art.js` (`const CH=[…]`: `CH[i].frames` and `CH[i].animations` = state → frame indexes; generated,
**never edit**). In the reference zip they are extracted to `art/from-base-art/fighters/`.

Extra pose sheets used by `selectFrame()` on top of those:

| file | data | what |
|---|---|---|
| `assets/motion/<fighter>.webp` | `assets/motion/manifest.json`: per fighter `[x,y,w,h,ax,ay,scale,[crownX,crownY]]` | newer idle/walk/move poses (`motionFrames`) |
| `assets/cinematics/*.webp` | `assets/cinematics/frames.json`: per sheet `[x,y,w,h,ax,ay,scale]` | revised fighter poses (`states-early/mid/late`, `unique-*`), replacement sheets (`shehyee-replacement`…), skill effects, ink/comic effects |
| `assets/motion/ultimate-*.webp` | `assets/motion/signatures.json` | ultimate (super) move frames: papaya, gold, target, wall |
| extra move art (`EXTRA_ART` in `src/base-art.js`) | — | one image of special-move props per base fighter |

Faces and portraits:
- `assets/motion/lobby.webp`: the roster line-up on menus and the loading screen.
- `assets/motion/faces.webp`, `assets/cinematics/roster-faces.webp`, `assets/cinematics/idle-expressions.webp`,
  `EXPRESSION_ART` in `src/base-art.js` (3×3 grids of faces per expression): the HUD faces, baked per expression
  by `drawPortraitCached()`.
- `assets/*_atlas.png` + `assets/atlas_manifest.json`: older 320 px atlases of the nine base fighters. Not loaded
  by the game; kept as source art.

## Arenas and menus

- Arena backgrounds (`ARENA_ART` in `src/base-art.js`): `neon-rooftop`, `foundry-district`, `championship`.
  Arena settings are `ARENAS` in `src/arena.js` (name, floor colour, wet floor) and `LIGHTS` in `src/game.js`
  (the two stage-light colours and the shadow direction each arena gives the fighters).
- Air in each arena (rain, embers, spotlight beams, haze) and light from hits: code only, `src/atmosphere.js`.
- Crates, barrels and floor cracks: drawn in code in `src/arena.js` (`makeScar`, `makeDebris`, `stageProps`).
- Crowd stands behind the ring: `addons/complete/stands/assets/stands-atlas.png` + `stands-atlas.json`
  (`name: [x,y,w,h]`); placed by `addons/complete/stands/background-stands.js`.
- Menus: `assets/menu/*.webp` (versus screen, story lobby, coffee/props art), loading screen `assets/loading/*.webp`.

## Effects

- Hit effects atlas: `FX_SRC` + `FX_META` in `src/base-art.js` (source `assets/effects_atlas.png`): impact
  bursts, parry flashes, used by `drawFX()`. Plus effects drawn in code (`buildEffectAtlas()` in `src/arena.js`).
- Skill effects of the Complete Edition fighters: `addons/complete/vfx/<name>.webp` + `vfx/manifest.json`
  (frames `{rect, bounds}`, `anchor`, which fighter and event).
- Particles (sparks, dust, shards, embers, confetti): code only (`sparks()`, `dust()`… in `src/game.js`), drawn
  from cached glow textures (`glow(color)`).
- Ultimates: `assets/ultimates/*.webp` and `ULTIMATE_ART` in `src/base-art.js` (royal-bust, cerberus-breath,
  triple-timer, black-hole, triple-meaning, anygma, ritual-casts); scripted in `src/ultimates.js`,
  `src/ultimate-*.js`.

## Gags, crowd reactions and skits

Every gag needs a visible cause (rule in `AGENTS.md`).
- **Battlefield Antics** (stickers, crowd, stage crew): `addons/battlefield-antics/sprites/<id>.webp` (one row of
  4 frames) + `manifest.json` (`frames: {rect, pivot}`, `frameMs`, `layer`). Which event plays which clip:
  `BF_BEATS` in `src/bfantics.js`. `build.py` leaves out any clip whose art touches the top of its frames (35 of
  the 100 were sliced through the figures; redraw them and they come back).
- **Antic sprites** (crowns, lolo, ufo, turtle, crowd, prank, effects, zaito-gags…): `assets/antics/<name>.webp`,
  frames in `assets/antics/placements.json` (`[x,y,w,h,ax,floorY,feetY]`) and grid in `runtime.json`
  (`[columns, cell]`); drawn by `anticTile()` in `src/antics.js`.
- **Skit props** (socks, argue, throne, papaya, dirty cat, brew, crown, bottle…): `assets/motion/backstage-<name>.webp`
  + `assets/motion/backstage.json`.
- **Cutscene sheets** of the Complete Edition fighters: `addons/complete/scenes/sheets/*.webp` + `scenes/manifest.json`.
- `addons/complete/arena/assets/antics_vol2/`: an older gag pack, not drawn in FliptapWars.

## Sound

- Music: two CC0 tracks, `addons/complete/bgm/Offline.ogg` and `Try_Me.ogg` (sources in `BGM_SOURCES.md`).
  Only CC0 music may be added.
- Sound effects: synthesized in code (`sfx` in `src/game.js`), no files.

## Interface

- Fonts: `assets/fonts/bangers.woff2`, `permanent-marker.woff2` (OFL / Apache licences next to them).
- GCash donation QR: `assets/coffee/qr.png` (donations go through this image only).
- Colours and fonts of the street theme: CSS variables in `src/theme.css`.

## Adding things

- **New look for a fighter:** a sheet following `art-inbox/README.md` (4×7 grid, 28 poses in a fixed order), turned
  into the redraw format (`assets/redraw/<name>.webp` + `.json`) and added to `redraw_names` in `build.py`.
- **New fighter:** sheet + portrait + face; needs an entry in the roster (`CH` / Complete roster), stats, moves
  (`MOVES`, `src/techniques.js`), an ultimate plan (`src/ultimates.js`) and a card on the menu.
- **New gag:** a 4-frame strip + its cause (an event in `BF_BEATS`), in `addons/battlefield-antics/`.
- After any change: `python3 build.py`, `python3 scripts/check_site.py`, `node tests/site-smoke.cjs`, and look at it
  on a phone in landscape.
