### Added
- Models: `chips=0.3` on a `blob` breaks flat faces out of it, so that rock looks like rock and not like dough, with fewer triangles; `chips=(0.3,20)` says how many faces. See `bones model guide blobs`. `boulders` of the library has it: 1976 triangles instead of 3368. A copy in your game stays as it is.

### Faster
- Models with a `blob` (creatures, trees, rocks, clouds): its shape is made 3 to 20 times as fast, natively and in browsers, and comes out the same to the bit. One lump or thirty, the grid is now kept only where the surface is. `dragon` in a browser's WebAssembly on one thread: 1534 to 79 ms; `boulders`: 66 to 16 ms. The thinning out that follows takes as long as before.

### Fixed
- Models: a `cut` deep in a thick `blob` with small cells is no longer forgotten; the hole was missing without a word. All `blob` recipes of the library and the starters keep their shape to the bit.
