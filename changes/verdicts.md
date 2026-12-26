### Added
- `geo.Mesh.settle` and `geo.Model.settle` find out for good whether anybody can see the far side of a triangle of a mesh, and note it in `Mesh.verdict`. `gfx.Batch.know` takes such verdicts from a file, and `gfx.Batch.far_sides_left_out` tells what the batch knows by now.
- `tools/far_sides --rough` judges the coarser meshes that `gfx` makes where the processor draws.

### Changed
- `SCENE.scene.baked` has the verdicts of all models and houses of the scene, and is now made for scenes with houses or .glb models too, not only for those with recipes. Build the game again to have them; files made before serve as they did.
- A .glb that Bones writes has the verdict of each settled mesh in the `extras` of its primitive, and a pack has them behind each model. Files and packs made before are read as they were, and older versions of Bones read the new ones.
- `kept.Data` of a `geo.Mesh` is eight bytes longer. What a game wrote with `kept.write` to files of its own and that holds a `geo.Mesh` has to be written again; what browsers keep belongs to one build and needs nothing.

### Fixed
- `gfx`: where the processor draws, a coarser mesh lost its far sides together with the whole one, though nobody had asked whether it is closed as well.
