### Fixed
- `tools/bones` hands `BONES_GPU` on to the game, as the line in the console advises; before, only `tools/shot.sh` did.
- `tools/bones guide` knows more words: `themes`, `menus`, `cloak`, `golem`, `cel`, `plants`, `night`, `endless` and others.
- `page.screenshot` of a page from `visit` or `launch` (`tools/browser.mjs`) shows the game on Linux without a window, too. It was black there, and only `shoot` gave the picture.
- `tools/bones test my_game` said "does not compile" when the compiler lost track of the game's tests while other games were built at the same moment. It asks a second time now.
