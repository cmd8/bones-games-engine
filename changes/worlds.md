### Added
- `App.rehearse` and `App.making`: a game with a loading screen of its own draws its world unseen first, so that a browser makes the pipelines while the loading screen still moves.
- `gfx.DepthFirst`: draws with a dear shader of your own light every pixel once, however many walls stand behind each other. The picture is the same; in `show_worlds` the scene pass takes 1.1 instead of 1.5 ms at 3840 x 2160 (RTX 5090).
- `gfx.Frame.sun_casts`: a game without a sun that throws shadows sets it to false and keeps the 64 MB of its shadow maps.

### Faster
- `show_worlds` needs 13 % less of the graphics card at 3840 x 2160, 2.71 instead of 3.12 ms, and 67 MB less of its memory.
- `show_worlds` no longer stands still in a browser when the street appears: the longest wait in the first three seconds is 0.10 to 0.14 instead of 0.30 to 0.53 s on a first visit, 0.05 instead of 0.28 to 0.42 on the next (Chromium, Linux, RTX 5090).
