# Which meshes are drawn without their far sides: what is known, and how to judge the next change

For whoever changes `engine/gfx/closed.blood`. Since 0.7.0 a mesh is known to be closed in one of two ways: at once by `outward` (every piece of it faces away from its own middle), or by `Sift`, which looks behind its triangles
a little in each frame.

## The test
`tools/test.sh far-sides`, a minute: `tools/far_sides` shoots rays at every mesh that comes with Bones and at every level of detail that `gfx` makes of it. On SpaceSpark, 26 December 2026: 1,990 meshes, 6,772 levels (2,000 rays each) and
24,804 meshes of houses, plans and dungeons (300 rays each), none wrong. That it can find faults was tried: with the look switched off it names 54 of the figures, vehicles, shapes and recipes, 67 with 20,000 rays.

## 32 levels that only `outward` calls closed
The looks said no to them before 0.7.0 and still do; `outward` says yes, and that is right: 0 of 640,000 rays met a far side first. The numbers are places in the list of all levels of a file, dull and shining after each other, so most shapes are there twice.

| From | Mesh | Triangles | Levels | Triangles the looks object to |
| --- | --- | --- | --- | --- |
| `car` | (no name) | 156 | 13, 9 | 24 |
| `drone` | (no name) | 64 | 20, 24 | 4 |
| `games/model_demo/assets/biplane.txt` | cowl | 262 | 5, 7 | 6 |
| `games/model_demo/assets/guitar.txt` | body | 118 | 2, 5 | 3 |
| `games/model_demo/assets/ship.txt` | gun_0_a | 912 | 4, 5 | 4 |
| `games/model_demo/assets/tower.txt` | mound | 584 | 0, 3 | 4 |
| `games/model_demo/assets/tower.txt` | mound | 244 | 1, 4 | 4 |
| `games/start_side/assets/pier.txt` | beam_a | 616 | 0, 1 | 8 |
| `games/start_side/assets/ship.txt` | gun_0_a | 912 | 4, 5 | 4 |
| `library/models/biplane.txt` | cowl | 262 | 5, 7 | 6 |
| `library/models/camera.txt` | low | 254 | 4, 7 | 1 |
| `library/models/guitar.txt` | body | 118 | 2, 5 | 3 |
| `library/models/ship.txt` | gun_0_a | 912 | 4, 5 | 4 |
| `library/models/tower.txt` | mound | 584 | 0, 3 | 4 |
| `library/models/tower.txt` | mound | 244 | 1, 4 | 4 |
| `tank` | (no name) | 14 | 3, 7 | 4 |

## What the rays corrected
- **The looks are more careful than they must be.** A coarser look (39a97235f, never released) called nine more meshes closed: parts of explorer, keeper, nora, tomas, ferryman, mender (two levels) and songbird (two levels). They were
  taken for missed folds and the finer look was put back. With 400,000 rays a mesh no far side of them is ever seen: most likely those folds only shut in some air. So there is something to gain here, once the look asks whether a pocket can be seen
  and not only whether it is there.
- **One level was wrong, in 0.6.0 as well**: the third level of a piece of cloth of `nora` (mesh 6, 78 triangles, 4 cm wide), folded through itself. It shows only where it differs by under a pixel. Meshes of up to 133 triangles are now looked at in 36
  places a triangle instead of 10. No level is wrong after that; 54 levels and one mesh keep their far sides that did not before. Small meshes that `outward` does not know take up to four times as many frames until they are known.

## For whoever makes the verdict at build time
- **How much is there to gain?** Of 1,791 meshes (figures, creatures, vehicles, shapes, recipes) 1,502 have no open edge and 1,372 are drawn without far sides. 20,000 rays a mesh see a far side of 67 of the 130 between. So up to
  63 more could follow, fewer if more rays find something; houses were not counted this way. The larger gain is time: what is known at build time holds in the first picture, not after seconds.
- **Do not let rays decide, only judge.** They miss narrow gaps (54 found with 2,000 rays, 67 with 20,000). At build time there is room for an exact question: can the pocket behind this triangle be reached from outside? If it cannot, its folds do not matter.
- **The look at run time has to stay** for meshes that a game makes while it runs, and for the levels of detail: they are made on the player's machine from what is read back (`levels.blood`), and each needs a verdict of its own.
  A closed mesh can have a level that is not (`nora`), and the other way round. Either the levels are made at build time as well, or they keep `outward` and `Sift`.
- **A verdict belongs to one exact list of triangles.** `remesh.blood` takes it back when a mesh changes. A stored one needs a sum over places and order of triangles beside it, or an old one makes holes. Anything that moves corners after
  the verdict (bones, shapes that blend, wind) is a question to settle first: I did not look into how far the present one is safe there.
- **It says nothing about the eye inside.** The far sides are left out only where the eye is outside the box of the copy, and never for a mirror image (`closed.blood`: `outside`, `stand_of`). That stays a question of each picture.
- **`tools/far_sides` asks `gfx.leaves_out`**, which works the verdict out afresh. If it comes from a file, let the tool ask what the engine will really use, or it judges something else.
- In a row of things placed one by one (`sheets.blood`) closed ones under `DRAW_WORTH` corners go along with open neighbours, for a call of their own costs more. More closed meshes make these rows whole, so count the calls as well as the time.
