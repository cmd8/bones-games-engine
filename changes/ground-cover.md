### Changed
- **`kit`: a `terrain` covers itself.** What grows or lies there suits its colour (meadow, forest floor, sand, snow, stones, earth), its tone changes over tens of metres, ways are worn from the player's start to people, goals and doors where the scene has no `path`, and it is wet and bare where water meets it. Made floors (`material` of bricks, tiles, asphalt …) and hills with `facets` stay as they were. `cover none` under the `terrain` brings back the old ground, `cover KIND tones=0 ways=no` the old cover.
- **Nights and low suns are lighter.** Things get more light of the sky and the moon, shadows of a low sun are softer, the night sky is darker than the land, and by day the shade is 15 % lighter. A `mesh` with `glow` and no `light` of its own lights the ground round it at night, and figures near the eye have a faint light of their own. `sky black=1` in the scene, `Weather.black: 1.0` in code, brings back the old light. `sky.Look.named("night")` is brighter too; the old one is `dark_night`.
- `kit`, `water`: water no longer glows in its own colour at dusk and at night; by day it is the same. That was a fault, so no word brings it back.
- `kit`: `plants kinds=` without a `season` have that of the look: colours in `autumn`, bare and white in `winter` and `snowfall`, light green in `spring`. `season=summer` brings back green.
- `kit`: a `light` in one entity with a `mesh` no longer throws the shadow of that mesh from within 35 cm: no black disc round the foot of a lamp post.
- `gfx`: ground with `rough` 1 drinks the rain, with few puddles where it was flooded before. 0.95 is as it was.
- `kit`: on High four fifths of the blades of `cover` are drawn, a little wider; on Ultra all of them. Flowers, ferns and stones end at half its `reach`, before at 0.65 of it.
- `bones new --empty`: grass, a trodden path, trees and bushes round a clearing, and the hour in one word, `sky look=fair`.

### Added
- Scene: `sky look=moonlit` gives hour, weather, wet ground and grading together; `KitDesc.look` and `Kit.wear` do it from code. New looks: `dawn`, `spring`, `moonlit`, `misty_night`, `dark_night`, `snowfall`, `autumn`, `tropical` and `dust`.
- `kit`: `cover leaves` and `cover earth`, `cover tones` and `ways`, `plants clear=26` for a clearing.
- `gfx`: `Environment.skylight`, light of the sky on things without a brighter sky; `Light.near`, what a lamp's shadow leaves out; `Light.hazy: false` for a point light that mist does not show.

### Fixed
- `sky`: when the sun jumps by more than two degrees from one picture to the next, as in a cut to another hour, the next picture no longer shows clouds of both hours in squares.
- `water`: foam on waves and in rapids breaks into fine bubbles and curved streaks, at the same cost.
