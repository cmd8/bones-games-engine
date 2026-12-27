# First person · Trail of sparks

Follow the gold sparks with WASD and mouse look. Jump with F. The red guard sweeps the path. Time runs nine times faster on contact.

```sh
node skills/bones/game.mjs first spark_trail
tools/bones check spark_trail
tools/bones test spark_trail
tools/bones screenshot spark_trail --play "hold W 0.6s"
tools/bones playtest spark_trail --web
```

The first command makes the whole game. Or take `tools/bones new spark_trail --kind first --empty` and apply these ten changes in order. In `games/spark_trail/spark_trail.blood`, → replaces text and ↓ adds the next line. Scene means `assets/world.scene`. A written `\n` starts another line.

Keep `hero.hidden = true`. `rig.heading()` gives the direction you face. `g.k.view.eye` and `g.k.view.forward()` give the start and direction of a shot.

- **Hero** `hero.hidden = true` ↓ `hero.run = 6.4`
- **Place** Scene `cover meadow` → `cover dry`
- **Light** Scene `sky look=fair` → `sky look=golden_hour`. One word gives hour and weather. Try `moonlit` or `rain`.
- **Camera** `camera: "first"` → `camera: "first fov 68"`
- **Goal** Scene `entity point_3 of=point at=-9,0,-7` → `entity point_3 of=point at=0,0,-8`. Use X for left and right, negative Z for forward.
- **Foes** Scene `end of scene` ↓ `entity guard at=-2,0,-2 tags=foe,ghost\n  mesh sphere size=1,1,1 color=#ef3028 glow=2\n  script lift to=5,0,0 period=5`.
  In Blood `g.level.step(mut g.k, feet)` ↓ `for p in g.level.tagged("foe") { if feet.distance(p) < 0.95 { g.round.left = (g.round.left - 8.0 * kit.TICK).max(0.0) } }`.
- **Words** `Gather all points before the time is up` → `Follow gold and avoid red`. `"${g.round.points} / ${g.round.need}"` → `"Lights  ${g.round.points} / ${g.round.need}"`
- **End** `g.k.over("You found them all", if g.round.left > 45.0 { 3 } else { 2 }, rows)` → `g.k.ended("Trail complete", "All lights collected", true, rows)`
- **Sound** `k.sound("point", "coin")` → `k.sound("point", "high chime")`. The pickup already plays it.
- **Keys** `app.KEY_SPACE` → `app.KEY_F` for jump. Bind before `k.ready()`.

Use `tools/bones api kit.Level.tagged` for moving traps, `tools/bones guide scenes` for more scenery. Change the radius in the foe rule to adjust difficulty.
