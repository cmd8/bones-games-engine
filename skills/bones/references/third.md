# Third person · Lantern run

Walk with WASD, look with the mouse and jump with F. Gather the six gold lights. Dodge the red sentry. Time runs nine times faster on contact.

```sh
node skills/bones/game.mjs third lantern_run
tools/bones check lantern_run
tools/bones test lantern_run
tools/bones screenshot lantern_run --play "hold W 0.4s, press F"
tools/bones playtest lantern_run --web
```

The first command makes the whole game. Or take `tools/bones new lantern_run --kind third --empty` and apply these ten changes in order. In `games/lantern_run/lantern_run.blood`, → replaces text and ↓ adds the next line. Scene means `assets/world.scene`. A written `\n` starts another line.

In `Game.step`, `move_world()` turns the stick with the camera. `hero.step` moves first, `level.step` advances the world. `hero.film` keeps the view out of walls.

- **Hero** `anim.HumanDesc {}` → `anim.HumanDesc { shirt: math.Vec3.new(0.05, 0.4, 0.36) }`
- **Place** Scene `cover meadow` → `cover dry`
- **Light** Scene `sky look=fair` → `sky look=golden_hour`. One word gives hour and weather. Try `moonlit` or `rain`.
- **Camera** `orbit distance 5.2` → `orbit distance 6.5`
- **Goal** Scene `entity point_1 of=point at=0,0,0` ↓ `entity point_6 of=point at=2,0,-7`. Copy another point with its own name to add one more.
- **Foes** Scene `end of scene` ↓ `entity guard at=-3,0,2 tags=foe,ghost\n  mesh sphere size=1,1,1 color=#ef3028 glow=2\n  script lift to=6,0,0 period=5`.
  In Blood `g.level.step(mut g.k, feet)` ↓ `for p in g.level.tagged("foe") { if feet.distance(p) < 0.95 { g.round.left = (g.round.left - 8.0 * kit.TICK).max(0.0) } }`.
- **Words** `Gather all points before the time is up` → `Gather gold and dodge red`. `"${g.round.points} / ${g.round.need}"` → `"Lights  ${g.round.points} / ${g.round.need}"`
- **End** `g.k.over("You found them all", if g.round.left > 45.0 { 3 } else { 2 }, rows)` → `g.k.ended("All alight", "All lights collected", true, rows)`
- **Sound** `k.sound("point", "coin")` → `k.sound("point", "soft bright bell")`. The pickup already plays it.
- **Keys** `app.KEY_SPACE` → `app.KEY_F` for jump. Bind before `k.ready()`.

Use `tools/bones api kit.Level.tagged` for moving traps, `tools/bones guide scenes` for more scenery. Change the radius in the foe rule to adjust difficulty.
