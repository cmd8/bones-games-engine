### Added
- `bones model check` runs every clip of a model through its whole length and says which part goes into which, how deep and when; hinges, axles and sockets that are sunk into each other at rest are let be. A recipe of yours that was sound may now have a `!` line: it always had the fault.
- `bones model look --clip "open 0.8"` and `view --clip …` show the model at that moment of a clip; `look --clip open` shows twelve moments of it.
- Promises in model recipes: `must seat.top < 0.5`, `must leg on ground`, `must gap(lid,box) > 0.002`, `must open clear`. `bones model look` and `check` measure them on the finished model and say what is, what was wanted and by how much. The model stays the same to the bit, and a game does not judge them. `bones model guide promises` has them all.
- `bones model look --cut x` (or `y`, `z`, `y=0.4`) and `view --cut …` show a model cut open: what is hollow, how thick walls are, what is inside. Goes together with `--clip`.
- `bones assets check` judges the shape of a finished file and not only its format, in every kind that comes in: glb, gltf, fbx, obj, stl and ply. It names holes that one looks into, bodies turned inside out, two colours in one plane and a size that is a unit off, each with its place, and notes what hangs in the air, lies twice in one place, is never seen or lies on its back. A shape with a fault ends with exit code 1; `tools/assets.sh check --format` looks at the file alone, as `bones preflight` does.
- `bones model check` tells pieces of a part that hang in the air while others are held, such as the outer letters of a flat text on a round body. A recipe of yours that was sound may now have such a `!` line.

### Fixed
- `bones assets check` no longer refuses every good .obj, .stl and .ply with "not a glTF".
- Library: `astronaut` no longer waves its arm through its own chest, and the sails of `windmill` turn clear of the door.
