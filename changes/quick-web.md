### Added
- `tools/bones playtest GAME --keys "Enter, hold W 2s, Space, shot finish"` plays the delivered page in a fresh browser context with real keys and mouse, a timed console log and pictures. `playtest --folder DIR` tries a folder as it is. Errors and requests outside the folder fail the test.

### Faster
- `tools/build-web.sh GAME --quick` builds a preview in `build/try/GAME`. It keeps the program across scene edits and skips baking and the second wasm unless asked for threads. Also `--quick` with `bones build`, `screenshot` and `playtest --keys`. For delivery run `tools/build-web.sh GAME`.
