### Added
- `mat`: `Painter.place` puts down for good what never moves, as `gfx.Batch.place` does, and `unplace` takes it away. `Painter.sent_bytes` says how much the last `upload` sent.
### Faster
- `mat`: `Painter` sends only what changed since the picture before, and no longer sorts thing by thing. The usual loop, `clear` and then a `push` for everything, stays as it is, and the picture is the same.
