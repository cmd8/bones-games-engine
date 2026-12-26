### Added
- `tools/bones level`, also over MCP: begins, checks, shows and tries out level texts of `gen`. A fault comes with its line, the closest word and the line itself; `show` draws a level with its rooms, its things and the way that wins it; `many` makes hundreds of seeds and says how different they are and which failed.
- Two new kinds to begin from, both small complete 2D games whose levels come from a text and a seed. `tools/bones new NAME --kind rogue`: five floors of a crypt with keys, gates, foes and chests. `--kind platform`: a goat climbs a ridge in four stages that are made for its own jump, with bells to come back to. Both save by seed and by what is gone, make the next level while one plays, and have an empty version (`--empty`).
- `tools/bones guide levels`, also under roguelike, platformer, procedural and random level: the commands, how a game reads a level text, saves and tests it.
- `gen`: `rules.choose("depth", "deep")` lets the game decide a `pick`, and `tools/bones level … --pick depth:deep` shows it; a line `way` may have `if=`.

### Fixed
- `gen`: a `place` in a room that a level does not have no longer counts as a wish that failed. Levels with rare rooms took several tries more, and rare rooms came nearly always.
- `gen`: a word too many in a line, such as `ground # 9` for `ground # depth=9`, is a fault that names what the line can have. It was passed over in silence. A text with such a word is refused now: take the word out.
