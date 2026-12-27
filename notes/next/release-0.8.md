# Bones 0.8.0 (draft of the release text)

Bones 0.8 makes a new game look finished sooner, builds worlds by itself, and starts faster with many different things.

**New worlds**
- Levels from a text and a seed: roguelikes and platformers in 2D, each played by the engine before you get it. `tools/bones new my_crypt --kind rogue`, `--kind platform`.
- A land without an end, with regions, roads and places, to dig in and to fell trees: `games/show_endless`. An island with village, road and crypt on one map: `games/isle_demo`.
- Dungeons with rooms you draw in letters, and a gate that leads in from a hillside.
- Towns, castles and stations from pieces that fit, which players build on.

**New looks**
- A whole running game in one of 24 art styles or through one of 7 cameras, by one line: `style art=cel`. `games/show_styles` has them all.
- Title, menus and counters in one of 14 themes: `theme: "Timber"`.
- Grass, leaves, plants, paths and nights that one can play in, as words in a scene: `cover leaves`, `plants say="autumn birch forest"`, `sky look=moonlit`.
- People with better shoulders, cloaks and hats; people with the heads of animals, golems, small round ones. Models look used.

**Better to play**
- Stacks and chains stand. Edges stay calm in motion with `taa: true`.
- Pages start sooner on their second visit. Thousands of things that all differ start up to a fifth sooner and need a third of the memory on the card. Games that need much memory start sooner in browsers on Windows.
- A game in a frame of another site, such as a portal for games, may use several threads in Chrome and Edge, from the second visit on. Not yet tried on a real portal.
- A second match in the same room no longer ignores its guests. A mouse that the browser refused is asked for again at the next key.
- `tools/bones look at my_game` films your game and says what to mend first.

**What you have to do**
- `git pull`, `blood toolchain install 0.0.25`, `tools/blood pkg fetch`, then build your game again.
- Record replays again, and raise `version` in `RoomDesc` and `RealmDesc`: 0.7 and 0.8 do not go together.
- Look at your game once. What shall stay as it was takes one word each; the change log names them.
- **Look through performance reports that you have shown to others.** The report that the measuring panel copies could hold what stood in a script's address, such as a token or an invitation. 0.7.0 has this fault; 0.8 leaves it out.

**How fast it is**
- Beside 0.7: the untouched starters are as fast as before, not faster (DGX Spark, Chromium); the page's thread takes up to a tenth longer, and `start_top` starts later. A game over the line is mostly 4 to 7 % larger. A start with 64,000 different things in Edge on Windows takes 6.4 s, where it took 26 s and more.
- Beside three.js, driven the best way we know: ahead in some scenes, level or behind in others. Behind: the first picture on a slow line, panes that blend on an RTX 5090, sparks on an M4. A small page of three.js is half as large and mostly starts sooner.
- Two statements about speed in the papers of 0.7 were wrong or lacked their source. They are corrected, and the change log says which.

**What it cannot do**: consoles; phones are untried; the full light shader is trimmed in Chromium browsers only; browsers without WebGPU go without fluids and bounced light. The [list](../../skills/bones/references/limits.md).
