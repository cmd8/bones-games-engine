### Faster
- `gfx`: models that have the same mesh and differ in their material alone get their coarser meshes together, for the work of one. Nine models of one dancer of 28,000 triangles needed about 1,740 pictures with half a millisecond of work in each until all had theirs, and now 230. In a browser the thread that draws thirty such dancers takes 0.18 ms a picture between 1.2 and 4 seconds after the start instead of 0.45 (the mean; Chromium, 1920x1080, SpaceTower, while others used the machine). What is drawn then is the same. A model of which only few copies stand gets them too when another with its mesh does. `gfx.Batch.thins = false` still means none for anybody. Games need no change.

### Added
- `fewer.Chain.of_all` makes the levels of one mesh for several surfaces, and says in `Level.errors` how wrong each looks on every one of them.
