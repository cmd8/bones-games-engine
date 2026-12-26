### Faster
- `gfx`: a shadow map that would show what it shows already is not drawn again. What is placed, and a few pushed things that stand still, then cost nothing in the maps of the sun and of lamps; what moves, comes or goes has them drawn at once. A page of cascaded shadows takes 0.58 ms of the graphics card instead of 0.91 at 1080p on an NVIDIA GB10. The picture is the same; while the camera walks a few pixels at the edge of a far shadow may differ. Games need no change.
- `gfx`: the last effect on light develops the picture in its own pass, and an effect that takes the picture from `src_at` alone no longer asks for a pass that makes it plain first. The depth is copied only for an effect that names it. A plain look with one effect takes two passes instead of four. Games need no change.
- `gfx`: in a browser things without textures hand fewer numbers from their corners to their pixels.
- `mat`: a solid surface of your own that says nothing of `alpha` can no longer drop a pixel, so that Apple's cards leave out what something nearer covers.
### Added
- `rhi`: `Cmd.still` says that a part of a pass draws the same whenever its words are the same, and `Cmd.cut` takes passes out of the middle.
