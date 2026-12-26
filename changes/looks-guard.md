### Fixed
- Pixel figures in a 3D scene (`standee`, `Kit.stand`) under a drawn look such as `style art=cel`: their shader was refused, on every platform, for it had a word that the looks have as well.

### Added
- The suite `webgl2` knows the drawn looks and the cameras: it puts each look of `library/styles` on every shader with the light of the engine. A new look is found by itself.
