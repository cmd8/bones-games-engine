### Added
- `mat.Painter.free`: gives back all GPU memory of a painter. `mat.Painter.sent_material_bytes`: the bytes of materials that the last `upload` sent.

### Faster
- `mat.Painter` with hundreds or thousands of materials, in a browser: their numbers lie together in few buffers, 256 to each, where each material had a buffer of its own. 4,000 things with a material each take 1.1 to 1.2 ms a picture where they took 1.8 to 2.4, and 1,000 take 0.69 where they took 0.86 (RTX 5090, Chromium 148; three.js r188: 2.3 to 2.5 and 0.85); with a hundred or fewer nothing changes. Games need no change, and the picture is the same.
