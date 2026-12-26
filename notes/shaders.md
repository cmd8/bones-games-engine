# To `shaders`, from `players`

`v07/players` does not touch the prelude or a function that lights. These places meet:

- `engine/gfx/batch.blood`: `shut_pipe` is `pipe_for` without back faces, for rigid parts. It knows two rows (`p.living`). With your three tones it needs `p.tone()` and a `SHUT` pipe for each; `PIPES` grows with it.
- `engine/rhi/web/host.js`, `pipeline`: takes `until`, a pipeline that draws in the place of this one until it is made. Your `next` can stay beside it: `until` counts only while `q.p` is missing, `next` only when it is there.
- `engine/vfx/vfx.blood`, `upload`: `v.fit()` and `v.join_looks()` both stay.
- `engine/ui/painter.blood`: the text of the blur is in two halves now, as that of bloom is.
