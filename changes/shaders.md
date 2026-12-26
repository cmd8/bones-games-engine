### Changed
- In a browser the ground turns wet, a roof keeps off the light of the sky, and an effect shows a look that no effect had before, a moment later when this first happens in a running game: the shaders for it are made then, and the picture goes on meanwhile. Natively rain and roofs are in the shaders from the start, and only a new look makes the picture wait, once. Whoever wants it at once says `rhi.part_gently("wet")` or `rhi.part_gently("roofs")` at the start, or defines the effect there.

### Added
- `bones_fog_solid(light, world)` for shaders of your own in the opaque pass: the picture of `bones_fog`, and quicker to compile. `bones_fog` stays as it is, and is the right one for glass, water and particles.
- `bones_far_light`: a shader of your own that lights what is far away in fewer steps shares lamps, rain and decals with `bones_light` ([how](../engine/gfx/README.md)).
- `Batch.expect` asks for the plain scene shader early, so that a browser makes it while the game builds its world. A game with `Kit` has it already.
- `rhi`: a part of a shader between `//#if WORDS` and `//#end if` is in it only when the shader says one of the words elsewhere; `rhi.part_gently` joins a part while the game runs on.

### Faster
- **Shaders compile in less than half the time, in every game and without a change to it.** A lit material takes 25 instead of 66 ms when a browser makes 64 at once, and 0.11 instead of 0.27 s alone; ground, grass and trees 0.13 to 0.21 instead of 0.26 to 0.49 s, sprites of an effect 0.04 instead of 0.15 (Chromium, Linux, RTX 5090, nothing kept). A shader has the light of clear coats, cloth, leaves, skin, hair, rain and roofs only when its material or the scene has them, and nothing twice. The picture is the same.
- **Something new costs no picture any more when it is ready in time.** In a browser the frame after a new shader was left out although its picture had long been shown: 33 instead of 17 ms, right after the first picture and at every new effect or material in play.
