### Changed
- `bones check GAME` also reads the game's `.level`, `.pieces` and `.style` files and names a wrong word with its file and line.
### Fixed
- `phys`, `nav`, `ws`: what two threads write side by side now lies at least 128 bytes apart, as 0.7 did for `gfx` and `sprite`: the narrow and broad phase, the planners of a crowd, the lanes of a server. No time was measured for it. Games need no change.
- `gfx`: the far pictures of a model that is hidden keep its shadow, as the model itself does, and those of a model with `casts: false` cast none.
- `gfx`: `Batch.add_levels` with far pictures as large as the model's own maps (`Far { tile: 64 }` and maps of 512 pixels) failed with "conflicting usages".
