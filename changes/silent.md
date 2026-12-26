### Added
- `bones screenshot` and `bones sheet` try a game's own shaders by the rules of a browser after a native run. A shader that runs on your card and would fail for players is named with its file, its line and what to write instead.
- A recipe in a scene may be in an art style (`style art=comic-ink`) and may use models of the library by name (`use barrel`). Browser builds and packed games bring those files along.
- `rhi.refused(why)`: for a package that draws something else in the place of a shader that will not do.

### Changed
- A refused shader is one message at the line of your own file, the cause first. Errors that only follow from it are counted.
- `bones playtest` reports missing and white models as well as mistakes.
- What the engine says about a scene, a recipe, a material, a person, a decal, a camera or letters that it could not take begins with `mistake:`, too. `App.mistake` is for functions without `needs`.
- A decal asked for by a name that nobody taught the kit is told once, like a sound and an effect.
- A scene says why a recipe cannot be built, not only that it cannot.

### Fixed
- `Level.open_with`: files that only its edits name are loaded, and so are those of an edit made while the game runs.
- `bones screenshot --web` waits until the shaders on their way are made, and no longer drops messages that hold the number 404.
- `bones screenshot` no longer calls a picture in two colours flat.
- A shader file that is not there is called that, not a shader without a function.
- A game without letters of its own no longer asks for a font without a name.
- `bones screenshot` of a program that ends without a picture says so, not that a file is missing.
