### Added
- `sorting`: `sorting.by(mut list) { a, b => … }` puts a list in order as `sort_by` does, for a twentieth of the code in a browser game.
- `held.picture`: reads a picture with the formats a browser build has in it.

### Faster
- Browsers: a second visit starts the game while the browser still opens the graphics card, which takes a sixth of a second. Pipelines, files and figures come during that wait and not after it. `BONES_EARLY=0` in the address switches it off.
- Browsers: a game carries only the readers of the picture and model formats it has. A small page with one JPEG gets 1.0 MB of `game.wasm` instead of 2.1, one with a plain `.glb` 1.3 instead of 2.3, and `show_sprites` 2.7 instead of 3.2.
- Every browser game is 130 to 300 kB smaller, for the engine sorts its lists with one copy of the code instead of two dozen.
