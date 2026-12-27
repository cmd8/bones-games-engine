### Fixed
- In a browser a key, button or touch that came after the game had said that its title is there, but before the page listened, was lost. The page now listens from the start, and the game hears everything once and in order; what was let go of meanwhile does not stick. The same with the game on the page's own thread, with several threads, and over WebGL2.
- In Chrome on a Mac a first visit stood still for moments soon after the title, while shaders for later were compiled several at a time. They are made one by one now, with rests, and the small ones of the first particles behind the loading picture. The browser's own shader for the fade of the loading picture is made behind it, too.
- `app.Quality` in `kit` and `stage` changes the tier in a browser only when the shaders for it are compiled.
- In a browser `app.App.cost.built` was true four times a second for as long as a level ran, because `scene.Watch` reads its file again. A file with the same content no longer counts.

### Added
- `rhi.ready(p)`: whether a pipeline can be drawn with without waiting. In a browser asking for it has it made before those that nobody waits for.
- `app.Quality.ready` and `gfx.Frame.tiers_ready`: for games with a frame of their own that change quality by themselves.
