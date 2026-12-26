# Browser builds and releases

```sh
tools/build-web.sh my_game                         # build/web/my_game: game.wasm, host.js, index.html and the game's assets
node tools/web-shot.mjs my_game build/web.png 60   # 60 frames in headless Chromium; must print "gpuErrors":0
tools/pack.sh my_game "My Game"                    # build/release/my_game: an app, web/, a zip of it, and size.txt
```

**What a browser is sent**, brotli (gzip), measured on 26 December 2026: everything a page fetches until it plays.

| Page | Sent |
| --- | --- |
| an empty game, `tools/bones new NAME --kind third --empty`: figure, physics, sound, menus, sky, grass | 1.72 MB (2.30) |
| `start_third`, a small finished game with its village, people, sounds and models | 2.37 MB (3.20) |
| the same two without WebGPU | 0.17 MB more |
| for comparison: three.js 0.188 alone, minified with one lit cube; with bloom, sky, water and the glTF loader | 0.11 MB (0.14); 0.15 MB (0.18) |

So Bones begins about 1.6 MB heavier. Its models, land, materials and sounds are texts of a few KB, made in the browser; in three.js they are files, and physics, menus and sound come on top. Five whole games built on both sides sent 1.2 to 2.8 MB with Bones and 0.9 to 9.6 with three.js ([the table](../../../docs/PERFORMANCE.md#beside-threejs), 0.5.0).

The build leaves out what no file of the game names: castles, cars, FBX and so on (`node tools/wasm/held.mjs --why my_game`). A level that names one later needs a new build; until then the log says what is missing.

To play it yourself: `python3 -m http.server -d build/web/my_game 8000`, then open http://localhost:8000. Opening `index.html` as a file does not work: browsers refuse to load wasm that way.

A game begins on Low in a browser and climbs within seconds where the machine has time to spare (`app.Quality`). Look at every quality, for many players stay on Low: `BONES_QUALITY=0 tools/shot.sh my_game build/low.png 90`, to 3 for Ultra; the same word works in the address. `node tools/quality-trial.mjs my_game` prints how it climbs and falls in Chromium while the graphics card and the processor are kept busy.

## What differs from native

| | Browser |
| --- | --- |
| Threads | up to four where the page may share memory, else one, with the same results. Plan for one: move long generation to `init`, make it smaller, or bake it |
| Files | fetched beside `index.html`; put them in `games/NAME/assets`. Saves go to the browser's local storage |
| Settings | URL parameters instead of environment variables: `?SEED=4` for `app.env("SEED")` |
| Sound | starts after the first key, click or touch, as browsers require |
| Network | WebSocket through a relay, or WebRTC straight to the other player, instead of UDP |
| Clock | `std.perf.now_ns()` is always 0; `plat.Plat.now_ms()` works in both, in steps of 0.1 ms. For measuring only, never in rules |
| GPU | 8 storage buffers per stage, 4 bind groups, no 64-bit, no subgroups, no hardware ray tracing |

Rules give the same bits in both, so a replay recorded natively checks in the browser: `tools/play.sh NAME check FILE web`.

## Browsers without WebGPU

Two different things, which are easily taken for one:

- **A player's browser without WebGPU** still draws on the graphics card, through WebGL2, by itself. The 3D starters give 44 to 96 pictures a second there at High on an M4, where WebGPU gives 94 to 284 (the table below); `app.Quality` sees to 60. Moonlight, sea, mist, glow, shadows, clouds and [shaders of your own](pictures.md) are all there. Missing are the things in the list below. This way is younger than the other and called experimental; the suite `webgl` starts every starter and show game on it.
- **A test browser without a graphics card**, as a plainly started headless Chromium is: there the processor draws, 2 to 14 pictures a second in 3D, and Bones makes the picture smaller and plainer until it moves well. That is no measure of what players see, and nothing for you to tune.

For a picture take `tools/bones screenshot NAME --web` or `node tools/web-shot.mjs NAME out.png`; in a test of your own, `launch` from `tools/browser.mjs`. `await launch()` has WebGPU, `await launch(true)` has WebGL2 on the graphics card, `await launch('software')` has no graphics card.

Look at yours with `?gpu=webgl2` in the address, and with `?gpu=software` as on a machine without a graphics card.

- **Left out by itself**, with one line in the log that begins "without WebGPU": grass and flowers of `foliage` (what `cover` grows in a scene stays), particles of `vfx` (their lights stay), spray, `fluid`, bounced light (`gi`).
- **A game with compute shaders of its own** asks `rhi.caps().compute` first and does without them; if it draws what they would have made, it ends with "This game needs WebGPU".
- **Without a graphics card** light, shadows, clouds, water, grass and distant models get plainer by themselves, and the picture is drawn as small as it must be for 30 a second. More: [engine/rhi](../../../engine/rhi/README.md#browsers-without-webgpu).

What a kind of game costs, in pictures a second (seconds to the first picture), at 1280x720 on an M4 with ten cores, Chromium 160 without a window:

| What it draws | Game | WebGPU | WebGL2 on the card | Processor alone |
| --- | --- | --- | --- | --- |
| 2D tiles and sprites | `start_tiles` | 1133 (0.4) | 704 (0.4) | 29 (2.0) |
| a small lit scene | `starter` | 143 (0.9) | 82 (1.8) | 13 (14) |
| voxels | `start_blocks` | 284 (1.5) | 77 (2.1) | 8.6 (12) |
| rooms and lamps | `start_first` | 214 (0.7) | 80 (1.5) | 7.2 (14) |
| from above, many figures | `start_top` | 279 (0.9) | 96 (1.1) | 9.6 (9.2) |
| a village with people | `start_third` | 144 (1.1) | 50 (1.4) | 2.7 (10) |
| a wide land | `start_world` | 122 (1.0) | 72 (1.3) | 5.0 (10) |
| the sea | `start_boat` | 94 (3.2) | 47 (2.8) | 5.8 (21) |
| a forest | `start_race` | 167 (1.7) | 77 (2.0) | 5.6 (20) |
| two cameras | `start_split` | 138 (1.2) | 44 (1.7) | 1.9 (16) |

- The first two ways at High and free of the screen's 60 beats; the last with automatic quality, which draws a quarter of the width there. The middle of two or three runs, of five for `start_third` by the processor; `start_tiles` and `start_blocks` ran once by the processor, which swings by a third from run to run.
- Measured on 26 December 2026, some hours before 0.7.0 was done. What the processor does with `start_boat` and `start_race` is older, from before their levels had `cover`. The grass of `foliage` is in the first column only. A game that takes under 60 through WebGL2 at High is given less by `app.Quality`.
- If your players themselves have no graphics card: few models, few triangles, one camera, or 2D.
- **Play it there without a script of your own**: `tools/bones playtest NAME --web` presses every control in the browser build, plays the best run and compares it with the native game; `tools/bones screenshot NAME --web --play "hold W 2s"` gives the picture and the errors.
- `app.log(line)`, or `g.k.app.log(line)`, is a line of the page's console. One each ten pictures for a state is no load; a long one in every picture is. A tester of your own reads the game's state from there, where a game in a worker writes too. It should not decode pictures on the game's own page while it waits for the next line.
- Yours: `tools/build-web.sh NAME`, then `node tools/web-paths.mjs NAME --table`. The first two columns above: `--paths=webgpu,webgl2 --free --query=BONES_QUALITY=2`.

## The next visit

`kit` and `stage` keep in the browser what took long to make, and find it at the player's next visit: people, land from `kit.land_from`, models from recipes, ground materials. Nothing to do. For work of your own `app.recall` and `app.keep` ([kept](../../../engine/kept/README.md#the-next-visit)). `BONES_KEPT=0` in the address switches it off, for instance to measure a start that makes everything. A new build finds nothing of an old one.

## Hosting

Publish the whole folder, `fonts/` too: letters that the build found no use for lie there and are fetched when they are drawn after all.

Any static host will do. All paths are relative, so a sub-folder works. Requirements: https (or localhost), and compression, which more than halves the wasm. Let it send `.wasm` as `application/wasm`: with another name the game starts too, but Chrome compiles it anew at every visit.
No special headers are needed. For threads the page must be isolated: `isolate.js`, which lies beside the game, sees to that from the second visit on; or send `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`. On itch.io switch on "SharedArrayBuffer support". Without them the game runs on one thread.

## Size

An empty lit game is about 0.6 MB of wasm; every package adds to it. The game in [frame.md](frame.md) with physics, sky, models, effects, sound and a HUD is 3 MB. TODO(number: both sizes with 0.7.0, Linux x86-64) `size.txt` from `tools/pack.sh` lists every part.

## Before you call it done

1. `tools/bones screenshot NAME --web` beside the native picture: same light, same colours, same things in it.
2. `gpuErrors` is 0.
3. Load it once with an empty cache: how long is the first picture away? Browsers compile shaders on first use.
4. This project has tried games most in Chromium, some in Firefox and in Safari on a Mac, none on a real phone. Say so, and ask the user to try them.
