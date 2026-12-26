### Fixed
- Browsers on Linux with an NVIDIA card: a game no longer ends with "The GPU was reset" while it starts. Two shaders at once in a browser that had made none could crash the driver (620.85); it now gets one small one first, which takes about 10 ms. A card whose maker the browser does not name gets it, too.
