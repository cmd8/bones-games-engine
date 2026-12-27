### Added
- **A camera without perspective**: `gfx.Camera.wide` and `gfx.parallel(target, from, metres)`, `iso wide 18` in `KitDesc.camera` and `seq.RigDesc`, `wide=18` in a scene's `camera` block. Light, shadows, fog, reflections, `taa`, culling, picking with the mouse, land, water, plants and effects all know it. `Camera.snap` (on in `kit`) slides such a picture by whole pixels, so nothing in it swims. Shaders of your own that should work with both kinds of camera use `bones_to_eye`, `bones_range`, `bones_deep` and `bones_eye_of`; `Camera.ray` and `View.ray` are for picking.
- `gfx.Post.flat`, or `picture flat 1` in a look: a whole picture whose colours come out as they are written, to 1 in 255, without exposure and tone curve. For palettes, paper, posters and pixels.
- `geo.Paint.Written`, `written(color)` in shaders of `mat` and `bones_written(color)` in your own: one surface that keeps its colour in a picture that is lit like any other.
- Scenes: `sky fog_near=… fog_far=…` gives fog two colours, near and far, and the sky ends in the same fog. In code `gfx.Environment.fog_hues`, `fog_near`, `fog_far`.
- `Level.camera(name)` gives a game the view of a `camera` block in its scene.
- `gfx`: `frame.time_effect(id, 4)` measures an effect of your own on the graphics card.

### Fixed
- In browsers a shader that a game compiles itself (`rhi.try_shader`, and so every `mat.Painter` shader of a game's own) no longer brings `bad handle: shader … is gone, or never was`.
