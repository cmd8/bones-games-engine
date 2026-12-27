### Added
- `mat.Painter.free`: gives back all GPU memory of a painter. `mat.Painter.sent_material_bytes`: the bytes of materials that the last `upload` sent.

### Faster
- `mat.Painter` with hundreds or thousands of materials, in a browser: their numbers lie together in few buffers, 256 to each, where each material had a buffer of its own. Games need no change, and the picture is the same.
