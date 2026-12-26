### Added
- `model`: `round=(0.1,6,upright)` and `bevel=` with the same word round only the edges that go up, as at a table top, a phone or a tray; `top` and `bottom` take the rim of that side. Without a word it is every edge, as before.
- `model check` names a part that is folded over, so that its inside shows, or whose surface lies inside out, with the place. What only sinks into itself, as a pipe in a tight bend, is no fault.

### Faster
- `model`: cuts take a third to half of the time, and leave fewer triangles: a plate with 8 by 8 round holes has 8,460 instead of 2.8 million and is there in 0.3 s instead of 9.5.

### Fixed
- `model`: `bevel=` and `round=` after a cut no longer tear or fold the surface. Where a hole leaves no room for the width it shrinks there and nowhere else. Such an edit takes longer than before, about 3 ms for a block with three cuts. The advice to bevel before every cut is gone.
- `model`: `shell=` after a cut has walls of the asked thickness that do not pass through each other. Where no room is left inside, or the walls cannot be made clean, the line is refused with the reason, instead of giving a solid turned inside out. Where cuts come close this takes about 20 ms a part; elsewhere it costs what it did.
- `model`: `cut`, `join` and `common` leave no edge that is used twice and hardly any needle-thin triangles, and no longer fall back to a coarse grid, which melted corners. A result of more than 400,000 faces is an error that says so.
- `model`: small letters and drawings with fine corners keep a clean rim: it narrows where it would fold over.
- `library`: the rim of `bucket` no longer crosses its own wall.
