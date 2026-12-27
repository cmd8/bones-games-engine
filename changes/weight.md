### Changed
- A page built with `tools/build-web.sh GAME` leaves out the tool link. If your program drives that page with `BONES_LINK`, use `BONES_AGENT=1 tools/build-web.sh GAME` instead. `tools/bones` builds its own copy with the link. Native games, `agent.Inside` and the browser profiler work as before.

### Faster
- WebGPU waits to allocate the copy of the opaque scene until a command needs it. A scene with no refraction can save 22 MB at 1920 × 1080 even if the game prepared a pass for glass.
- `gfx` waits for more than four ordinary lights, a shaped light or decals before allocating the light grid, and waits for occlusion or a reader of previous depth before allocating the occlusion targets. A bare frame and particle system no longer reserve sky cubes, noise textures or particle buffers before `equip`.
- A flat kit game that never opens a 3D scene leaves its shaders out of the browser build. Together with the tool link this took `start_tiles` from 2,016,645 to 1,537,338 bytes of Wasm, or from 783,654 to 630,779 with gzip. `start_rogue` went from 2,422,313 to 2,112,383 bytes and `start_platform` from 2,494,007 to 2,014,530.
- A canvas without frosted glass uses a blank binding until the first frosted panel. This saves 2.76 MB of blur textures at 1920 × 1080.
