### Faster
- Many people, animals or other things that joints bend get coarser meshes by themselves as well, in the picture and in every shadow map: `gfx.Batch.push_skinned` and `push_posed` do it, and a game changes nothing. A coarser mesh keeps the corners that a knee needs to bend.
- `anim.Crowd` ticked by a clock of short ticks, as on a fast screen, no longer poses everybody in every one: those near get at least 100 poses a second, those far away as many as at 60 ticks a second, and all move evenly in between. At 60 ticks a second everything is as it was.
