### Added
- A game filmed by a camera that is not perfect, with one line: `style art=tape` in a scene, `KitDesc.style` or `k.draw_as("tape")`. There are `fish-eye`, `body-camera`, `night-vision`, `tape`, `old-phone`, `security-camera` and `old-film`, each with settings from nothing to too much. `strength=0` is the plain picture.
- `early-console`: corners that jump on a coarse raster, patterns that swim, few colours with a dither, hard points, near fog. Any look may use its parts: `grid`, `swim` and `texels`.
- Several styles at once: `k.draw_as("cel + tape slip=0.3")`, or one `style art=…` line below the other. First one drawn look, then cameras in the order in which light meets them.
- `Kit.towards(x, y)` and `Kit.pixel_of(point)` go from a pixel into the world and back, through a bent lens too. `Kit.pointer` does so by itself.
- Looks obey `Reduced motion`: what a style names with `still`, such as weaving, flicker and slipping lines, stops.
- A camera is a line `camera` in a style and a function `look_shot` in its shader; the README of `engine/style` says how to make one.
