### Changed
- A page built with `tools/build-web.sh GAME` leaves out the tool link. If your program drives that page with `BONES_LINK`, use `BONES_AGENT=1 tools/build-web.sh GAME` instead. `tools/bones` builds its own copy with the link. Native games, `agent.Inside` and the browser profiler work as before.

### Faster
- WebGPU waits to allocate the copy of the opaque scene until a command needs it. A scene with no refraction can save 22 MB at 1920 × 1080 even if the game prepared a pass for glass.
