### Changed
- In a browser the first lamp with a shape, decal, contact shadow or mirror of a running game shows a moment later: its shaders are made while the picture goes on. Natively the picture waits once, as before. Whoever wants it at once has one in the first frame, or says `rhi.part("shaped")`, `"decals"`, `"contact"` or `"mirror"` while loading; `rhi.more()` still joins all of them.
- A spot with `inner` that throws no shadow is a plain lamp now. It also lights what only plain lamps light: fog, water, fluids and strands. On surfaces it looks as before but for the edge of its glint on polished metal (by at most 11 of 255 on some 20 pixels in the test).

### Faster
- **A scene compiles only the light it has.** Lamps with a shape, decals, contact shadows and mirrors came together with the first of them; now each comes alone, and a soft-edged spot without a shadow needs none. A room with one such spot compiles its shader in 123 instead of 312 ms, and its first picture comes after 0.62 instead of 0.89 s (Chromium, Linux arm64, one NVIDIA GPU, nothing kept, middle of 7). Its picture is the same but for 2 of 255 in single pixels, that of a plain scene to the bit.

### Fixed
- With `Environment.mirror` the picture went black on Medium and Low when nothing in view needed a second pass: the scene ended in the very picture its surfaces mirrored.
