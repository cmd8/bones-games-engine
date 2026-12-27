### Added
- `bones check GAME` finds names that point to nothing, without running the game: sounds, effects, marks, gestures, looks, fonts, people, plants, cars, places of a scene, files (loops, pictures, portraits, models) and materials in words, in code and in scenes, also through your own functions and lists. It gives file and line and the nearest names that exist, or the command that makes or fetches it. A name put together while the game runs is not guessed at.
- `bones check`: for five habits from other languages (use after a move, a number without a type, `Vec.remove` left unhandled, `??` on a `Result`, `total_cmp` on an `f32`) it writes your own line put right, `write it like this: …`, or two short patterns where it is not certain. The first rows of the Blood page in the skill are the same five.

### Changed
- `bones screenshot`, `sheet`, `playtest` (also `--web` and `--keys`) and `bones look at` end their answer with every `PROBLEM mistake:` line of the run, each once with how often it came; `look at` told only the first, `playtest` only those of the run it drew. A playtest with such a line fails.
