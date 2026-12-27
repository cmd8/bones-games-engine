### Changed
- A page in a browser no longer asks for a `game.pack` that is not there. Every file of a game waited for that answer, so pictures and models came one trip to the server late.
- A surface shader of `mat` brings only the light it can use. One that is unlit for certain (`s.unlit = 1.0;` outside of blocks, or `return written(...)`) brings none, and one that names neither coats, cloth, leaves, glass nor a baked texture leaves those out. It compiles sooner and looks the same.
- In browsers `mat.Painter` has the shaders of its first materials compiled while the first models are still on their way.
- A small 3D page in a browser is some 60 KB less to fetch. The reader of packs comes only in a release and in games that name one, and the readers of OBJ and PLY models only where a file has such a name.
- In a browser, shaders of a game whose first picture has no sun, or no lamp with a shadow, leave out the code for it. Where the graphics card is ready before the game, Chrome draws the first pictures with it and goes over to the smaller shaders when they are there. The code comes as soon as it is needed, and a running game does not wait for it.
- A sky that is the same in every direction is no longer captured and filtered, and lists of lamps are not written before there is a lamp: up to five shaders fewer that the first picture waits for.
- In a browser, a scene with nothing but blackness around it and no light that bounces leaves out the code for the light of the surroundings, and one with up to four plain lamps the code that looks up which lamps are near. The picture is the same, and it takes the graphics card less time. The code comes when it is needed, and no picture waits for it: the first sky after blackness comes a moment later, together with its light.
- With up to four plain lamps nobody sorts them into lists any more, in a browser or natively.
- In a browser a pipeline is made again for a part of its shader only if it reaches what the part changes.
- In Chrome and Edge a running game stands still no longer when its first lamp with a shadow lights up. The shaders that then take the place of others are made a few at a time and not all at once. A game that has such a lamp somewhere in its scene, or in an effect, gets them a second after its start, and one that asked for a part of a shader in play has it on the next visit before it asks.
- In a browser the shadow of a lamp whose shaders come late fades in.

### Added
- `rhi.part_likely` and `rhi.part_spared`: a part of a shader that most games need, and that the first picture may do without.
- `rhi.part_there` tells whether everything drawn so far has a part that joined gently.
