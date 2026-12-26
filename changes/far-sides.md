### Added
- `tools/far_sides`, and the suite `far-sides`: shoots rays at every mesh that comes with Bones, and at the coarser ones made of it, and names each that `gfx` draws without the far sides of its triangles although one can be seen. It takes a recipe or a `.glb` of your own, too.

### Fixed
- `gfx`: a small mesh that is folded through itself, such as the coarsest level of a cloth, is not taken for a closed one any more.
