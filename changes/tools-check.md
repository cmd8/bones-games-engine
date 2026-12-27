### Added
- `bones check GAME` finds names that point to nothing, without running the game: sounds, effects, marks, gestures, looks, fonts, people, plants, cars, places of a scene, files (loops, pictures, portraits, models) and materials in words, in code and in scenes, also through your own functions and lists. It gives file and line and the nearest names that exist, or the command that makes or fetches it. A name put together while the game runs is not guessed at.

### Changed
- `bones screenshot`, `sheet`, `playtest` (also `--web` and `--keys`) and `bones look at` end their answer with every `PROBLEM mistake:` line of the run, each once with how often it came; `look at` told only the first, `playtest` only those of the run it drew. A playtest with such a line fails.
