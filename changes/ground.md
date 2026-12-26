### Changed
- `nav` reads a `geo.Heights` as the flat triangles that `phys` stands on, and gives banks as much room as walls. Ways that led up banks where a body stopped are gone: on 400 rough lands one way in ten was such, now none of 4,565. Meshes baked from height maps differ a little from before; steep land has less ground to walk on.

### Added
- `nav.Walker.of(body.d.stride(), speed)`: the walker for one very body of `phys`, with its radius, height, step, slope and how high and far it leaps, so that the two cannot differ. `geo.Stride` carries it, `phys.CharacterDesc.stride` makes it.
- `nav.World.finer(center, half, times)`: smaller voxels in one place of a large land, for a door, a stair or a narrow bridge.
- `geo.Heights.facet(x, z)`: height and normal of the flat triangle under a point.
- `nav.Walker.hop` and `run`: how far above `jump_up` a leap may rise, and how fast it is. They begin with what was fixed before.

### Fixed
- `nav`: walkable ground no longer runs through walls and banks. Where the outline of a piece of ground began in the middle of a curved wall, one side of it was drawn straight across whatever lay between; and no side now cuts more than 0.8 of a voxel into a wall.
- `phys`: a character that walked down a slope along the foot of a bank too steep for it stood still for good. It now follows the foot of the bank.
