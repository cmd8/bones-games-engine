### Fixed
- `phys`, `nav`, `ws`: what two threads write side by side now lies at least 128 bytes apart, as 0.7 did for `gfx` and `sprite`: the narrow and broad phase, the planners of a crowd, the lanes of a server. No time was measured for it. Games need no change.
