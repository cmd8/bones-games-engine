### Added
- `letters`: two pixel faces of our own as points, `letters.dots(letters.PIXEL5)` with letters of 5 x 7 and `PIXEL8` with bolder ones in cells of 8 x 8, for sprite sheets, maps of cells and boards of lamps: Latin with all accents of Europe, digits, arrows, signs, frames and blocks.
- `ui`: text set free. `Canvas.free` turns a text by any angle, bends it, and gives it two rims, a shadow, a colour at the foot and gloss; `Canvas.along` lays it along a way, `Canvas.letters` moves, turns, grows and tints each letter by a rule of yours, and `Ui.free` puts such a title into a panel. Five dances are ready: `ui.Dance.Hop`, `Wave`, `Swing`, `Shake`, `Arrive`.
- `ui`: `u.canvas.face("comic")` gives any face for any text, several at once. Before, one display face served titles and counters only.
- `ui`: six faces for screens, drawn for Bones: `pixel5` and `pixel8`, which stay on whole pixels, `terminal` and `typewriter` of one width with frames and blocks, and `seven` and `fourteen` of bars, with the dark ones showing. A game carries only those it names.
- `ui`: `Paint.gloss` for glass and gel, `gloss` in themes, and a sixth theme, `Lagoon`, that uses it.

### Changed
- `ui`: a game with an interface grows by some 10 KB of WebAssembly before packing. Pictures of games that use nothing of this stay the same to the bit.

### Fixed
- `ui`: `TextStyle.outline` goes up to half the size, as thick at every size. Beyond a tenth of it large letters used to get a box instead of a rim.
- `ui_demo`: a page of it opens by address in a browser again, `?UI_PAGE=pads`. The old name `BONES_PAGE` is what a page in a browser says its own address with. With it `tools/test/pads.mjs`, which tries gamepads in a browser, sees the pages it asks for.
