### Added
- `bones playtest` watches the camera and names one that jumps, stands behind a wall or loses its player, each with a picture and a replay; a jump shows the frame before it and its own side by side. Games on `kit` need nothing for it. Others are watched through `agent.view` and `agent.player`, and may tell more with `agent.films`.
- `bones play` and the link: `camera` in the state, where the camera is and how far from the player.

### Fixed
- `seq.Rig`, and with it every game on `kit`: the camera no longer shoots in to the player's back when they run into a wall and along it. The point it looks at slipped into the wall, from where every ray ends at once. In twelve random walks of a minute through `start_third` the camera jumped 53 times, at worst from 3.5 to 1.9 m in one frame; now 3 times, by half a metre at most.
- `seq.Rig`: the camera sets out before a corner, a roof or an edge is in its way instead of when it is, and a post that passes between for a moment no longer jerks it in. It still never stands inside a wall. Games need no change; a camera beside walls moves otherwise than before, and the rules of a game do not depend on it unless they read `k.view`.
