### Changed
- `bones check GAME` also reads the game's `.level`, `.pieces` and `.style` files, the models that `use` other recipes or name an art style, and the model files among its assets. A mistake is told with its file and line, that of the used recipe too.
- `bones api kit` maps the package. Ask for one name for its signature, example and nearby calls, use `--more` for details or `--all` for the complete list. `bones api --find` looks up uses such as setting the time of day, and a misspelled name brings three suggestions.
- `bones screenshot` and `bones sheet` try a game's own shaders by the rules of a browser after a native run. A shader that runs on your card and would fail for players is named with its file, its line and what to write instead; what only follows from it is counted.
- What the engine could not take of a scene, a recipe, a material, a person, a decal, a camera or letters begins with `mistake:` in the log, and `bones playtest` reports missing and white models as well. A scene says why a recipe cannot be built, not only that it cannot.

### Added
- `tools/bones look at GAME` plays a game and puts the pictures on one sheet with up to five things to mend. Also `--web` and the MCP tool `review`. See [Look at a game](docs/EYE.md).
- `tools/bones playtest GAME --keys "Enter, hold W 2s, Space, shot finish"` plays the delivered page in a fresh browser with real keys and mouse, a timed console log and pictures. `playtest --folder DIR` tries a folder as it is. Errors and requests outside the folder fail the test. `visit(dir)` in `tools/browser.mjs` is the same for a tester of your own.
- `bones guide third`, `first`, `side`, `top`, `race`, `tiles`, `blocks` and `board` each give a playable game and ten edits. `bones guide build`, `publish`, `html` and `hosting` lead to the browser guide, and `bones NAME guide` is taken as `bones guide NAME`. Long guides give the command for the next page.
- Sounds from words: where two words name two sounds and only one is heard, as in "sword whoosh", or a word means nothing and another decides, as in "bow shot" (a gunshot), `bones check`, `bones sound render` and a game that runs natively say so and name the words. The sounds themselves are what they were.
- `app`: a constant for every letter, digit and function key, for Shift, Ctrl, Alt and Command on both sides, and for Insert, Delete, Home, End and the page keys; scripts of `bones play` know them by the same words. One table has them all: `engine/input/README.md`.
- `rhi.refused(why)`: for a package that draws something else in the place of a shader that will not do.

### Faster
- `tools/build-web.sh GAME --quick` builds a preview in `build/try/GAME`. It keeps the program across scene edits and skips baking and the second wasm unless asked for threads. Also `--quick` with `bones build`, `screenshot` and `playtest --keys`. For delivery run `tools/build-web.sh GAME`.

### Fixed
- `bones test` of a game that has no tests yet says so and shows where a first one goes, instead of "does not compile"; for `--name` with a title that no test has, it lists those there are.
- `bones playtest`, `profile` and `screenshot --web` with a game that has `kit` or `agent` in its `package.blood` but never opens it waited up to ten minutes for an answer. They say at once what is missing; a picture is taken all the same.
- `bones screenshot --web` waits until the shaders on their way are made; `bones screenshot` no longer calls a picture in two colours flat, and says so when a program ends without a picture.
- `Level.open_with`: files that only its edits name are loaded, and so are those of an edit made while the game runs.
- Messages that did not name their cause do now: a box with a side of 0 m; `arm-tree` as a name in a model recipe, where `-` means minus (write `arm_tree`); `bones sound render door.wav`, where the file belongs behind `--save`; a shader file that is not there; a game without letters of its own.
- `app`: an app took every fault of the graphics card out of `rhi.take_error` as soon as its picture was shown, so a test that draws with an app or the kit never saw one. They stay there now.
- `BONES_DRAW=0`: a game that takes models away while it runs stopped with `integer_overflow` after some seconds.
- The measurements of a page (`BONES_PROFILE=1`, Ctrl+Alt+P) named the graphics card although WebGL2 drew. They say "no WebGPU" now.
- `tools/bones` hands `BONES_GPU` on to the game, as the line in the console advises; before, only `tools/shot.sh` did.
- `tools/bones guide` knows more words: `themes`, `menus`, `cloak`, `golem`, `cel`, `plants`, `night`, `endless` and others.
- `page.screenshot` of a page from `visit` or `launch` (`tools/browser.mjs`) shows the game on Linux without a window, too. It was black there, and only `shoot` gave the picture.
- `tools/bones test my_game` said "does not compile" when the compiler lost track of the game's tests while other games were built at the same moment. It asks a second time now.
- Two commands of `tools/bones` that build in one checkout at the same moment cancelled each other ("source was superseded by a newer owner"). The older one waits for the newer now and then has its turn.
- A game that was deleted or written at the moment another one was built stopped that build ("cannot read this file"). It is tried again now.
- A game that stops in a browser says only `unreachable` there. `bones playtest` and `screenshot --web` now add what that means, how to get the file and the line, and what to look at if only the browser stops.
