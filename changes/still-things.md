### Added
- `mat`: `Painter.place` puts down for good what never moves, as `gfx.Batch.place` does, and `unplace` takes it away. `Painter.sent_bytes` says how much the last `upload` sent.
- `mat`: `Painter.push_all` pushes thousands of things that all move from several threads, as `gfx.Batch.push_all` does.
### Faster
- `mat`: `Painter` sends only what changed since the picture before, and no longer sorts thing by thing. The usual loop, `clear` and then a `push` for everything, stays as it is, and the picture is the same. Of 100,000 things of three kinds of which few move, 0.01 MB go to the card in each picture instead of 8, and eight to nine times as many fit into a sixtieth of a second: 838,000 instead of 92,000 of three.js's `webgpu_mesh_batch` in Chrome on an RTX 5090. Where everything moves (`webgpu_instance_mesh`) it is 159,000 instead of 142,000.
