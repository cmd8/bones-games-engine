### Faster
- `gfx`: a game with many different meshes is at full speed almost at once. Whether a mesh is closed, so that the far sides of its triangles need not be drawn, was looked at while the game drew. 4,000 things that each have a mesh of their own took 786 pictures for that, 2.75 seconds at 3.4 ms each; now it is known within half a second (0.75 ms a picture over the first three seconds instead of 3.0; Chromium, 1920x1080, SpaceTower). What a build works out beforehand is not looked at again at all: none of the 25 meshes of `start_world` and the 39 of `start_side` that had to be. No picture changes, and games need no change.
- The look at a mesh of 384 triangles takes 0.09 ms instead of 0.58, and it knows more meshes than before: 1,675 of the 2,087 that come with Bones instead of 1,656. A material that shows front sides only is not looked at any more.

### Added
- `geo.Mesh.settle` and `geo.Model.settle` find out for good whether anybody can see the far side of a triangle of a mesh, and note it in `Mesh.verdict`. `gfx.Batch.know` takes such verdicts from a file, and `gfx.Batch.far_sides_left_out` tells what the batch knows by now.
- `tools/far_sides --rough` judges the coarser meshes that `gfx` makes where the processor draws.

### Changed
- `SCENE.scene.baked` has the verdicts of all models and houses of the scene, and is now made for scenes with houses or .glb models too, not only for those with recipes. Build the game again to have them; files made before serve as they did.
- A .glb that Bones writes has the verdict of each settled mesh in the `extras` of its primitive, and a pack has them behind each model. Files and packs made before are read as they were, and older versions of Bones read the new ones.
- `kept.Data` of a `geo.Mesh` is eight bytes longer. What a game wrote with `kept.write` to files of its own and that holds a `geo.Mesh` has to be written again; what browsers keep belongs to one build and needs nothing.

### Fixed
- `gfx`: where the processor draws, a coarser mesh lost its far sides together with the whole one, though nobody had asked whether it is closed as well.
