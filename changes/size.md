### Changed
- Grafts: `graft.toml` may hold only what its page shows: the eight keys, each with a text in quotes on one line, a list of such texts, or a whole number. All grafts we know are like that. Anything else of TOML is refused with its line and the reason, where some of it was read before (a text in three quotes, `1_0`).

### Faster
- Browser games that take grafts are 0.5 MB smaller, 0.13 MB of it over the line (`start_top` 11.75 MB, now 11.25): they no longer bring a whole reader of TOML for eight keys, nor motion capture that only the game's own code could ask for.
- The page of every browser game is 13 kB lighter over the line, a quarter of its scripts: the comments stay at home. `BONES_COMMENTS=1` keeps them.
