### Fixed
- `Actions.pressed` and `Actions.released` tell of a key, mouse button, pad button or touch that was let go and pressed again between two ticks, and of a tap that follows another at once: a quick second jump was lost. Recordings keep it; an ordinary recording is no longer than before, and older ones still play. (#6)
