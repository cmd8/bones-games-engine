### Fixed
- `gfx`: `Batch.push_all` with several threads could be a sixth of a millisecond slower for 20,000 copies in one build than in another with the same code: the counters of two threads lay in one line of memory, or did not, by where the list of them happened to begin. They are kept apart now. Games need no change.
- `sprite`: the same room lies between the threads of `Batch.put_all`.
