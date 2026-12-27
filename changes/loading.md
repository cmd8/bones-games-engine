### Changed
- A page in a browser no longer asks for a `game.pack` that is not there. Every file of a game waited for that answer, so pictures and models came one trip to the server late.
- A surface shader of `mat` brings only the light it can use. One that is unlit for certain (`s.unlit = 1.0;` outside of blocks, or `return written(...)`) brings none, and one that names neither coats, cloth, leaves, glass nor a baked texture leaves those out. It compiles sooner and looks the same.
- In browsers `mat.Painter` has the shaders of its first materials compiled while the first models are still on their way.
- A small 3D page in a browser is 70 KB less to fetch. The reader of packs comes only in a release and in games that name one, the readers of OBJ and PLY models only where a file has such a name, and `host.js` goes out without its comments.
- In a browser, shaders of a game whose first picture has no sun, or no lamp with a shadow, leave out the code for it. Where the graphics card is ready before the game, Chrome draws the first pictures with it and goes over to the smaller shaders when they are there. The code comes as soon as it is needed, and a running game does not wait for it.
- A sky that is the same in every direction is no longer captured and filtered, and lists of lamps are not written before there is a lamp: up to five shaders fewer that the first picture waits for.

### Added
- `rhi.part_likely` and `rhi.part_spared`: a part of a shader that most games need, and that the first picture may do without.
