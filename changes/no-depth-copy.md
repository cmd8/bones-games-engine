### Added
- `gfx.Frame.keep_depth`: `scene_depth` is there after every picture. `rhi.Caps.reads_depth` says whether a shader, group, view or copy is known that reads it.
### Changed
- `gfx`: a frame of your own that ends with `skip_late` no longer copies its depth when nothing is known to read it, and on GPUs that draw tile by tile the depth then stays in the tile. Games of the kit keep the copy, for their particles fall on what the last picture showed. Whatever reads it is noticed by itself, from its first picture on. Only something that comes in the middle of a game and at once wants the depth of the picture before finds that of an older picture, once; set `Frame.keep_depth` for that.
