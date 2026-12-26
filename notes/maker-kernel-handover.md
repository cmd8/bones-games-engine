# maker-kernel: handover to SpaceTower

## A state that can be joined

This commit, against `join/0.7` at 448e2a3d with the same cases and judges (SpaceTower, x86-64):

| judge | 448e2a3d | here |
|---|---|---|
| rounded blocks, 300 | open 15, doubled 19, crossing 149 | 0, 0, 0 |
| hollowed blocks, 300 | open 0, doubled 25, crossing 263 | 299 made: 0, 0, 0; 1 refused with its reason |
| cut blocks, 300 | open 0, doubled 25, crossing 0 | 0, 0, 0 |
| pairs of solids, 379 | doubled 19 | 0, 0, 0 |
| chains of cuts, 400 | doubled 384, crossing 7 | 0, 0, 0 |
| thin triangles, rounded / cut / chains | 12,755 / 5,937 / 109,431 | 9,452 / 693 / 7,508 |
| library, 150 files | | 128 the same, the others within 0.002 % in volume, -17.5 to +6.7 % in triangles |

`test engine/model`: 133 of 133. Not run for this state: the tests of what depends on `model`, `lint`, `size`, wasm against native; baked files, sums and
thumbs are the old ones. Known: one long edge in ten of the rounded blocks gets less than half of the width it was asked for in its middle.

Branch `v07/maker-kernel`, from `exchange/join/0.7` at a5596410. All numbers here: SpaceSpark (aarch64), `nice -n 10`, beside other agents, one run a file; read times as sizes. Nothing was taken under the measuring turn.
**This note and `notes/maker-kernel/` go before the merge**, and so do the lines with `dbg("#...` in `Joining.close` (`engine/model/boolean.blood`).

## State of the pieces
| Piece | State |
| --- | --- |
| 1 triangles of flat faces | done, with tests, notice, changes entry: a244e07d and the commit "a face that is not flat keeps its folds" |
| 2 clean cuts | **core works, UNFINISHED**: doubled edges and slivers remain, 13 of 400 chains fall back to the grid, no limit yet, no tests of its own |
| 3 test for solids that pass through themselves | not begun (design below) |
| 4 rounding · 5 hollowing | not begun (design below) |
| 6 chosen edges | not begun |

Not run for anything yet: `lint`, `size`, tests of the dependents, comparison of all pictures, native against wasm, build time, `node tools/release.mjs check`. `tools/blood test engine/model`: 111 passed, 0 failed, with the new core. `check engine/model` was clean for the commit before it.

## Piece 1, proven
- Outline of 1,600 corners 1.2 ms (report: 1,403), 3,200: 2.4, 6,400: 4.7 ms; plate drawn with 100 holes 3.15 ms (7.4 s).
- **The report is wrong about cuts**: `ears` was only about 4 % of them. Box tree 34 to 40 %, `stitch` 18 % (39 % at the exploded plate), `weld` 7 %, `rims` 5 %.
- a244e07d alone changed the look: lids bent by `noise` were folded elsewhere (well, windmill, treehouse, mushroom_house, astronaut: 2 to 3 % of the volume). Mended by `creases` in `mesh.blood`: a bent face (over a thousandth of its size out of plane) keeps the old rule. Now every library model without a cut has the same volume (1e-5) and count as before.

## Piece 2, how it stands
`engine/model/boolean.blood` is new: Manifold's method (v3.2.1, Apache-2.0, row in `THIRD_PARTY.md`; the source was read, the code is written anew) in f64, in one thread, in sorted order. Order in the file: `Skin.of` (triangles with twins; more than two faces at an edge are paired by angle, two halves within one face first; corners that only touch are split; a surface with open edges gets a back, `sham`, left out at the end) · `Meeting` (questions with symbolic shift: `under`, `corner_edge`, `edge_edge`, `corner_face`, `edge_face`) · `hits` through the box tree · `wraps` (winding, asked once per piece tied by uncut edges) · `boolean_two` · `Joining.regroup` (flat neighbours of one material) · `close` (merges places of one face that are a hair apart, walks rims by angle, `spikes`, drops corners on straight edges, triangles only for faces with holes). `boolean` first joins pieces of the tool that overlap (`single`).

Numbers, before -> now:
- plate 8 x 8 (0.15, 32 sides): 2,772,360 triangles in 9.5 s -> **8,460 in 0.26 s**; 10 x 10: 41,668 in 3.4 s -> 13,212 in 0.43 to 0.54 s; 8,460 is the count Manifold gives too. All 37 plates: none open, none times out (two did), none explodes (`now-plates.txt`).
- library and starters: 14 models change, all with cuts: cheese -17.5 %, wrench -6.5, wheelbarrow -4.2, car -3.6, sword -3.5, spaceship -2.2 %; most +0.5 % (chest). Volumes within 0.0004 %. Nothing open.
- 300 blocks with cuts, not rounded: open 0, **doubled 43**, slivers 1,513, crossing 5 (round218 is a grid of 37,352 triangles).
- 400 pairs (`fuzz.py`; 379 not empty): open 0, doubled 4, slivers 578, crossing 1. 400 chains of twelve: open 0, **doubled 295 (goal 0)**, slivers 12,378, crossing 57; 13 fall back to the grid (`still-to-grid.txt`).
- rounded after cuts (old `bevel` on new faces): open 15 -> 36, doubled 19 -> 40, crossing 149 -> 128. Hollowed: doubled 25 -> 46, crossing 263 -> 194. More open edges than before: **not to be merged without piece 4.**

### Next steps, in this order
1. **Doubled edges and slivers, cause found, not mended.** Two long faces share a straight edge with corners on it that a third face needs. Both faces hold all these corners, and *each* makes a flat triangle of three corners in one line, so the long edge a-c exists twice. See `round212`, corners 106, 166, 109, with `dbl.py`. In `facets` (or `cut_face`) a corner that lies on the line between its neighbours within a hair must not be cut off as an ear while another way is left, and `relax_edges` must flip such a triangle away: its flip is refused today, I believe because the quad counts as not strictly convex (I did not prove this last part). Faces with one loop stay n-gons and are cut later by `cut_face`, so mend it there, for all.
2. The 13 chains that fall back: build with `--dev`, they print `#rim`, `#loop`, `#whole`, `#OPEN`. Four causes were found that way and mended: a wall of no width between flush boxes; n-gons that are not flat and only partly cut; diagonals paired with foreign faces; spikes along an edge.
3. The limit: over `MAX_FACES` (400,000) after a cut or join, `fault(l.no, ...)` in `Builder.combine` (`engine/model/run.blood`), and a stop inside `boolean` before memory fills. Then ask if the fall back to `Clay.mesh` is still wanted.
4. Speed: each cut walks the whole solid (`Skin.of`, `whole`, `clean`); 100 cuts one after another cost 0.4 s. Not profiled since the new core. `cut_work` in `tape.blood` (520 ns a triangle) must be measured anew.
5. Is `stitch`, `close_cracks`, `join_groups` still used? Drop what is dead.
6. Tests: 8 x 8 under 9,000; chains without doubled edges; flush, touching, open surfaces, material kept. Changes entry, README line "Limits: booleans want closed solids and fall back ...", Methods line (Smith 2009).
7. Recipe `12_soft_cut` and `c2_decimate_after_cut` changed in volume by 0.04 and 2 %, `c3_twist_after_cut` by 0.5 %: later steps work on other triangles. Look at them.

## Tried, failed
- Joining only by the plane of the whole face, without merging near places: walls of no width stay and break the next cut.
- Diagonal by Delaunay for every face: changes the look of bent faces (above).
- `perf` is not permitted on SpaceSpark; hence `samp.c`. Under `timeout` it overwrites its samples: call the program directly.
- Patching the old `carve` instead of a new core: weighed, not tried.

## Design for the rest
- **3**: file of its own (`cross.blood`). Pairs from `Bvh.touching`, edge through triangle as in the report's `tools/cross.py` (weld at 1e-6 of the size, skip neighbours that share a corner, tolerance 1e-6), and inside out by volume or winding. Per part; names the place. Must catch: box 1 m `shell=0.7`; `a3_bevel_too_wide`; `b3_shell_after_cut`; `g1_tight_bend`. Silent on the library. `check.blood` belongs to `maker-words`: one small commit at the end, on top of `exchange/v07/maker-words`.
- **4**: `Solid.bevel` on plane groups with holes, triangles anew after the inset; short edges run together in the inset (as in a straight skeleton) instead of narrowing everything; width limit per corner; then test 3, half the width where it fails, down to none, and say so. Keep today's result where it already passes, so the library stays. Goal: none of 300 open or crossing; half the wished width at least on edges longer than ten widths.
- **5**: keep today's `shell` where test 3 passes; else inside = solid minus the union of the hulls of each flat piece and its moved corners (with the new boolean); nothing left inside: refuse with the largest wall that fits. Volume within 1 % of a distance field.
- `engine/model/clay.blood` belongs to `maker-blobs`.

## Judges
Tools in `notes/maker-kernel/`; they expect to lie in `build/` (ignored by git) and to be called from the root of the checkout.
```sh
git fetch exchange; mkdir -p build/audit games/atry build/n/{mesh,lib,cut,fuzz,pics}
git archive exchange/audit/sculta-shapes audit | tar x -C build/audit
cp notes/maker-kernel/* build/
cp notes/maker-kernel/atry.blood.txt games/atry/atry.blood; cp notes/maker-kernel/package.blood.txt games/atry/package.blood   # never commit
python3 -m venv build/venv; build/venv/bin/pip install numpy scipy pillow
mkdir build/cases; python3 build/audit/audit/sculta-shapes/tools/cases.py build/cases   # plates, round000-299, shell000-299
python3 build/fuzz.py build/fuzz; python3 build/outl.py
mkdir build/cutc; for f in build/cases/round*.txt; do sed '/^edit/d' $f > build/cutc/$(basename $f); done
nice -n 10 tools/blood build atry.main -o build/atry        # and once from a5596410 as build/atry-base
nice -n 10 tools/blood build --dev atry.main -o build/atryd # prints the #lines
export ROUNDS=1                                             # OUT= meshes, PICS= pictures, SAY=1 report
OUT=build/n/mesh build/par.sh build/atry build/n/cases.txt build/cases/*.txt      # 3 s
OUT=build/n/lib  build/par.sh build/atry build/n/lib.txt $(cat build/lib.list)    # 2 s; PICS=build/n/pics for pictures
OUT=build/n/cut  build/par.sh build/atry build/n/cutc.txt build/cutc/*
OUT=build/n/fuzz build/par.sh build/atry build/n/fuzz.txt build/fuzz/*
build/cross.sh n/mesh round; build/cross.sh n/mesh shell; build/cross.sh n/cut round; build/cross.sh n/fuzz pair; build/cross.sh n/fuzz chain
python3 build/cmp.py build/base/lib.txt build/n/lib.txt                           # counts, volume, open edges
build/venv/bin/python build/vol.py A.mesh B.mesh                                  # which part of a model changed
build/venv/bin/python build/pd.py A.png B.png out.png                             # before, after, difference x4
build/venv/bin/python build/dbl.py X.mesh                                         # doubled edges with their triangles
```
`par.sh` runs ten at once: set it to the machine. `TIMEOUT` in its output means over 20 s.
The grid fall back is seen only with `atryd`: `build/atryd F 2>&1 | grep "OPEN after"`.

## To be made anew on x86-64
- `build/base/lib/*.mesh`, `build/base/pics/*.png` (177 files of `lib.list`; those with `show_`, `dogfight`, `model_demo` in their path were left out) and `build/base/mesh/*.mesh`, all with the program built from **a5596410**. They were not pushed (hundreds of MB), and floats may differ by machine.
- Kept here as text, from aarch64: `base-lib.txt`, `base-cases.txt`, `base-audit.txt` (before), `after-piece1-audit.txt`, `now-lib.txt`, `now-plates.txt`. Counts and volumes there are a check that the x86 program does the same; the times are not comparable.
- Never made: `game.wasm` sizes and build time at a5596410 (`node tools/test/size.mjs GAME`), fuzz with the old core, `tools/same.sh`.
- `kept.key` still says engine 0.6.0, so baked files made before are taken as fresh although the meshes changed: baked files, sums and thumbs must be made anew in one commit of their own at the end.
