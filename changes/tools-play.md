### Changed
- `bones playtest GAME --keys "…"` takes settings: `--env START=boss` goes into the address of the page. One way to a late moment for all tools: a setting of your own, read where the round begins ([how](skills/bones/references/drive.md#what-is-asked-most)).

### Added
- `agent.note("lever by", "hold use 3s")` beside `goal` and `marker` tells `bones playtest` what completes a goal that it cannot guess: the goal's name and `by`, then any input of `--play`, with the names of controls for keys.
- `bones screenshot GAME --menus --play "press Enter, …"` plays as a player has it, from the title to the closing screen and its buttons.

### Fixed
- `bones playtest` said "nothing the player can press completes it" of levers, valves and people who need help. It now turns to the marker, and from other sides too, holds each action up to 4 s and remembers for the next goal what worked. When nothing helps it names what it tried and how to give it a hand. A key that only does something when held is no longer called dead.
- `bones screenshot` and `bones play`: a click, Enter or a gamepad button of your input now presses the buttons of pages that a game draws itself. If the round had ended before, where tools leave out the closing screen, the answer says so.
- A game that ends in `bounds_check in ui:ui.Ui.add` calls its interface in a picture that is not drawn: the tools now say so, and where the calls belong.
- `bones new GAME --idea "…"` names the words that it could not match and says that this is no fault.
- `bones playtest` calls a key dead only when nothing in the game asks for it. A key that works at certain places is a note: the tester did not come there, and a goal with a marker leads it there.
- `CAMERA JUMPS` speaks only of what a player sees and says what else changed in that frame. A hop of a few centimetres is a note.
