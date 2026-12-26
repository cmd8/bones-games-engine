### Added
- The page shows the roguelike and the platformer among the games to begin with.

### Changed
- `gen`: the proof of a level from the side runs where one can run and jumps only where one must: over 12 seeds of the sample `RIDGE` 356 jumps instead of 715, and 47 % of the time in the air instead of 90 %. Things `on=jump_arc` therefore lie over gaps, thorns and steps instead of above level ground. The same levels as before, in the same time; what lies on the way of the jumps moves.
- `gen`: faults of one text come in one round: unknown rooms, kinds and words of a pick are told together with lines that cannot be read, and nothing that only follows from another fault. When every `way` waits for a word of a `pick` and a word has none, that is a fault now; it was a level without a way before.

### Fixed
- `bones model view RECIPE --save FILE.png` keeps a single picture, as it kept a sheet of many; `look`, `sheet` and `lods` too. It was passed over in silence. What keeps nothing, such as `check`, says so.
