### Added
- `gfx.Batch.own_lists`: how many placed lots have a list of their own on the card.

### Faster
- `gfx.Batch.place` of single things by the hundred: 256 and more that come between two uploads go into shared sheets at that upload, and none gets a buffer and a bind group of its own; where a pass draws every thing by itself (labels, motion) it reads the sheet. Before, 90,510 things of their own kind asked the browser for 91,494 buffers and 221,592 bind groups; now for 1,029 and 66. On Direct3D 12 every small buffer takes 64 KB of the card (5 GB for 64,000 things on an RTX 5080), and such a scene took 84 s to start; on Vulkan (RTX 5090, Chromium 148, in a worker) it is ready after 8.4 s where it took 10.6, with 4,000 things after 0.70 s where it took 0.77. Fewer than 256 at a time, several copies in one `place`, glass and what bends go as before, and the picture is the same.

### Changed
- A single thing placed after `upload` is drawn from the next `upload` on. `upload` comes before the passes, as its description has always said.
