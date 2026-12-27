### Changed
- `cast`: people with a `look` line are drawn anew: shoulders that slope, leaner frames, cloaks that hang broad and plumb from the shoulders with uneven folds, deeper folds in long skirts, arms close to the body, hands half closed. Clothes, bones and moves keep their names. Your people as they were: `drawn as=0.7` in the recipe, or `Options { extra: "drawn as=0.7" }`. The oldest ready characters, which have no `look` line, are as before.
- `cast.described`: the same sentence and seed give another recipe than in 0.7. A recipe you saved stays as it is.
- `cast.described`: nobody gets a tool, a bag or a hat that was not asked for, unless a trade brings it.
- `anim`: `wave` waves beside the head, no longer before the brow, and `Walker.wide` holds arms as far off as before.

### Added
- `cast`: `headwear kind=`, nineteen kinds of hats, caps, helmets and cloths, in every look: brimmed, peaked, pointed, knitted, straw, top, turban, veiled …
- `cast`: `animal_head kind=` puts one of fourteen heads of animals on a person, and `golem` builds somebody from boulders, with `moss`. In a sentence: "frog man in a cloak", "stone golem with moss on its shoulders".
- `cast`: small and round people with large eyes, by one word: `body proportions=round`, or "small and round" in a sentence.
- `cast.described` knows bare chests, arms and feet, hats by their kind, undertakers, nomads, maids, bards, spirits, robots and more.
- `tools/bones character film`: `stand`, `turn`, `set_off` and `halt` show somebody who stands about, turns on the spot, sets off and stops.

### Fixed
- `cast`: a shirt no longer shows between the leather panels over it, and the corners of a cloak no longer come out through the hood that lies on it.
- `cast`: a knife or a blade at a belt (`at=on_belt…`) hangs with its point down.
- `cast.described`: a shirt lies under the apron that was named with it, and no coat of the dice comes through it.
