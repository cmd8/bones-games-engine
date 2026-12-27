# Screens: one look for every word of a game

Report of the piece `screens` of `look-and-ease.md`, branch `v08/screens`. Faults first.

## Not done, or not known

- FIRST STATE. Numbers marked "open" are still being measured; the suites of the merged state are running.
- With several players on one screen (`start_split`) the title camera is not placed anew: the hero is still seen from behind.
- `start_click` draws its own hearts; they are hard to see before a flame. That is the game's own code.
- `show_styles` has a dense comparing interface of its own. It only takes the letters and colours; its order is unchanged.
- The kit picks a theme by words, camera, art style and light. A game about something it has no word for gets a fitting colour, not a fitting subject. One line in the console says which theme and how to change it.
- Judged by one pair of eyes, mine. No strangers have seen pictures of the new screens yet.

## What a stranger would have called unfinished (Bones 0.7)

Pictures of title, play, pause and end of all starters and show games, and of six empty games with nothing said.

- Every game had the same blue buttons in the face of a web page, whatever it was about.
- The title was small, with a wash over 40 to 60 % of the picture that hid the hero or the goal; the hero stood with the back to us.
- Pause and end were the same dark card over a blurred scene in every game. Nothing told a victory from a defeat.
- Counters were tiny, white and in another face than the title. Hints were 14 units high.
- A display face stood in the title alone, with the buttons in another: the clash the judges named.

## What is there now

- **One theme for all.** Title, menu, settings, counters, hints, pause, end and `scene_text` take letters, colours, frames and spacing from it. Small hints stay in plain letters, because display faces clog there.
- **14 themes**: Midnight, Parchment, Redline, Meadow, Relay, Lagoon, and new Timber, Brass, Neon, Chalk, Blocks, Comic, Arcade, Plain. Each has its own frame, button, letters, lines, counters, way of moving and sound, drawn by code.
- **Nothing named**: the kit picks one, always the same for the same game, and says so in one line.
- **The scene stays.** The title stands beside the hero while the camera turns slowly, with a soft dark behind the words only. At the end the scene stays, brighter after a victory and darker after a defeat, with time, best time, count and what can be done next. 2D games as well.
- **Readable**: how deep the dark has to be is worked out from the colours of the theme, against white as the worst case. At full depth it gives 3.05 : 1 for plain titles and 1.9 : 1 where the letters have a thick rim. It is softer at its edges. Small words have a rim of their own.
- **The old look**: `KitDesc.theme: "old"`, or `"old Parchment"` and so on.

## Bytes

`gzip -9`, one thread, old and new:

| | game.wasm | whole page folder |
|---|---|---|
| empty third-person game | 2,323,362 → 2,368,256 (+44,894) | 2,663,010 → 2,964,326 |
| start_third | 3,174,547 → 3,220,381 (+45,834) | 3,571,649 → 3,617,694 |

The folder of the empty game grows by 301 KB because it names no theme: all faces lie on its host. A player fetches only the one worn (21,581 bytes there). A game that names its theme ships that face alone. Six new faces, 256 KB in the repository, free licence (OFL), listed in `THIRD_PARTY.md`.

## Times

- The interface on the card: 0.007 to 0.021 ms a picture at 1280x720 in the interface demo (RTX 5080).
- Whole picture old against new, and time to the first picture: open.

## Changed outside my files

- `tools/web-fonts.mjs`: the faces of themes go along with a page.
- `tools/agent/empty/*.blood`: the eight empty games no longer say `theme: "Meadow", letters: "bubble"`, which gave every one the same look.
- `games/show_sprites` (`theme: "Arcade"`), `games/show_pixels`, `games/start_tiles`, `games/start_split` (a line of letters less), `games/ui_demo`.
- `THIRD_PARTY.md`, `engine/ui/packs/OFL-faces.txt`.

## Lines for the guide

- Say nothing and the kit dresses your game: title, menus, counters and end in one look. The console names it.
- To choose: `KitDesc { theme: "Timber", .. }`. All: Midnight, Parchment, Redline, Meadow, Relay, Lagoon, Timber, Brass, Neon, Chalk, Blocks, Comic, Arcade, Plain.
- A theme of your own: take the lines that `ui.Theme.named("Timber").text()` gives, change some, and put them into `KitDesc.theme`. Lines left out are those of the default theme, not of Timber.
- Your own words on the scene: `u.scene_text(words, size)`. In a panel: `u.counter(number, size)`. Do not call `u.wear` unless you want a face that differs.
- See every screen: `KIT_MENU=title`, `pause`, `over`, `lost`, `settings`.
- The look of 0.7: `theme: "old"`.
