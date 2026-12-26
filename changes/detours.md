### Added
- `bones check NAME` reads the recipes of a game too, in its source and its assets: land, models, people, moves, sounds, effects, materials and scenes. A wrong word is told with file, line and the words that exist. Before, `noise kind=hills` gave flat land and no error.
- `app.mistake(text)`: a line of the log that begins with `mistake:`, for what the author has to mend. `bones screenshot`, `look`, `preflight` and `playtest` repeat such lines with their answers.
- `kit` tells once when a game plays a sound or an effect by a name that it has not given, and when nothing in the words of a sound was understood, which is then a wooden knock.

### Fixed
- `mixer`: "fanfare", "victory", "click", "tick", "beep", "hover", "confirm", "error", "rumble" and "squish" gave a wooden knock. Five starters asked for a fanfare. "thud", "thump" and "bump" are understood as the knock that they are.
