### Added
- `bones scene export GAME --save level.glb`: the whole scene as one file for Blender, three.js or another engine. Every entity is a node with its name, pivot and parent, in the places of the scene file; doors, cars, pickups, ground and paths are in it, lamps and the sun as lights (KHR_lights_punctual). A model that stands often is there once, and so are equal materials. `--light` takes fewer bytes. It is read back before it is saved, and says what it leaves out: sky, grass, water, people, effects, sounds.
- `kit.Level.hand_over` gives a game the same, and `gltf.Stage` puts any models on a stage and writes them.
- `gltf.write_lit` writes lights, and `gltf.read` gives those of a glTF in `Import.lights`, which was empty before. `gltf.within_white` fits colours brighter than white into what a file can hold.

### Fixed
- `bones model export`: a bright picture under dark vertex colours lost its light parts to white. The vertex colours take now what the picture has no room for.
