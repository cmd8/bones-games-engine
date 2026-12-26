### Changed
- This version is made for Blood 0.0.24. In your checkout: `git pull`, then `tools/blood pkg fetch`; the compiler comes by itself. A project in a folder of its own: `blood toolchain use 0.0.24`, then `blood pkg lock` and `blood pkg fetch`. Blood 0.0.24 refuses some code that kept a borrowed value without saying so (`view_escapes`): where your game or organ has `organ.Place { ..s.places[i] }`, write `s.places[i].clone()`.
- `par.Web` is a bundle now, no longer a layer. `provide { par.Web }` stays as it is.
