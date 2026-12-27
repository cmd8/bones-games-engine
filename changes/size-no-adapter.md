### Fixed
- Browsers that have WebGPU but find no graphics card for it: after some seconds the picture froze, while the game ran on behind it and the console filled with `createRenderBundleEncoder is not a function`. It goes on by WebGL2 now, as in browsers without WebGPU.
