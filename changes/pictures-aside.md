### Faster
- The pictures of a `.glb` or `.gltf` are decoded apart from the model. `asset.Store` takes them a few a frame, four side by side where a browser gives the game threads, and a level of `kit` decodes them on all threads of the game, natively too. The model is the same to the byte, and it is still never shown with some of its pictures. The helmet of the glTF example of three.js, five pictures of 2048 px, is whole in a browser after 433 ms where it took 504, and after 458 for 490 on a first visit.
- Where a page has no threads, a model that a running game asks for is decoded one picture in a tick: the game no longer stops for all pictures of a model at once. The smallest piece is one picture, 45 ms for a JPEG of 2048 px, and the stop in which the model is built and handed to the card stays as it was. While a game starts nothing is split there, so a start takes as long as before: the start is over when a tick of the store finds everything that was asked for ready or failed.

### Added
- `gltf.coded`, `Coded.decode`, `gltf.read_with` and `gltf.read_any_with` decode the pictures of a model where and when you like, and build the model from them.
