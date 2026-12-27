### Changed
- A native game on a machine without a graphics card (Mesa's lavapipe, SwiftShader) draws plainer by itself, as a browser does there: simpler light, clouds and shadows, thinner grass. One line on the console says so. Pictures that tools take on such a machine change too; `BONES_GPU=card` gives the full ones. With a graphics card nothing changes.

### Faster
- Without a graphics card a native game shows its first picture much sooner: `start_third` after 9 s instead of 21, `start_top` after 8 instead of 13 (SwiftShader, 10 cores, 589 x 331).

### Fixed
- `BONES_DRAW=0`: a game that takes models away while it runs, as `show_endless` does, stopped with `integer_overflow` after some seconds. It is played to its end now.
- The measurements of a page (`BONES_PROFILE=1`, Ctrl+Alt+P) named the graphics card although WebGL2 drew, where a browser names a card and then does not open it. They say "no WebGPU" now.
