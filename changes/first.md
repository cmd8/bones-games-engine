### Faster
- Browsers: a first visit starts the game while the browser still opens the graphics card, as a second visit did already, and its shaders go to the card before everything else. In Chrome; elsewhere from the second visit on, as before. Games need no change. `BONES_EARLY=0` in the address switches it off.
- Browsers: of the shaders a picture waits for, Chrome gets the longest first.
- Browsers: behind the first picture a game no longer waits for a beat of the screen in Chrome. Its next frame comes about 17 ms earlier.

### Fixed
- Browsers: a game that began before the graphics card was there, and then got none, plays through WebGL2 without errors.
