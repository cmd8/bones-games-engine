### Fixed
- `Actions.pressed` and `Actions.released` tell of a key, mouse button, pad button or touch that was let go and pressed again between two ticks, and of a tap that follows another at once: a quick second jump was lost. Recordings keep it; an ordinary recording is no longer than before, and older ones still play. (#6)
- A tap shorter than a tick goes the way of its key: with `-A +D` a very short A moved to the right for one tick. The same for a pad's button, a touch and the wheel.
