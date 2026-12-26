### Added
- `gfx.Batch.apart`: natively, too, a shader of its own for what has no textures. It is off there, for the first picture then comes 0.1 to 0.45 s later until the driver has kept that shader.

### Faster
- `gfx`: what has no textures is drawn by a shader that knows none; before, the graphics card paid for four pictures that nobody reads. Lighting 400 panes of glass takes 0.73 instead of 0.86 ms, 40000 solid things that stand still 0.19 instead of 0.22 (Chromium, 1920x1080, RTX 5090). The picture is the same. Games need no change: in a browser the shader of before draws until the new one is ready, so no first picture waits for it. Without WebGPU and natively all stays as it was.
