### Added
- `tools/bones sprite draw` paints in gouache, ink, watercolour, pencil, cut paper or enamel. Give the picture a light, join silhouettes, taper strokes and recolour eight ready parts with `use brush`. Start with `tools/bones sprite guide paint`.
- `sprite`: pixel art from few calls. `sprite.ramp(colour, n)` gives a stuff its colours from shadow to light; `sprite.palette("8-bit")` and nine others say what may be used, and `Art.to_palette` brings a picture into them. `Art` paints trees, rocks, clouds, bricks, crates, water, flames and more, `sprite.ground_tiles` tiles with edges and corners, `rim` an outline that follows the light. `Kind.auto` takes several sets of 47 tiles and mixes them.
- `sprite.Doll`: figures from a few colours and measures, with eight movements (`idle walk run jump strike hurt fall creep`), from one side, four or eight. Movements of your own are a few lines of numbers.
- `standee`, and in `kit` `k.doll`, `k.standee`, `k.stand` and the block `standee` of a scene: pixel figures that stand in 3D, lit, with shadows, from the side the eye sees. Hundreds are one draw call.
- `tools/bones sprite check FILE --with "palette=handheld size=16x24"`: colours that do not belong, lonely points and wrong sizes, each with its place and what to do; `--with screen` looks at a screenshot for points of mixed size.
- `mat.Screen.flat()`: screen effects over 2D games. New effects "glass tube" and "dither", and `mat.palette_effect(colours)`, which leaves only those in the picture; all three follow the points of the art.
- `sprite.Sky { exact: true }` shows every colour as it was painted; without it light ones bend towards white.

### Fixed
- Drawings: `frame walk-1` is the frame walk-1, as `frame walk 1` is; it was refused as a calculation. Between two numbers `-` is still minus.
