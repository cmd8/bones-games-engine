### Changed
- A page built with `tools/build-web.sh GAME` leaves out the tool link. If your program drives that page with `BONES_LINK`, use `BONES_AGENT=1 tools/build-web.sh GAME` instead. `tools/bones` builds its own copy with the link. Native games, `agent.Inside` and the browser profiler work as before.
