### Changed
- **Models made from words look used by themselves**: wood is boards with knots and sawn ends, iron is forged, rust dark and patchy, colour words washed out, corners hold dirt. `style new` makes them new. `model NAME materials=1` brings back exactly what a recipe without `materials=` was before; recipes that say `materials=2` stay as they were.
- Thin cloth in a recipe hangs between what holds it. `sag=0` keeps it flat, `sag=4` lets it hang most.
- Wheels, pots and other round shapes of a recipe have more sides unless `detail=` says how many.

### Added
- The words `new`, `clean`, `used` and `old`, on a part of a recipe or on `style`.
- Walls of plaster, concrete, stone, darkstone and sandstone lie in patches of a size that suits the part, so that a wall has no cracks as long as a person nor the same crack side by side; `cracks=0..1` says how many there are, `scale_tex` how large a patch is. Steel, aluminium, gunmetal, brass and copper have fine lines.
- `bones model export`: `--most 20000` keeps a file to a number of triangles, or says what to do; `--shade corners` cuts no flat face for the baked shade, so that a box has its 12 triangles, and `--shade none` bakes none; `--parts lid,handle` makes these parts nodes with one mesh for each material and joins the rest; `--unturned` leaves the top node unturned. `model.Bake.most` is the same limit in Blood.
- Model recipes: `sides=` on a ball, from 8 (coarse) up.
- A recipe in a scene may be in an art style (`style art=comic-ink`) and may use models of the library by name (`use barrel`). Browser builds and packed games bring those files along.
- `mat.Painter` uses the colours in a mesh's vertices: a model of many colours is one mesh and one draw. They reach shaders in `in.tint`; meshes without colours look as before. `Painter.meshes(model)` takes a whole model so, a recipe's in one line.
- Cars: `vehicle glass=0.6 gloss=1` in a scene, `vehicle.Paint { glass, gloss }` and `kit.Ride.painted` in code: windows one can look through, with seats, wheel and dashboard behind them. Dark windows stay the rule.

### Fixed
- A stone or plaster wall with a broken size no longer keeps a build running for ever.
- Model recipes: a material of your own keeps its name in files and for games (`wall` could come out as `plaster_wall`), and one that is made further down in the recipe is reported as that, with its line.
- Model recipes: `bevel=0` on a strap (`pipe … flat=(w,h)`) leaves its edges sharp. On an `edit` line, where it comes too late, `check` and `look` say where to write it.
- Model recipes: `uv=cylinder` goes straight round the axis the part is round about and meets itself at the seam; on a thin ring or a cone it was askew. `grain=y` still names another axis.
- `bones model export` says how many of its triangles are cuts for the baked shade, which `look` does not count, and that the top node is turned by 180 degrees.
- `bones model view RECIPE --save FILE.png` keeps a single picture, as it kept a sheet of many; `look`, `sheet` and `lods` too. It was passed over in silence.
- Pictures of round things from `bones model` no longer show a hard edge where the light ends.
