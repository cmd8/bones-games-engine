### Added
- `mat.Painter.free`: gives back all GPU memory of a painter. `mat.Painter.sent_material_bytes`: the bytes of materials that the last `upload` sent.

### Faster
- `mat.Painter` with hundreds or thousands of materials, in a browser: their numbers lie together in few buffers, 256 to each, where each material had a buffer of its own. 4,000 things with a material each take 1.17 ms a picture where they took 2.43 (RTX 5090, Chromium 148; three.js r188: 2.48); below a few hundred materials nothing changes. Games need no change, and the picture is the same.
