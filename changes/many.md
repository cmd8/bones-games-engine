### Added
- `gfx.Batch.push_all`: pushes thousands of copies that move, shared among the threads of the machine, in a browser as well with `provide { par.Web }`. The picture is that of a loop with `push_tinted`.

### Faster
- Many different meshes in one `gfx.Batch`: meshes share large buffers, and things that stand still for a while are drawn together, so thousands of models with a material each need tens of draw calls and not thousands. Games need no change.
- Thousands of copies of one mesh that move: `gfx.Batch` hands each view a list of the copies in it, so there is one call for a mesh in place of one for each group. Games need no change.
