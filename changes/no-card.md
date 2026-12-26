### Added
- `kit`: `k.ended(title, sentence, won, rows)` closes a round with a sentence that says what happened, without stars; `ui.ending_screen` is the same without the kit.
- `ui`: the main button of the title, the pause and the last screen shows the key that takes it, Enter or the gamepad's sign. `Button.main` does it for a button of yours.
- `kit`: a table in the guide says what a game has without a line of its own, and how to have it otherwise.

### Changed
- `water` in a scene that is wide on both sides is a sea: swell, breaking crests and surf along the shore from about 100 m, on to the horizon from 300 m. Smaller water looks as before.
- Ground with `cover` and no `material` looks grown over between the blades and beyond them. A path stays bare earth, without that grain. A `material` of yours counts as before.
- What a game in a worker writes appears once on the console of its page, also for tools that listen over the browser's debugging protocol.

### Fixed
- `bones screenshot` and its relatives show the lines that name the cause of a shader error, not only "Validation Error".
- `bones playtest` says when a goal cannot be reached because it lies under the ground, and which command lifts it.
