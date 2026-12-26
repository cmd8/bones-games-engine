### Faster
- Browsers: a first visit starts the game while the browser still opens the graphics card, as a second visit did already, and its shaders go to the card before everything else. In Chrome; elsewhere from the second visit on, as before. Games need no change. `BONES_EARLY=0` in the address switches it off.
- Browsers: of the shaders a picture waits for, Chrome gets the longest first.
- Browsers: behind the first picture a game no longer waits for a beat of the screen in Chrome. Its next frame comes about 17 ms earlier.
- `kit`: the shader of the plants of a `cover` takes half as long to make (215 ms and not 440 on an NVIDIA Blackwell card), with the same picture, and a level asks for it as soon as it has read its scene, not when the world stands. The first picture of `start_third` waited for it.
- `terrain`: the eight materials of the ground and its noise are painted by nine small shaders and not by one. A browser makes them side by side, in 0.17 s instead of 0.62 on an NVIDIA Blackwell card, and the first picture of `dogfight` no longer waits for them on a first visit. The materials are the same.

### Fixed
- Browsers: a game that began before the graphics card was there, and then got none, plays through WebGL2 without errors.
