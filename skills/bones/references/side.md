# Side view · Field hurdles

Run across the field with A and D. Jump with F to clear the moving red ball and reach the lights on the boxes. Time runs nine times faster on contact.

```sh
node skills/bones/game.mjs side field_hurdles
tools/bones check field_hurdles
tools/bones test field_hurdles
tools/bones screenshot field_hurdles --play "hold D 0.5s, press F"
tools/bones playtest field_hurdles --web
```

The first command makes the whole game. Or take `tools/bones new field_hurdles --kind side --empty` and apply these ten changes in order. In `games/field_hurdles/field_hurdles.blood`, → replaces text and ↓ adds the next line. Scene means `assets/world.scene`. A written `\n` starts another line.

The world is 3D. Keep `g.hero.body.pos.z = 0.0` in `step` and all platforms on that line. X goes right, Y up. A box stands on its base.

- **Hero** `jump_height = 1.9` → `jump_height = 2.4`
- **Place** Scene `size=2,1,2` → `size=2.6,1,2`
- **Light** Scene `sky look=fair` → `sky look=dawn`. One word gives hour and weather. Try `moonlit` or `rain`.
- **Camera** `side distance 12` → `side distance 10`
- **Goal** Scene `entity point_5 of=point at=14,0,0` → `entity point_5 of=point at=13,0,0`. Put the lights on the tops of boxes at Y = 1.
- **Foes** Scene `end of scene` ↓ `entity guard at=3.9,0,0 tags=foe,ghost\n  mesh sphere size=1,1,1 color=#ef3028 glow=2\n  script lift to=2.2,0,0 period=5`.
  In Blood `g.level.step(mut g.k, feet)` ↓ `for p in g.level.tagged("foe") { if feet.distance(p) < 0.95 { g.round.left = (g.round.left - 8.0 * kit.TICK).max(0.0) } }`.
- **Words** `Gather all points before the time is up` → `Jump over red for the lights`. `"${g.round.points} / ${g.round.need}"` → `"Lights  ${g.round.points} / ${g.round.need}"`
- **End** `g.k.over("You found them all", if g.round.left > 45.0 { 3 } else { 2 }, rows)` → `g.k.ended("Clear across", "All lights collected", true, rows)`
- **Sound** `k.sound("point", "coin")` → `k.sound("point", "bright bell")`. The pickup already plays it.
- **Keys** `app.KEY_SPACE` → `app.KEY_F` for jump. Bind before `k.ready()`.

Use `tools/bones api kit.Level.tagged` for moving traps, `tools/bones guide scenes` for more scenery. Change the radius in the foe rule to adjust difficulty.
