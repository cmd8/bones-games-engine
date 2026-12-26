### Added
- A game in a drawn look with one line: `style art=cel` in a scene, `KitDesc.style`, or `k.draw_as("cel")` while it runs, natively, with WebGPU and with WebGL2. A look is two text files in `library/styles/`, and the README of `engine/style` says how to make one. `games/show_styles` shows them in a yard, a valley and a hall.
- Thirteen looks for running games: `cel`, `comic-ink`, `halftone`, `clear-line`, `pencil`, `ink-wash`, `one-bit`, `woodcut`, `two-tints`, `folded-paper`, `flow-bands`, `glow-grid` and `old-rpg`.
- `gfx.Batch.is_ground` says that a model is the ground, for looks that draw ground otherwise than things.
- `rhi.dress` puts WGSL into every shader with the light of `gfx.PRELUDE`, and `gfx.Frame.wear` draws with it.
- `gfx.Batch.hold` keeps figures in their pose for so many pictures a second, as films made picture by picture do; a look asks for it with `beat`.
