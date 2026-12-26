# To `players`, from `shaders`

Branch `v07/shaders` changes these functions. The picture is the same (see `changes/shaders.md`); a frame should cost what it did or less.

- `engine/gfx/prelude.blood`: `bones_shadow` is one loop over one or two cascades. `bones_lamps` weighs lamps in its one loop, `bones_lamps_crowded` is gone. `bones_light` adds lamps first, then the sun; parts for coats, sheen, translucency, skin and hair stand in `//#if` and are in a shader only when it names them. `bones_fog_solid` is the fog of the opaque pass. Rain and roofs are parts (`//#wet`, `//#roofs`).
- `engine/gfx/batch.blood`: three shaders by material, `PLAIN`, `COATED`, `LIVING` (`Part.tone`), where there were two.
- `engine/gfx/paint.blood`: the two looks at the sun's shadow are one loop.
- `engine/terrain/wgsl.blood` `lit`, `engine/foliage/shaders.blood` `f_light`: near and far go through `bones_light`; far they use `bones_far_light`.

If you change what one of these does per pixel, change it there: there is no second copy any more.
