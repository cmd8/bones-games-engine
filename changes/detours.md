### Added
- `bones check NAME` reads the recipes of a game too, in its source and its assets: land, models, people, moves, sounds, effects, materials and scenes. A wrong word is told with file, line and the words that exist. Before, `noise kind=hills` gave flat land and no error.
- `app.mistake(text)`: a line of the log that begins with `mistake:`, for what the author has to mend. `bones screenshot`, `look`, `preflight` and `playtest` repeat such lines with their answers.
- `kit` tells once when a game plays a sound or an effect by a name that it has not given, and when nothing in the words of a sound was understood, which is then a wooden knock.
- `Kit.seed`: the seed for a game's chance, another one at every start and 1 for tools, so that two playtests are the same game. `SEED=4` before the command, or `?SEED=4` in a browser, asks for one.
- [How to drive the pieces](skills/bones/references/drive.md): one whole small game with a land, a hero on it, a page of its own, sky, chance, quality, a stored function and the console, in the order of its calls. The suite `docs` compiles it.
- [Light, water, mist, glow, and shaders of your own](skills/bones/references/pictures.md): the line for each, and two shaders that compile. `web.md` says what a page weighs, beside three.js, and what a browser without WebGPU does and does not draw.

### Changed
- What an agent reads first comes back in one answer: `packages.md` has two pages of examples beside it, the README of `kit` a second one, [MORE.md](engine/kit/MORE.md). No page of the skill is over 20,000 characters; the suite `docs` sees to it.
- `web.md`, `AGENTS.md` and the skill name `bones playtest NAME --web`, which plays the browser build, and `app.log`, a line of the page's console.

### Fixed
- `mixer`: "fanfare", "victory", "click", "tick", "beep", "hover", "confirm", "error", "rumble" and "squish" gave a wooden knock. Five starters asked for a fanfare. "thud", "thump" and "bump" are understood as the knock that they are.
- Without WebGPU every game with a wide land (`kit.Country`, `terrain.View`) ended with "This game needs WebGPU", since its ground is painted by nine shaders. They are shaders that WebGL2 has a way for again.
- `launch(true)` of `tools/browser.mjs`, a browser with WebGL2 instead of WebGPU, asks for NVIDIA's own driver on Linux: Mesa's, which draws with the processor, was found first.
