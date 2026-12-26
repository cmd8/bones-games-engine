### Fixed
- In browsers that start a game before the graphics card is there, a shader that a game compiles itself (`rhi.try_shader`, and so every `mat.Painter` shader of a game's own) no longer brings `bad handle: shader … is gone, or never was`. The picture was right.
