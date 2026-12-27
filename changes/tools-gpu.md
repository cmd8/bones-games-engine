### Fixed
- `tools/bones` hands `BONES_GPU` on to the game, as the line in the console advises; before, only `tools/shot.sh` did.
- `tools/bones guide` knows more words: `themes`, `menus`, `cloak`, `golem`, `cel`, `plants`, `night`, `endless` and others.
- `page.screenshot` of a page from `visit` or `launch` (`tools/browser.mjs`) shows the game on Linux without a window, too. It was black there, and only `shoot` gave the picture.
