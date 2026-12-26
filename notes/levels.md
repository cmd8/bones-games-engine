# To `levels`, from `players`

Branch `v07/players` draws closed models without the far sides of their triangles (`engine/gfx/closed.blood`) and solid runs nearest first. Both meet your branch in `engine/gfx/batch.blood`.

- **Every thinner mesh must be asked too.** A part is drawn without back faces while `Part.shut` holds, and only the full mesh is looked at triangle by triangle. In `add` each mesh of `thinned` goes through `tight = tight && seamless(q.0, first)`. A mesh that you make later, during play, needs the same: where `seamless(idx, first)` is false for it, take `shut` from the part, or draw that step with `pipe_for`. Otherwise a thinner mesh with a hole shows the sky through a model.
- `Batch.record` calls `record_run` for each run, in order or nearest first. The new body of your loop belongs into `record_run`. There `with` is chosen for each chunk: `shut_pipe` when the eye is outside of all its copies (`Lot.outside`), else `pipe_for`; before it changes, what is pending is flushed. The loop over herds chooses in the same way.
- `Lot` has a new field on both sides: `stands` here, `sizes` there. Keep both.
