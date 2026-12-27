### Added
- `phys.BodyDesc.steady`: for heavy loads on light things, cranes and chains. This body, and all that hangs together with it, is worked out in smaller steps: a load 100 times as heavy as the box under it sinks in 8 mm instead of 39, and a chain with such a load gives way by 8 cm instead of 31. That group takes about twice the time; all others stay as they were.
- `par.crew` and `par.hands`: one long job of many short passes that the threads share out among themselves, in browsers too. `par.chunks` stays the way for pieces of a list.

### Faster
- `phys`: heaps, stacks and rubble, for contacts are kept while nothing moves. A tick of a settling heap of 5,000 mixed bodies takes 11 ms on one thread where it took 17, and 4.1 on ten where it took 5.2; 4,000 bodies on a triangle mesh 10.5 ms where it took 26; a pyramid of 5,050 boxes 7.8 ms where it took 10.3 (Linux arm64, Cortex-X925).
- `phys`: ragdolls, chains, bridges and everything else on joints. A pile of 160 ragdolls takes 2.9 ms a tick on one thread where it took 4.7, a chain or a bridge half (the same machine). They hold as well as before.
- `phys` in a browser with several threads: contacts and joints were solved on one, however many the page had. In Chrome with four threads 10,780 boxes in many small pyramids take 6.8 ms a tick where they took 15.3, 5,000 bodies in a heap 6.5 where they took 8.7 (Linux arm64). A page without threads takes as long as before.

### Fixed
- `phys`: tall stacks stand. Towers of 20 and of 50 boxes leaned over and fell within a few seconds when their bodies were not allowed to sleep, and so did five light boxes under one that weighs 100 times as much.
- `World.joint_load`: a motor or spring that was switched off no longer counts with the push it had last.
