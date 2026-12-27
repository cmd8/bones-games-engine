### Fixed
- `BONES_DRAW=0`: a game that takes models away while it runs, as `show_endless` does, stopped with `integer_overflow` after some seconds. It is played to its end now.
- The measurements of a page (`BONES_PROFILE=1`, Ctrl+Alt+P) named the graphics card although WebGL2 drew, where a browser names a card and then does not open it. They say "no WebGPU" now.
