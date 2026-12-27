# Physics in 0.8: who changes what in `engine/phys`

Three branches, joined in `v08/physics`. All that changes bits reaches `join/0.8` in one go. The measurements behind it: branch `bench/physics` of versus.git, `physics/README.md`.

`solve.blood` was split first, without changing a bit, so that nobody edits another's file:

| File | What is in it | Who |
| --- | --- | --- |
| `solve.blood` | one tick: bodies in, contacts in, colours and blocks, results out, `land`, `travel`, `report` | `v08/physics` |
| `settle.blood` | which islands fall asleep, and what is set aside with them | `v08/physics` |
| `narrow.blood`, `broad.blood`, `contact.blood`, `snapshot.blood`, `world.blood`, `collide.blood` and the rest | | `v08/physics` |
| `passes.blood` | `Solver.run`: the list of stages, how many hands, who takes which unit (`work_through`), `PATIENCE` | `v08/physics-threads`, with `engine/par` and `tools/wasm/threads*`. No bit of a result changes here |
| `solve_joints.blood` | `JointRun`: joints made ready (`World.joints_up`), one unit of a pass (`JointRun.pass`), pushes back (`World.joints_back`) | `v08/physics-joints`, with `joint.blood`, `ragdoll.blood` and their tests |

## The seams
- **Joints and passes meet in `JointRun`.** The passes read only `start`, `units` and `live.len()`, and call `pass(i, …)` for unit `i`. When a unit becomes four joints, set `units` and `start` in units, not in joints; nothing in `passes.blood` need change. Whoever needs another grain than 4 asks `v08/physics-threads`.
- **Joints and contacts share** `color` and `Slot` in `solve.blood`, `read_state` and `write_speed` there, `W3` and the `w_*` and `f4*` helpers in `contact.blood`. Use them; if one must change, tell `v08/physics`.
- **`Joint.j` is state** and stands in the snapshot (`Tape.joint`). What is worked out once a tick must not go there: it belongs into `JointRun`. If the number or meaning of kept pushes changes, `v08/physics` changes the snapshot: say what you need.
- **Threads**: whatever a thread's own share is, it may depend on the number of units and hands only, never on what was measured.

## What `v08/physics` moves
1. **Contacts that are kept.** `Manifold` grows by the levers as they were, `Narrow` and `Rest` by how the two bodies stood when their contacts were worked out. `fill_lane` and `contacts_solve` take the levers as they are and turn them no more. The narrow phase asks first whether last tick's contacts still hold. Snapshots hold what is kept; `TAPE_MARK` changes.
2. **A group that is steadier.** An option of a body: islands with such a body get more small steps and stiffer contacts and joints. This reaches `Solver.run` (a second list of stages for a part of the slots) and `JointRun` (a second `hard`, `h`). It comes last, after the other two are merged, and `v08/physics` does it alone.

## Before merging into `v08/physics`
`engine/phys` tests pass, and for `v08/physics-threads` the numbers of `phys_bench hash 3000` stay as they are. Commits that change bits say so in their first line.
