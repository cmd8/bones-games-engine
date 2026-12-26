### Fixed
- `gfx`: `Batch.push_all` with several threads could be a sixth of a millisecond slower for 20,000 copies in one build than in another with the same code: the counters of two threads lay in one line of memory, or did not, by where the list of them happened to begin. They are kept apart now, and it is as fast at each of five places tried, with 16,000, 20,480 and 24,000 copies (RTX 5090, Linux, four threads). Games need no change.
- `sprite`: the threads of `Batch.put_all` are kept apart in the same way, as a precaution: 50,000 pictures took 0.41 ms before and after.
