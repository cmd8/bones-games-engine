### Fixed
- `foliage` in browsers without WebGPU: a tree that changes over from one level of detail to the next no longer lets the sky through. Both levels filled the same samples of a pixel, and the others stayed empty; now each pixel belongs to one of the two.
