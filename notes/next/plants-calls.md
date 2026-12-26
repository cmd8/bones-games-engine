# Plants of a land without an end: the form of the calls

For `v08/endless`, 26 December 2026, branch `v08/plants`. `engine/foliage/woods.blood` is there and tested; what is marked **soon** keeps this form.

```blood
let w = foliage.Woods.new(plan, foliage.Changes {})            // plan: a foliage.Planting without damp; Changes: what was saved
// w.plan.problem_anywhere() says what is wrong, "" if nothing. Seeds: Planting.seed is seed.small().

// A job for one tile, any rectangle, any order, any thread. The numbers name the rules that it plants; others are minded all the same.
let s = w.sow(foliage.Area.square(x, z, 128.0), [0, 1])        // trees: large tiles, far
let t = w.sow(foliage.Area.square(x, z, 64.0), [2, 3])         // ferns: small tiles, near
while !s.step(w, 300, { x, z => foliage.Soil { y, up, kind: geo.GRASS, damp, room, share } }) {}   // one small step a call
let _ = w.put(key, s)                                          // key: a u64 of yours. It stands
let _ = w.drop(key)                                            // it goes; what was changed in it stays known

w.fell(id)            // Option<Stem>: for good. w.clear(x, z, radius); w.add(rule, species, pos, yaw, scale) -> id
w.log                 // foliage.Changes { felled, planted, cleared }: plain values, all that must be saved
w.near(x, z, 4.0)     // stems by id; w.trunks(x, z, 4.0) for physics; w.find(id); w.cover_at(x, z)

forest.follow(mut w)                                           // soon: sends what came, went and changed since the last call
let turf = foliage.Turf.rolling(frame, turf_desc, roll_desc)   // soon: ground for `Grass` that goes with the eye
turf.follow(eye, 300) { x, z => (soil, (grass, crowns, bare, flowers)) }   // soon: true when all is there
```

What the ground function must keep to:
- The same answer for a place whoever asks. It is asked up to `w.plan.reach(rules)` metres beyond the tile and never farther (for trees 5 m apart about 45 m), so gather roads and places that far out.
- `room`: metres to the edge of the nearest road, house or place. `Rule.verge` keeps away from it. `share`: 0..1, how dense the world wants it. No water is known: give `room` below zero there, or `height_min` in the rule.
- It is asked only for places that the plan and the neighbours have not ruled out already, about once for each plant.

Small plants vanish from the picture at `plan.kinds[k].sight()` metres, trees never.
