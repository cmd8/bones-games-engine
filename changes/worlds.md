### Added
- `App.rehearse` and `App.making`: a game with a loading screen of its own draws its world unseen first, so that a browser makes the pipelines while the loading screen still moves.

### Faster
- `show_worlds` no longer stands still in a browser when the street appears: the longest wait in the first three seconds is 0.10 to 0.14 instead of 0.30 to 0.53 s on a first visit, 0.05 instead of 0.28 to 0.42 on the next (Chromium, Linux, RTX 5090).
