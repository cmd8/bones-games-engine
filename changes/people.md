### Changed
- **`cast`: people with a `look` line are drawn anew**: sloping shoulders, leaner frames, cloaks that hang broad from the shoulders with uneven folds, deeper folds in long skirts, arms close to the body, hands half closed. Clothes, bones and moves keep their names. Your people as they were: `drawn as=0.7` in the recipe, or `Options { extra: "drawn as=0.7" }`. The oldest ready characters, which have no `look` line, are as before.
- `cast.described`: the same sentence and seed give another recipe than in 0.7, and nobody gets a tool, a bag or a hat that was not asked for, unless a trade brings it. A recipe you saved stays as it is.
- `anim`: `wave` waves beside the head, no longer before the brow, and `Walker.wide` holds arms as far off as before.

### Added
- `cast`: `headwear kind=` with nineteen hats, caps, helmets and cloths; `animal_head kind=` with fourteen heads of animals; `golem` for somebody built from boulders, with `moss`; `body proportions=round` for small, round people with large eyes. In a sentence: "frog man in a cloak", "stone golem with moss on its shoulders", "small and round".
- `cast.described` knows bare chests, arms and feet, hats by their kind, undertakers, nomads, maids, bards, spirits, robots and more.
- Characters from other programs can have living skin, shining hair and wet eyes: a line `skin = auto` in the table beside the model (`bones character adopt`), or `skin=auto` in the `model` block of a scene, finds the materials by their usual names; `skin`, `hair` and `eyes` with names decide by hand. Without the line a figure looks as before.
- `tools/bones character film`: `stand`, `turn`, `set_off` and `halt` show somebody who stands about, turns on the spot, sets off and stops.

### Fixed
- `gfx`: a material with `skin` keeps its colour texture and its normal map; a scanned head turned white. `gltf`: materials of FBX files keep their names.
- `cast`: a shirt no longer shows between the leather panels over it, the corners of a cloak no longer come out through the hood that lies on it, and a knife or a blade at a belt (`at=on_belt…`) hangs with its point down.
- `cast.described`: a shirt lies under the apron that was named with it, and no coat of the dice comes through it.
