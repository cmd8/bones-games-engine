# maker-moves: handover to SpaceTower

Branch `v07/maker-moves`, from `v07/maker-words` a8e356f4 (which has moved on since, to f049fae4; **merge it first**, that is not done, and nothing here was run together with it). Of five parts, the first is finished and `--clip` of the third. Parts 2, 4, 5 and the cut view have no code yet, only the designs below. Drop `notes/` before the branch goes into main.

## Finished and proven
**1. Parts are checked while they move** (`engine/model/moves.blood`, tests in `moves_tests.blood`; one line in `check.blood`: `k.collides(s, mut r)`).
**3a. A moment of a clip** (`engine/model/sight.blood`): `look`/`view --clip "open 0.8"`; `look --clip open` = twelve moments. `picture.blood` got `turntable_seen(…, Sight)` and a private `View.eye`, one fixed camera for many scenes. Use that for the cut view as well. Not `stand`: it stands on each pose's own feet, so the camera would jump.

Run on SpaceSpark (20 threads, machine full), on this tree:
- `tools/blood test engine/model`: 117 passed. `tools/blood check`: ok, whole workspace. Lint: nothing in the lines I added to the files I looked for (moves, sight, picture, tool).
- `make.test.mjs`: 28 of 30 passed in my last split run. Of the two others, my new test had a wrong pattern, mended and passed alone since. "2D art is drawn from a recipe" failed because my split ran it without the test that makes `build/make-test`; **not run again since**. Run the file whole once.
- False alarms on the ten library models with clips: **none**. Before mending there were two real faults, both seen in pictures: `astronaut` waved through its own chest and helmet (signs), `windmill` sails went 0.15 m into the door (tilted the wrong way). Both mended, in all copies, with index and thumbs. All 87 library models: sound.
- Planted (`notes/maker-moves-planted/`): `09` and `09b` found, `00` silent. A door with walls of 30 and of 8 mm: right hinge silent, wrong sign and wrong line found (a test).
- `look` without `--clip`: `chest` and `barrel` are the same to the last byte as before. The others were not compared.

**Not done for part 1**: bytes of `game.wasm` and build time (never measured; `report` is only called by tools, so I expect nothing, but `View.eye` is in a struct that games may use); suite `size`; tests of `studio`, `assets_tool`; words in the guide of maker-words; the words `--clip` in docs/GUIDES.md and skills. Astronaut: raised, its arm pulls a fold of skin out of the side of the body. That is the blob's weights, not the check, and ugly.

## How the check judges
- A part counts only against parts with another *mover* (nearest node upwards with a track in that clip; for a part on a bone, the bone's). 16 to 96 moments, so close that nothing goes further than 1.5 % of the diagonal between two, and every key.
- Each part is felt with 200 points spread by area **and its long edges** (up to 96): each edge is cut at the other body and the middle of each piece is a point too. Without the edges, walls of 8 mm were found by luck only.
- *New depth*: depth now minus that point's own depth at rest, and never more than the distance from the place to where the part was sunk in already. Less than a quarter of `touch_reach` (0.4 % of the diagonal) is nothing.
- *Joint zone*: the turning line comes from the relative motion (`hinge_of`). Within `Joint.reach` of it nothing counts: 1/8 of the arm; if the two are sunk into each other at rest by more than `JOINED` 3 % of the arm, up to 1.5 times as far as they are, at most 0.35 of the arm. *Arm* = how far everything that rides on the mover reaches from its pivot.
- *Knuckle*: a part with the pivot inside it and smaller than half the arm turns on the spot; not held against what carries it. (Robot's shoulder cap, the last false alarm.)
- A part wholly inside the other at rest is let out: a blade from its sheath.
- A fault is deeper than `SHALLOW` 2 % of the arm, or its place longer than `LONG` 30 % of the arm. `crashes(…, close=true)` leaves out these two; meant for the promise `clear`, **no test uses it yet**.
- One `!` per clip and pair of movers, led by the deepest. `clear_back` tries the clip with its rotations negated and says when that runs clear.
- Limits: skin of blobs bent by bones is not judged; open meshes are skipped; only moments, not the way between them.

## Tried, and failed
- Plain depth above rest: chest strap, hasp and telescope cry wolf. A share of size alone: misses the wrong hinge in thin walls. Points alone: see above. A bigger zone for the robot: hides real hinges, so the knuckle rule.

## Design of what comes next (nothing of it is built)
**2. Promises**, word `must` (one word; reads as a sentence; `check` and `assert` sound like commands):
`must model.height < 2` · `must 0.42 < seat.top < 0.48` · `must model.triangles < 3000` · `must gap(lid,body) > 0.002` (negative: how deep) · `must lamp on table`, `must leg on ground` · `must open clear` or `clear 0.01` · any comparison with `in CLIP` at its end: at every moment.
Measures are always `PART.word`, `model` for the whole: width height depth length top bottom left right front back triangles parts materials; so a param `height` does not clash. Every copy of a name must hold; in a loop, this round's. `==` within 1 mm or 0.1 %. The failure says what is, what was wanted, by how much, and the line.
Cheap for games: `must` joins `Words.verbs` (`recipe.blood`), `Builder.line` (`run.blood`) only pushes line, vars and suffix into a new `Kit.promises`; all judging in a new `promise.blood`, called from `report`. It must not draw from `rand` (`b.draws`), or models change. As I read it, `Reader.args` parses comparisons already; I have not tried it with `must`.
**3b. `--cut x|y|z[=place]`**: new file, `section.blood`. In each view the half towards the camera goes, views nearly along the plane stay whole. Clip rays, shadow rays too, to the half that stays; close cut faces by an inside test per part (smallest part that holds the point wins), in the part's own flat colour with striking stripes. With ink: the studio's picture. Field of `Sight`.
**4. `assets check`**: `tools/agent/library.mjs` → `games/assets_tool/main.blood` `check()` → `gltf.check`. After the format, import any of fbx glb gltf obj stl ply, weld by place into a `Solid`, judge: inside out, two colours in one plane (`geo.Model.clashes`), size, holes (`!` if seen; note for sheets and double-sided), lying on its back (Z up), clips. Say "format correct; shape: …". Then the .glb files of the repository for false alarms. The planted recipes, exported, are its tests.
**5. Faster `look`**: only quick timings, *not* under the measuring lock, commit a8e356f4, 12 cells of 420: barrel picture ~490 ms on 20 threads, 1348 on 4, 5019 on 1; bake 157 ms on 1. So 20 threads give ten times one thread; look at shared-out work and memory as well as the tree. In the code I saw: cells are drawn one after another, each `par.chunks` by row; the floor casts 5 rays a sample even far from the model; each shiny hit traces again. `perf` is shut (`perf_event_paranoid`), leave it so; `tools/blood profile` or own timers. Same bytes for every thread count, compared with pictures of a8e356f4.

## Commands
    sh tools/fetch-native.sh; npm ci; tools/blood pkg fetch      # once; without them 12 tests of make fail to build
    tools/blood build model_demo.main -o build/md                # 3 to 5 s, then:
    for m in astronaut biplane car chest dragon owl robot submarine telescope windmill; do build/md check library/models/$m.txt; done
    for f in notes/maker-moves-planted/{00,09}*.txt; do build/md check $f; done
    build/md look library/models/chest.txt build/a.png "--clip=open 0.6"
    tools/blood test engine/model/moves_tests.blood; node --test tools/agent/test/make.test.mjs      # the second takes about a minute
    tools/bones assets index                                     # after a change to library/models

Files of others: `check.blood`, guide and error texts maker-words; `mesh.blood`, cuts, rounding, self-crossing maker-kernel; `clay.blood` maker-blobs.
Never open Sculta's repository, package or documents (GPL-3.0; Bones is MIT).
