### Changed
- `nav` reads a `geo.Heights` as the flat triangles that `phys` stands on, and gives banks as much room as walls. Ways that led up banks where a body stopped are gone: on 400 rough lands one way in ten was such, now none of 4,565. Meshes baked from height maps differ a little from before; steep land has less ground to walk on.

### Added
- `nav.Walker.of(body.d.stride(), speed)`: the walker for one very body of `phys`, with its radius, height, step, slope and how high and far it leaps, so that the two cannot differ. `Walker.hop` and `run` set the leap by hand.
- `nav.World.finer(center, half, times)`: smaller voxels in one place of a large land, for a door, a stair or a narrow bridge.
- `nav`: `Mesh.open`, `roam` and `update_some`: a mesh that is a window on a larger land and goes along; `World.add_ground`, `swap_ground` and `swap_shape`.
- `geo.Heights.facet(x, z)`: height and normal of the flat triangle under a point.
- `phys.World.reheight` gives a height field other heights without a new shape; `phys.World.raise` is ground that comes up under crates and characters and carries them.

### Fixed
- `nav`: no side of a piece of walkable ground cuts more than 0.8 of a voxel into a wall.
- `phys`: a character that walked down a slope along the foot of a bank too steep for it stood still for good. It now follows the foot of the bank.
