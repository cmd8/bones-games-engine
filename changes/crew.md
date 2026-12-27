### Added
- `par.crew` and `par.hands`: one long job of many short passes that the threads share out among themselves, in browsers too. `par.chunks` stays the way for pieces of a list.

### Faster
- `phys`: heaps, pyramids and ragdolls take less time on several threads, natively and in browsers: in Chrome with four threads 10,780 boxes in many small pyramids 15.3 → 6.8 ms, 5,000 bodies in a heap 8.7 → 6.5 ms and 100 ragdolls 2.0 → 1.8 ms a tick; natively with ten threads those pyramids 8.7 → 5.5 ms and the heap 5.6 → 4.8 ms, the ragdolls as before (median of 100 ticks). A page without helpers takes as long as before. The game does not change, nor does a bit of any result.

### Fixed
- `phys` in a browser solved contacts and joints on one thread, however many the page had, and there and natively most threads left a tick early when the system had put them on cores with separate caches: so the same page could be fast on one visit and slow on the next.
