### Faster
- `gfx`: blended things read the sun's shadow in one cascade, the one made for their distance, with four looks at fixed places, where up to 32 were taken before. The near, soft shadows of `Post.soft_sun` stay as they were on them too.
- `gfx`: a blended mesh whose triangles all lie in one plane and look one way is drawn with one call, not once for its far sides and once for its near ones.
- `gfx`: in browsers with WebGPU a blended sheet without textures gets the light of the sky and its place to the sun once and not in every pixel.
- `gfx`: nothing is computed for haze in a scene that has neither air nor fog.
- `vfx`: effects no longer keep the depth of the last picture unless one of them collides with the scene (`collide scene`).
- `vfx`: sparks and other round glowing sprites that do not fade before what is behind them (`soft 0`) are drawn by a leaner shader until an effect needs more.
