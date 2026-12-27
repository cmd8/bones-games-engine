### Added
- `gfx`: `Post.one_sample`, and `KitDesc.one_sample` in the kit, beside `taa`: the scene is drawn with one sample a pixel instead of four. It saved 16 to 20 % of the graphics card's time on an RTX 5090; thin bright lines flicker 3.5 times as much while the camera turns, as much as without `taa`, and a little while it stands. For dense scenes on weak cards, not for wires, blades of grass or thin bright bars. Off by default, and no quality level switches it on. Cut-outs of your own with `alpha_to_coverage` need a part `//#single` in their shader to keep soft edges there.

### Faster
- `gfx`: `Post.taa` costs less, with nothing to change in a game. The passes of a still room with ambient occlusion and `taa` take 1.3 ms at 1080p instead of 1.8 on an NVIDIA GB10 in Chrome, and `taa` in `start_third` and `start_race` a fifth less than before; where no smoke, rain or glass is in the picture it takes another fifth less and holds 17 MB less at 1080p. A late pass that writes depth, as water does, costs one more copy.
- `kit`: with `taa` the clouds before the scene are drawn only where a cloud can stand before something: `start_race` with `taa` needs 14 % less of the graphics card (3.68 to 3.17 ms at 1080p on a GB10). A game that shows glass or other blended things gains nothing by it.

### Fixed
- `gfx`: `Post.taa` softened and unsettled fine patterns of a single hue, such as gravel, grey cloth or a grating. Standing pictures are up to a third closer to one drawn at twice the size, and flicker less.
- `kit`: with `taa`, or with glass or water in view, outlines before an open sky with clouds are smoother by a hair.

### Known limits
- On Apple's cards a picture of `gfx.parallel` that slides by whole pixels (`Camera.snapped`) is not quite the same picture moved: at the edges of what the view cuts off some points differ, 121 in the picture of the test. It was so in 0.7 too.
