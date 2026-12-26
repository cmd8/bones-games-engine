### Faster
- `gfx`: solid models are drawn nearest first, so that a card which paints as it goes lights fewer things that are hidden a moment later. `start_third` takes an NVIDIA GB10 a sixth less.
- `gfx`: models without a hole are drawn without the far sides of their triangles, by themselves and without a trace in the picture. In `show_players` the card's frame takes a fifth less. What is open, folded through itself or a mirror image is drawn as before, and so is what the camera stands in.
- `rhi`: `PipelineDesc.until` names a pipeline that draws in the place of another while a browser still makes that one.
