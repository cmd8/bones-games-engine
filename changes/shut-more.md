### Changed
- `gltf`: a solid material of a glTF file that does not say `doubleSided` is now drawn from the front only, as the format asks and other viewers do. A model with holes, through which one sees the inside of its far wall, loses that wall: set `doubleSided` for that material in the file ("Backface Culling" off in Blender), or write `for i in 0..m.materials.len() { m.materials[i].sides = .Any }` after loading. Packs made before keep both sides until they are made again.

### Added
- `geo.Material.sides`: `.Front` draws only the front of a solid part's triangles, also of skinned and bent ones. `mat.Painter.set_sides(material, .Front)` is the same for things of a painter. Both are `.Any` unless somebody says otherwise.

### Faster
- Imported figures and other fine models: the opaque pass takes a quarter to a third less where far sides are left out (400 skinned figures 1.82 to 1.23 ms, 300 dancers of 28,000 triangles 3.45 to 2.40 ms, 1,000 heads of a painter 0.56 to 0.37 ms; GB10, 1920x1080).
