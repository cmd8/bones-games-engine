### Added
- `worlds.Endless`: a land without an end from a seed and `worlds.Rules { height, places, plants }`. Hills, mountains, fens, moors and table mountains with borders nobody could draw, rivers, woods, villages and ruins, roads and bridges between them, great roads over kilometres. It comes in slices of at most 2 ms a frame, ahead of the eye, and is forgotten behind it; the same land comes back, natively, in browsers and with any number of threads.
- `Endless.dig`, `fell`, `log.text()` and `load`: what players change is a short text. A save from other rules or an older engine keeps every change.
- `worlds.Footing` and `worlds.Ways`: `phys` and `nav` go along with whoever walks, over the edges of tiles too.
- `Endless.chart`: a piece of it as a `worlds.Chart`, for makers that know nothing of tiles. `Endless.attend` makes land without a card, for servers and for several players.
- `nav`: `Mesh.open`, `roam` and `update_some`: a mesh that is a window on a larger land and goes along; `World.add_ground`, `swap_ground` and `swap_shape`.
- `phys.World.reheight`: other heights for a height field, without a new shape.
- `kit.Kit.grows`: the grass, flowers and stones of a scene's `cover` on ground of your own, also on ground that goes along.
- `par.Share.spend`: takes off what was done outside of `run`.
