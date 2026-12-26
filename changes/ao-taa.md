### Faster
- `gfx`: `Post.taa` costs less, with nothing to change in a game. The four samples of a pixel are averaged inside the tile and never written to memory, the pass reads far less of the past, and a late pass in which nothing was drawn, or a map of motion when nothing moved, is left out. The passes of a still room with ambient occlusion and `taa` take 1.3 ms at 1080p instead of 1.8 on a GB10 in Chrome, and `taa` in `start_third` and `start_race` a fifth less than before. A late pass that writes depth, as water does, costs one more copy.

### Fixed
- `gfx`: `Post.taa` softened and unsettled fine patterns of a single hue, such as gravel, grey cloth or a grating: rounding counted as a change of colour. Standing pictures are up to a third closer to one drawn at twice the size, and flicker less.
