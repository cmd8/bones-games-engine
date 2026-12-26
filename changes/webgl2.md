### Fixed
- `town` in a browser without WebGPU: the game no longer ends with "This game needs WebGPU" when a house goes over from one level of detail to the next.
- `fluid.Coat` in a browser without WebGPU: it is left out, with a line in the log, as the rest of `fluid` is. Before, a game that drew one ended.
- A browser without WebGPU: the game no longer ends once 1023 shaders have been translated in one visit. `show_worlds` needs 148; a game that makes new shaders all the time could get there.

### Added
- The suite `webgl2` translates every shader the engine makes in a browser without WebGPU, without a browser and without a graphics card, in half a minute. One that WebGL2 cannot draw is found before any game is built.
