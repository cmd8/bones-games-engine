### Added
- `gfx`: `Post.one_sample`, and `KitDesc.one_sample` in the kit, beside `taa`: the scene is drawn with one sample a pixel instead of four. It saved 16 to 20 % of the graphics card's time on an RTX 5090, a sixth to a fifth; thin bright lines flicker 3.6 times as much while the camera turns, more than without `taa`, and a little while it stands. For dense scenes on weak cards, not for wires, blades of grass or thin bright bars. Off by default, never switched on by a quality level, and it may change while the game runs.
- `rhi`: a pipeline for four samples a pixel may be drawn into a picture of one; the host makes its second version when it is needed. The part `//#single` of a shader is for that version, and `rhi.single` says that such pictures are coming. Cut-outs of your own with `alpha_to_coverage` need such a part to keep soft edges there.

### Fixed
- `gfx`: with `taa`, labels or `motion` and a drawn look (`Kit.draw_as`, `Frame.wear`) at once, the graphics card refused the shaders that tell where things were, so moving things had no motion. They wear no look any more.
- `app`: an app took every fault of the graphics card out of `rhi.take_error` as soon as its picture was shown, so a test that draws with an app or the kit never saw one. They stay there now; the log says how many are new.
