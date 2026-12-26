### Added
- Scenes: `plants` grows trees, bushes and flowers of `foliage` from the scene's text, by kinds (`plants kinds="oak 2, birch, fern"`) or by words (`say="autumn birch forest"`), all over the land or round one place, along the shore too. They keep off paths, water, houses and starting places, throw shadows, and their trunks stop people and cars.
- Scenes: `terrain facets=4` makes the ground of flat triangles, for low-poly hills. Feet, wheels, water and ways are on the same planes.
- Scenes: `sky fog_near=… fog_far=…` gives fog two colours, near and far, and the sky ends in the same fog, without an edge at the horizon. In code `gfx.Environment.fog_hues`, `fog_near`, `fog_far`.
- Cars: `vehicle glass=0.6 gloss=1` in a scene, `vehicle.Paint { glass, gloss }` and `kit.Ride.painted` in code: windows one can look through, with seats, wheel and dashboard behind them, and glossier paint. Dark windows stay the rule.
- Models: `model NAME materials=2` has a second edition of the wall and metal materials. Plaster, concrete, stone, darkstone and sandstone are laid in patches of a size that suits the part, so that a wall no longer has cracks as long as a person nor the same crack side by side (the same one comes again four patches on at the soonest at the same height); `cracks=0..1` says how many there are, `scale_tex` how large a patch is. Steel, aluminium, gunmetal, brass and copper have fine lines instead of streaks as of brushed wood. New recipes should start with it. Recipes without it look as they did.
- `gfx`: `frame.time_effect(id, 4)` measures an effect of your own on the graphics card.

### Fixed
- Models: a material of your own keeps its name in files and for games; `wall` could come out as `plaster_wall`, after a look that no part had.
- Models: a material that is made further down in the recipe is reported as that, with its line, no longer as missing.
- Browsers: `app.load_now` in a loop that waits for its file no longer hangs the page: a file that has come is handed out on the next ask. Where a loop can never end, the page says so and stops.
