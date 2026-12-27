### Added
- `par.crew` and `par.hands`: one long job of many short passes that the threads share out among themselves, in browsers too. `par.chunks` stays the way for pieces of a list.

### Faster
- `phys`: heaps, pyramids and ragdolls take less time on several threads, natively and in browsers: NUMBERS. The game does not change, nor does a bit of any result.

### Fixed
- `phys` in a browser solved contacts and joints on one thread, however many the page had, and there and natively most threads left a tick early when the system had put them on cores with separate caches: so the same page could be fast on one visit and slow on the next.
