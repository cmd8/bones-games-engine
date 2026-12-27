### Changed
- **Title, pause and closing screen look otherwise in every game of `kit` and `ui` that uses them.** `KitDesc.theme: "old"`, or `"old Parchment"` and so on, brings the look of 0.7 back; without the kit `ui.Theme.named("old")` does. The title stands in the letters of the theme on the scene, with a soft dark behind the words only, and the view turns slowly about the hero; an entity `title` with a `camera` in the scene, or `k.front`, chooses another view. At the end the scene stays sharp, darker after a defeat, with what was reached in a panel at the side or at the foot; the best time of a won round is kept in the store under `best_time`. Before, the closing screen blurred and darkened the picture and stood over its middle. Hearts have a rim, the caption of `Hud` stands on a plate, and buttons make a small sound.
- **A game that names no theme gets one that suits its words, camera, art style and light**, the same at every start; a line of the console says which. Until now it was always Midnight: `KitDesc.theme: "Midnight"` keeps it. `KitDesc.letters` left empty, and `u.wear("")`, now mean the letters of the theme.
- `ui`: a game with an interface grows by some 10 KB of WebAssembly before packing.

### Added
- `ui`: nine more themes, 14 in all: Lagoon (glass and gel), Timber (carved wood), Brass, Neon, Chalk, Blocks (toy bricks), Comic, Arcade (pixels) and Plain. Each has its own letters, frame, buttons, counters, way of moving and sound, drawn without pictures; a page fetches only the letters of the one it wears, 32 to 53 KB. `KitDesc.theme` takes a name or the lines of a theme of your own.
- `ui`: faces for screens, drawn for Bones: `pixel5` and `pixel8`, which stay on whole pixels, `terminal` and `typewriter` of one width, `seven` and `fourteen` of bars. `u.canvas.face("comic")` gives any face for any text, several at once.
- `ui`: text set free. `Canvas.free` turns, bends and rims a text, `Canvas.along` lays it along a way, `Canvas.letters` moves each letter by a rule of yours, `Ui.free` puts such a title into a panel. Five dances are ready: `ui.Dance.Hop`, `Wave`, `Swing`, `Shake`, `Arrive`.
- `letters`: two pixel faces as points, `letters.dots(letters.PIXEL5)` and `PIXEL8`, for sprite sheets, maps of cells and boards of lamps.
- `ui`: `Theme.named`, `Look.Dusk`, `Ui.big_title`, `Ui.closing_screen`, `Ui.felt` (the sound of a menu), `Ui.counter`, `Ui.icon_rimmed` (an icon that reads over any scene), `Paint.gloss`.

### Fixed
- `ui`: outlined and glowing text no longer has a faint dark box round every letter, and `TextStyle.outline` goes up to half the size, as thick at every size; beyond a tenth of it large letters used to get a box instead of a rim.
