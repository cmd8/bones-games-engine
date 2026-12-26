### Added
- `gfx.Batch.push_all`: pushes thousands of copies that move, shared among the threads of the machine, in a browser as well with `provide { par.Web }`. The picture is that of a loop with `push_tinted`.

### Faster
- Many different meshes in one `gfx.Batch`: meshes share large buffers, and things that stand still for a while are drawn together, so thousands of models with a material each need tens of draw calls and not thousands. Games need no change.
- Thousands of copies of one mesh that move: `gfx.Batch` hands each view a list of the copies in it, so there is one call for a mesh in place of one for each group. Games need no change.
- A plain loop that pushes thousands of copies of one mesh, `for x in all { b.push_tinted(id, x.placed(time), x.tint) }`: the loop only writes down where they are, and `upload` packs them, in a browser on several threads. Games need no change, and the picture is the same. `push_all` also shares out what the game works out for each copy, and stays the fastest way.
