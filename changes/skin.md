### Added
- Characters from other programs can have living skin, shining hair and wet eyes: a line `skin = auto` in the table beside the model (`bones character adopt`, `cast.adopt`), or `skin=auto` in the `model` block of a scene, finds the materials by their usual names; `skin`, `hair` and `eyes` with names decide by hand. In code `geo.Model.enliven`. Without the line a figure looks as before, and `adopt` says which materials it would take.
- `gltf`: materials of FBX files keep their names.

### Fixed
- `gfx`: a material with `skin` keeps its colour texture and its normal map. A scanned head turned white, because the shader took the vertex colour alone. Our own people have no such texture and look the same to the bit.
