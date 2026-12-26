# What a lit pixel costs: tried and measured before 0.7.0, for whoever goes on with glass

All on SpaceSpark (GB10, Chrome, WebGPU), 26 December 2026, by turns, time of the lit pass on the card. Lab: branch `v08/lit-lab` of the versus repository, `stress/lab.sh SCENE --only a,b`; the variants are in `stress/lit-variants.mjs` under the names used here.

## `glass`, 1080p
Bones 3.741 ms, three.js r188 3.138 (4 rounds): 16 % less.

| Variant | Lit pass | Picture |
| --- | --- | --- |
| `no sun shadow` | -17 to -19 % | another one: a bound |
| `nothing but the pass` | -24.5 % | another one: a bound |
| `shadow first` | -3.1 % | the same |
| `haze last` | -3.1 % | the same |
| `shadow first+haze last` | -1.7 % | the same |
| `both+haze behind a check` | -4.2 % | the same |
| `panes in one draw` | -2.3 % | the same; dropped, under 3 % |
| the arithmetic of the shadow written otherwise (`four…`, `fixed…`, `keeps…`, `all of it`) | 0 to +2 % | the same; dropped |

- **Only the sun's shadow is large enough to close the gap.** All else that keeps the picture is at the edge of what can be measured: two changes of -3.1 % give -1.7 % together, so these are not sums, and the order of lines in the shader is mostly luck of the compiler.
- **One cheap cascade for blended things changes the picture**, so it wants pictures and not only times: a shadow's edge on a pane, a pane across the border of two cascades, a far pane whose shadow comes from a coarse cascade, moving sun.
  `no cascade search` and `one tap` in the lab are the bounds for its two halves; measure them first.
- **Haze behind a check** was to go in only if it brings 3 % on the RTX 5090 as well. I have no number from there.
- A smallest-and-largest pyramid of the shadow map was thought through and not built: one more binding in every pipeline and work in every picture, for scenes that mostly have no need of it.
- `glass` in the lab draws one pane after the other, far side and near side with a call each, all of them blended: what is saved a pixel counts as often as panes lie behind each other.

## Solid things at 4K
There the shader is not what is lost. `still`: `nothing but the pass` 3.033 ms and three.js 3.050, Bones 3.489 (2 rounds, before the far sides were left out; its rounds lie 3.293 to 3.685 apart). Filling and far sides decide.
`kinds`, one round only: `nothing but the pass` 2.619, three.js 3.171, Bones 3.795.

## Expected on Apple's cards, not measured
Branches and the number of values between corner and pixel count for more there, storing and loading of the colour and depth targets most of all. Bones discards the fourfold colour and depth at the end of the pass, three.js stores them, so Bones should stand better there than here.

## Traps in measuring
- **Wait before you measure** (`--settle`): 0.35 s after the start the engine is still looking through its meshes. My first numbers of `still` and `kinds` were wrong for that reason.
- **The page's thread depends on where lists lie in memory.** Two builds with the same machine code were 0.05 to 0.15 ms apart in `moving`, because two threads wrote to one line of memory; shifting the heap turned it round. Before you blame a commit for the
  thread's time, shift the heap (`stress/pads.mjs`). In `gfx.Copies` and `sprite.Pen` this is mended.
- The tests of `gputest` use the card: a row measured beside them is lost.
