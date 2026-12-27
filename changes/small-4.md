### Added
- `app`: a constant for every letter, digit and function key, `KEY_B` and `KEY_P` too, for Shift, Ctrl, Alt and Command on both sides, and for Insert, Delete, Home, End and the page keys; scripts of `bones play` know them by the same words. One table has them all: `engine/input/README.md`.
- `bones model export`: `--most 20000` keeps a file to a number of triangles, or says what to do; `--shade corners` cuts no flat face for the baked shade, so that a box has its 12 triangles, and `--shade none` bakes none; `--parts lid,handle` makes these parts nodes with one mesh for each material and joins the rest; `--unturned` leaves the top node unturned. `model.Bake.most` is the same limit in Blood.
- Model recipes: `sides=` on a ball, from 8 (coarse) up; it was refused, with a hint at `slices=`, which cuts across for a bend and makes nothing rounder. The sides of a torus' tube, `ring=`, stand in the guide now.

### Fixed
- `bones model export` says how many of its triangles are cuts for the baked shade, which `look` does not count, and that the top node is turned by 180 degrees.
- Model recipes: `bevel=0` on a strap (`pipe … flat=(w,h)`) leaves its edges sharp, as on every other shape. On an `edit` line, where it comes too late and did nothing without a word, `check` and `look` say where to write it.
- Model recipes: `uv=cylinder` on a thin ring wound the pattern about the wrong axis, on a cone it lay askew, and one strip at the seam was smeared. It goes straight round now, about the axis the part is round about (`grain=y` still names another), and meets itself at the seam. No recipe of the library uses it.
- `ui`: outlined and glowing text. A rim within half a pixel of what the picture of a letter holds (a sixth of the size of small text, a tenth of large), bold letters from the browser, and rims of half the size left a faint dark box round every letter. A rim that no picture has room for ends where the picture does.
