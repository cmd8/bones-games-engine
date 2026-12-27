### Changed
- The picture that a page shows while it loads has the hour and weather of the game: a build takes them from `sky look=…` of a scene or `sky.Look.named("…")` in the code (night, dawn, day, grey, snow, sand). Every game showed the same sunset before; one that names no look still does.
- **A page built with `tools/build-web.sh GAME` leaves out the tool link.** If a program of yours drives that page with `BONES_LINK`, build it with `BONES_AGENT=1 tools/build-web.sh GAME`. `tools/bones` builds its own copy with the link; native games, `agent.Inside` and the profiler of the browser work as before.
- Grafts: `graft.toml` may hold only the eight keys that its page shows, each with a text in quotes on one line, a list of such texts, or a whole number. Anything else of TOML is refused with its line and the reason, where some of it was read before.
- `SCENE.scene.baked` is now made for scenes with houses or .glb models too, not only for those with recipes. Build the game again to have it; files made before serve as they did. What a game wrote with `kept.write` to files of its own and that holds a `geo.Mesh` has to be written again.

### Faster
- A flat game that never opens a 3D scene is smaller: it leaves the shaders of `kit` for one out, `start_tiles` 0.68 instead of 0.76 MB with gzip. A plain build leaves the tool link at home, and every page is 13 KB smaller, for the comments of its scripts stay at home too (`BONES_COMMENTS=1` keeps them). **Most 3D games are larger all the same**: see Known limits.
- **The first picture in a browser waits for less.** Shaders leave out what the first picture does not need: the sun, lamps with shadows, a sky that is the same in every direction, coats, cloth and glass of your own materials that name none. It comes as soon as something needs it, and a running game does not wait for it. A game no longer waits for a `game.pack` that is not there, and `mat.Painter` has its first shaders compiled while the first models are on their way.
- **The second visit starts sooner.** Patterns of textures are kept once and no longer with every model, so nearly all models are worth keeping. And a page whose first picture needs no shadows of lamps no longer begins with a shader that the first visit never made: on a Mac with an M4 a page with a sun and eighty boxes was there after 0.53 s, and is now after 0.08 s.
- In Chrome and Edge on a PC with eight threads or more, what the first picture does without for a moment, such as glass, is made beside what it needs and no longer after it. A room full of panes was whole after 0.97 s and not 1.36, `dogfight` after 3.7 s and not 5.9; the first picture of `dogfight` came 0.15 s later for it (RTX 5080, Windows).
- The pictures of a `.glb` or `.gltf` are decoded apart from the model, on several threads where there are some. The helmet of the glTF example of three.js, five pictures of 2048 px, is whole in a browser after 433 ms where it took 504. Without threads a model that a running game asks for is decoded one picture in a tick, so the game no longer stops for all of them at once.
- `gfx` and `ui` ask for memory of the card when something needs it: a scene without refraction saves up to 22 MB at 1920 x 1080, one without frosted glass 2.8 MB.
- Without a graphics card a native game shows its first picture much sooner: `start_third` after 9 s instead of 21, `start_top` after 8 instead of 13 (SwiftShader, 10 cores, 589 x 331).
- Games that need much memory start sooner in browsers on Windows, and where a page has no threads: the page sets memory aside by the lot, where the game asked for 64 KB at a time. In Edge 159 on Windows the way to 224 MB took 0.7 to 0.8 s and takes 4 ms, to 900 MB 11 to 14 s and takes 0.05 s.

### Added
- `gltf.coded`, `Coded.decode`, `gltf.read_with` and `gltf.read_any_with` decode the pictures of a model where and when you like.
- `rhi.ready(p)`: whether a pipeline can be drawn with without waiting; in a browser asking for it has it made before those that nobody waits for. `rhi.part_likely`, `part_spared` and `part_there` do the like for a part of a shader. `app.Quality.ready` and `gfx.Frame.tiers_ready` are for games with a frame of their own that change quality by themselves.
- `model.Made.dyed`, `model.undyed` and `Weaves.dye_again` keep a finished model without the pixels of its patterns and bring them back to the same bits.
- `app.App.shown` tells a game of your own whether its first picture stands.

### Fixed
- **In a browser a key, button or touch that came while the page still loaded was lost.** The game now hears everything once and in order; what was let go of meanwhile does not stick.
- `kit`: on a slow machine a browser game no longer plays unseen. Until its first picture stands it plays half a second and waits. Not in a game that talks to others, and never for more than 30 s after the last shader was made.
- In Chrome on a Mac a first visit stood still for moments soon after the title, while shaders for later were compiled. They are made one by one now, with rests. The quality changes in a browser only when the shaders for it are there, and in Chrome and Edge a running game no longer stands still when its first lamp with a shadow lights up.
- Browsers: a loop that waits for its file with `app.load_now` no longer hangs the page. Where a loop can never end, the page says so and stops.
- Browsers that have WebGPU but find no graphics card for it: after some seconds the picture froze. The game goes on by WebGL2 now.
- Browsers on Linux with an NVIDIA card: when the graphics process dies before the first picture stood, as driver 620.85 sometimes does, the page loads itself anew, once, in place of "The GPU was reset"; and what keeps the driver from it works at every visit, not only at the first.

### Known limits
- Most games in 3D are larger than with 0.7: 4 to 7 % more over the line. [Every starter](docs/PERFORMANCE.md#bytes-of-080).
- The first visit in Safari stays slow. In its engine on a Mac mini M4 `start_third` shows its first picture after 12 to 17 s, nearly all of it for making shaders ready, with 0.7.0 as with 0.8. Later visits take 1.0 s.
