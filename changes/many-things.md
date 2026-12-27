### Changed
- `kit`: a native game on a machine without a graphics card (Mesa's lavapipe, SwiftShader) draws plainer by itself, as a browser does there: simpler light, clouds and shadows, thinner grass. One line on the console says so. Pictures that tools take on such a machine change too; `BONES_GPU=card tools/shot.sh GAME build/a.png` gives the full ones, or that word in front of the built game. With a graphics card nothing changes.

### Added
- `mat`: `Painter.place` puts down for good what never moves, as `gfx.Batch.place` does, and `unplace` takes it away; `Painter.push_all` pushes thousands of things that all move from several threads; `Painter.free` gives back all its memory of the card. `sent_bytes` and `sent_material_bytes` say what the last `upload` sent.
- `geo.Mesh.settle`, `geo.Model.settle` and `gfx.Batch.know` settle ahead whether anybody can see the far side of a triangle of a mesh, for games with many meshes of their own; `gfx.Batch.far_sides_left_out` tells what the batch knows. `tools/far_sides FILE` tries a recipe or a `.glb` of yours and names a mesh that would lose a side one can see.
- `gfx.Batch.own_lists`: how many placed lots have a list of their own on the card.
- `fewer.Chain.of_all` makes the levels of one mesh for several surfaces.

### Faster
- **Thousands of different things, each with a mesh of its own, are at full speed almost at once.** Bones looked at each mesh while the game drew, for 2.75 s with 4,000; now it is through within half a second (0.75 ms a picture over the first three seconds instead of 3.0; Chromium, Linux, RTX 5090). Placed by the hundred, single things share their buffers: 90,000 of them asked the browser for 91,494 buffers and now for 1,029, and start after 8.4 s where they took 10.6; on Direct3D 12, where every small buffer takes 64 KB of the card, such a scene took 84 s.
- `mat.Painter` sends only what changed since the picture before: of 100,000 things of three kinds of which few move, 0.01 MB in each picture instead of 8. With thousands of materials their numbers lie together: 4,000 things with a material each take 1.1 to 1.2 ms a picture where they took 1.8 to 2.4 (RTX 5090, Chromium 148).
- A plain loop that pushes thousands of copies, `for x in all { b.push_tinted(id, x.placed(time), x.tint) }`, only writes down where they are, and `upload` packs them, in a browser on several threads. `push_all` also shares out what the game works out for each copy, and stays the fastest way.
- `gfx`: models that have the same mesh and differ in their material alone get their coarser meshes together, for the work of one: nine models of one dancer of 28,000 triangles have theirs after 230 pictures instead of 1,740.
- `gfx`: a lit shader in a browser has lamps, fog, the shadow of clouds and occlusion only where the scene has had them: 2 to 9 % off the scene pass of scenes without them on an RTX 5090, up to 18 % on an M4 with panes of glass. In Chrome and Edge, with WebGPU and a graphics card only; a scene that has all four, as every starter has, gains nothing.
- `gfx`: blended things such as glass read the sun's shadow in one cascade with four looks at fixed places, where up to 32 were taken before, and flat panes are drawn with one call instead of two. The near, soft shadows of `Post.soft_sun` stay as they were.
- `gfx`: a shadow map that would show what it shows already is not drawn again. A page of cascaded shadows takes 0.58 ms of the graphics card instead of 0.91 at 1080p on an NVIDIA GB10; while the camera walks a few pixels at the edge of a far shadow may differ.
- `gfx`: a plain look with one effect of `mat` takes two passes instead of four.
- `mat`: a solid surface of your own that says nothing of `alpha` can no longer drop a pixel, so that Apple's cards leave out what something nearer covers.
- `vfx`: sparks and other round glowing sprites with `soft 0` are drawn by a leaner shader, and effects keep the depth of the last picture only if one of them has `collide scene`.

### Fixed
- `rhi`: in a browser, a game that the graphics card cannot draw at the full pace of the screen comes at even steps, and answers sooner. Before, a picture that took one and a half beats of the screen came after one beat and after two by turns. In Chrome on a Mac such a game no longer stops for a picture about once a second.
- `rhi`: in a browser that waits for no screen, as in a benchmark, a game whose pictures took 5 to 7 ms could wait for every second beat of a screen that is not there, and drew half as many for seconds. On a screen nothing changes.
- A machine without a graphics card that needs a second for a picture draws fewer pixels after five pictures instead of eleven.
- `gfx`: a small mesh that is folded through itself, such as the coarsest level of a cloth, is not taken for a closed one any more, and where the processor draws a coarser mesh is asked for itself: both lost sides that one could see.
- `gfx`: the far pictures of a model that is hidden keep its shadow, as the model itself does, and those of a model with `casts: false` cast none. `Batch.add_levels` with far pictures as large as the model's own maps no longer fails with "conflicting usages".
- `phys`, `nav`, `ws`: what two threads write side by side now lies at least 128 bytes apart, as 0.7 did for `gfx` and `sprite`. No time was measured for it.
