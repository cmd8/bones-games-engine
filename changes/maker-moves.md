### Added
- `bones model check` runs every clip of a model through its whole length and says which part goes into which, how deep and when; hinges, axles and sockets that are sunk into each other at rest are let be. A recipe of yours that was sound may now have a `!` line: it always had the fault.
- `bones model look --clip "open 0.8"` and `view --clip …` show the model at that moment of a clip; `look --clip open` shows twelve moments of it.

### Fixed
- Library: `astronaut` no longer waves its arm through its own chest, and the sails of `windmill` turn clear of the door.
