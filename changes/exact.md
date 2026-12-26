### Added
- `gfx.Post.flat`, or `picture flat 1` in a look: a whole picture whose colours come out as they are written, to 1 in 255, without exposure and tone curve. For palettes, paper, posters and pixels, which had to be computed backwards until now.
- `geo.Paint.Written`, `written(color)` in shaders of `mat` and `bones_written(color)` in your own: one surface that keeps its colour in a picture that is lit and exposed like any other.
- `mat.Painter` uses the colours in a mesh's vertices: a model of many colours is one mesh and one draw instead of one for each colour. They reach shaders in `in.tint`; meshes without colours look as before.
