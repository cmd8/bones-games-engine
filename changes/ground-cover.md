### Changed
- `kit`: a `terrain` covers itself. What grows or lies there suits its colour (meadow, forest floor, sand with ripples, snow with drifts, stones, earth), its tone changes over tens of metres, ways are worn from the player's start to people, goals and doors where the scene has no `path`, and it is wet and bare where water meets it. A made floor (`material` of bricks, tiles, asphalt …) and hills with `facets` stay as they were. `cover none` under the `terrain` brings back the old ground, `cover KIND tones=0 ways=no` the old cover.
- `kit`: figures (`Hero`, `npc`, `Actor`) near the eye have a faint light of their own in dark hours that falls on nothing else, so that dark clothes do not vanish on dark ground. `sky black=1` leaves it out; the look `dark_night` keeps less than half of it.
- `kit`: the water of `water` goes dark at dusk and at night like the land round it, and no longer glows in its own colour. By day it is the same. The glow was a fault, so no word brings it back.
- `water`: at night the sea, rivers and lakes are darker than the sky over them: their own colour and their bed no longer take the extra light that lands get then. Day and dusk are the same; `sky black=1` never had it.
- `start_boat`: the two lamps of the jetty light its planks, the boat and the water.
- `kit`: `plants kinds=` without a `season` have that of the look: colours in `autumn`, bare and white in `winter` and `snowfall`, light green in `spring`. `season=summer` brings back green.
- `sky`: at a low sun, at dusk and at night things get more light of the sky, the moon gives more, shadows of a low sun are softer, and the night sky is darker than the land; by day the shade is 15 % lighter. `sky black=1` in the scene, `Weather.black: 1.0` in code, brings back the old light.
- `kit`: at dusk and at night a `mesh` with `glow` and no `light` of its own lights the ground round it, softly and without a shadow. `sky black=1` turns that off too.
- `kit`: a `light` in one entity with a `mesh` no longer throws the shadow of that mesh from within 35 cm: no black disc round the foot of a lamp post.
- `gfx`: ground with `rough` 1 drinks the rain, with few puddles where it was flooded before. 0.95 is as it was.
- `kit`: on High four fifths of the blades of `cover` are drawn, a little wider; on Ultra all of them. Flowers, ferns and stones end at half its `reach`, before at 0.65 of it.
- `bones new --empty`: grass, a trodden path, trees and bushes round a clearing, and the hour in one word, `sky look=fair`.
- `sky.Look.named("night")` is brighter. The old one is `dark_night`.

### Added
- Scene: `sky look=moonlit` gives hour, weather, wet ground and grading together; `KitDesc.look` and `Kit.wear` do it from code. A `sun azimuth height` beside it counts more.
- `sky`: looks `dawn`, `spring`, `moonlit`, `misty_night`, `dark_night`, `snowfall`, `autumn`, `tropical` and `dust`; `Weather.black`.
- `kit`: `cover leaves` and `cover earth`, `cover tones` and `ways`, `plants clear=26` for a clearing.
- `gfx`: `Environment.skylight`, light of the sky on things without a brighter sky, `Light.near`, what a lamp's shadow leaves out, and `Light.hazy: false` for a point light that mist does not show.
