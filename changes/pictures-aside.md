### Faster
- The pictures of a `.glb` or `.gltf` are decoded apart from the model. `asset.Store` takes them a few a frame, four side by side where a browser gives the game threads, and a level of `kit` decodes them on all threads of the game, natively too. The model is the same to the byte, and it is still never shown with some of its pictures. The helmet of the glTF example of three.js, five pictures of 2048 px, is whole in a browser after 433 ms where it took 504, and after 458 for 490 on a first visit.

### Added
- `gltf.coded`, `Coded.decode`, `gltf.read_with` and `gltf.read_any_with` decode the pictures of a model where and when you like, and build the model from them.
