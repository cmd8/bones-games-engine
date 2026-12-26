### Changed
- `dungeon`: every seed gives another level than before, for its draws come from `engine/seed` now. A level that has to stay as it was wants to be kept as data. `Kind` has one more case, `.Mouth`: a `match` over it needs a line for that.

### Added
- `dungeon.Piece` and `Recipe.pieces`: rooms drawn by hand, a sign for a metre, with doors, chests, foes and furniture, "far from the entrance", "exactly here" or one of several. In the text of a recipe they are lines too. What cannot be had is told in `Dungeon.notes`.
- `dungeon.GateDesc` and `Recipe.gate`: a way in from outside, a door in a slope or a stair down from open ground. `Mouth.put` sets the level into the world, `Dungeon.opening` says what the land leaves open.
- `dungeon.Recipe.builder`: the level of `build` in steps of about a millisecond, for `par.Later`, so that no picture is late.

### Faster
- `dungeon`: a level is made in about half the time.

### Fixed
- `dungeon`: seed 7920 began with the second try of seed 1, and so did every pair of seeds 7919 apart.
- `dungeon`: the vault over an opening had undersides that were seen from above only.
- `dungeon`: in mines there were cracks in the corner of a room beside a door.
