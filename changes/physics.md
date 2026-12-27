### Changed
- `phys`: contacts are kept while two bodies stand still against each other, so every simulation with bodies that touch takes another course than in 0.7. Recordings and rooms of 0.7 do not go on in this version: record replays anew, and raise `RoomDesc.version` of your rooms and `RealmDesc.version` of your realm. Within this version all is as it was: the same bits on every machine, with any number of threads, natively and in browsers, and after a rollback. Snapshots of a world whose bodies lie on each other are up to a quarter larger, and those of 0.7 cannot be read.

### Added
- `phys.BodyDesc.steady`: for heavy loads on light things, cranes and chains. This body, and all that hangs together with it, is worked out in smaller steps with stiffer contacts and joints: a load 100 times as heavy as the box under it sinks in 8 mm instead of 39, and a chain with such a load gives way by 8 cm instead of 31. That group takes about twice the time; all others stay as they were.

### Fixed
- `phys`: tall stacks stand. Towers of 20 and of 50 boxes leaned over and fell within a few seconds when their bodies were not allowed to sleep, and so did five light boxes under one that weighs 100 times as much.
