### Faster
- `gfx`: a game pays only for what its look shows. What `Frame.post` has switched off is neither made nor drawn: no glow without `bloom`, no light meter with a fixed exposure, and without FXAA and sharpening the picture is developed straight into the window. A look with all of it off takes three passes instead of four and two that compute. The picture is the same. Games need no change; one that wants a plain look from the start sets `post` before `Frame.equip`.
- `gfx`: the plain sky is drawn last, only where nothing stands before it. The picture is the same.
- `mat`: `Painter` packs a thing once, when it is pushed, in 80 bytes instead of 112, and puts in order what was pushed together instead of every thing.
- `mat`: in a browser a shader of `Painter` is asked for at once, no longer after the browser has judged it. Until then the checker stood in, and the first picture waited for its shader as well.
### Added
- `rhi`: `Cmd.at_last` draws something behind everything at the end of a pass, and `Pipeline.solid` says what hides it.
