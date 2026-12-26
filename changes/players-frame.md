### Faster
- `gfx`: solid models are drawn nearest first, so that a card which paints as it goes lights fewer things that are hidden a moment later. With the next line an NVIDIA GB10 needs two fifths less for `start_top`, a sixth less for `start_third`, an eighth less for `start_first`, and for `starter` as much as before.
- `gfx`: models without a hole are drawn without the far sides of their triangles, by themselves and without a trace in the picture. In `show_players` the card's frame takes a sixth less. What is open, folded through itself or a mirror image is drawn as before, and so is what the camera stands in.
- `rhi`: `PipelineDesc.until` names a pipeline that draws in the place of another while a browser still makes that one.
- `rhi`: the samples of a picture take no memory on a card that paints in tiles, such as Apple's, while no pass goes on with them: 66 MB at 1920x1080, in every game in Chrome.
- `vfx`: the particles take the memory they need, not at once what `VfxDesc.particles` allows for: 31 MB less in a game with `kit` that has few of them.
- `ui`: the blur behind frosted glass is computed in one pass instead of one for each of its up to ten steps. The picture is the same.
