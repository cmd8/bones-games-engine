### Added
- `gfx.Post.flat`, or `picture flat 1` in a look: a whole picture whose colours come out as they are written, to 1 in 255, without exposure and tone curve. For palettes, paper, posters and pixels, which had to be computed backwards until now.
- `geo.Paint.Written`, `written(color)` in shaders of `mat` and `bones_written(color)` in your own: one surface that keeps its colour in a picture that is lit and exposed like any other.
- `mat.Painter` uses the colours in a mesh's vertices: a model of many colours is one mesh and one draw instead of one for each colour. They reach shaders in `in.tint`; meshes without colours look as before.
- `Painter.meshes(model)` takes a model with the colours of its materials, a recipe's in one line.
- **A camera without perspective**: `gfx.Camera.wide` and `gfx.parallel(target, from, metres)`, `iso wide 18` in `KitDesc.camera` and `seq.RigDesc`, `wide=18` in a scene's `camera` block. Lamps, sun shadows, occlusion, fog, focus, mirrors, reflections, `taa`, decals, culling, coarser meshes and picking with the mouse all know it, and so do terrain, water, foliage, effects and bounce light.
- `Level.camera(name)` gives a game the view of a `camera` block in its scene.
- `Camera.snap` (on in `kit`) slides such a picture by whole pixels, so nothing in it swims.
- `bones_to_eye`, `bones_range`, `bones_deep` and `bones_eye_of` for shaders of your own that should work with both kinds of camera; `Camera.ray` and `View.ray` for picking.
- `games/town_demo`: `ISO=40` and `NIGHT=1`.
- Both work under a drawn look: a written colour stays as written, and looks draw their lines and marks for a camera without perspective too, as does fog of two colours.

### Fixed
- In browsers that start a game before the graphics card is there, a shader that a game compiles itself (`rhi.try_shader`, and so every `mat.Painter` shader of a game's own) no longer brings `bad handle: shader … is gone, or never was`.
