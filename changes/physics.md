### Changed
- `phys`: contacts are kept while two bodies stand still against each other, so every simulation with bodies that touch takes another course than in 0.7. Recordings and rooms of 0.7 do not go on in this version: record replays anew, and raise `RoomDesc.version` of your rooms and `RealmDesc.version` of your realm. Within this version all is as it was: the same bits on every machine, with any number of threads, natively and in browsers, and after a rollback. Snapshots of a world whose bodies lie on each other are up to a quarter larger, and those of 0.7 cannot be read.

### Added
- `phys.BodyDesc.steady`: for heavy loads on light things, cranes and chains. This body, and all that hangs together with it, is worked out in smaller steps with stiffer contacts and joints: a load 100 times as heavy as the box under it sinks in 8 mm instead of 39, and a chain with such a load gives way by 8 cm instead of 31. That group takes about twice the time; all others stay as they were.

### Faster
- `phys`: heaps, stacks and rubble, for contacts are kept while nothing moves. Together with what joints and threads gain (they have entries of their own), a tick of a settling heap of 5,000 mixed bodies takes 11 ms on one thread where it took 17, and 4.1 on ten where it took 5.2; 4,000 bodies on a triangle mesh 10.5 ms where it took 26, and 3.1 on ten where it took 5.1; a pyramid of 5,050 boxes 7.8 ms where it took 10.3, and 2.3 on ten where it took 3.6 (Linux arm64, Cortex-X925).

### Fixed
- `phys`: tall stacks stand. Towers of 20 and of 50 boxes leaned over and fell within a few seconds when their bodies were not allowed to sleep, and so did five light boxes under one that weighs 100 times as much.
