### Added
- Ten looks for a running game, each chosen in one line such as `style art=watercolour`: `watercolour`, `oil`, `gouache`, `haze`, `cut-paper`, `clay`, `yarn`, `leaded-glass`, `silhouette` and `vaporwave`. Paint, stitches and panes belong to the things and walk along with them; the README of `engine/style` says what each can be told and what does not follow. `games/show_styles` has them all.
- `library/styles/hand.wgsl`, for looks of your own by `//@with hand.wgsl`: where a mark lies on a thing, how it keeps its size on the screen, and light as a painter sees it.
- `bones style list` names the looks of a running game in one line; `bones style list --what looks` says what each is.
- `SHOW_TIMES=all build/show_styles` tells what each look costs, in the yard and in the hall.

### Fixed
- Files that are not there kept one of the 255 places for open files for ever: after some hundred missing pictures, sheets or recorded moves, or some eighty changes of look, a game could read nothing more.
