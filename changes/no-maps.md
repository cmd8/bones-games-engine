### Faster
- `gfx`: what has no textures is drawn by a shader that knows none. The driver no longer plans for four pictures that nobody reads. The picture is the same. Games need no change; in a browser the shader of before draws until the new one is made, so no first picture waits for it. MEASURED
