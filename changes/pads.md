### Fixed
- `ui_demo`: a page of it opens by address in a browser again, `?UI_PAGE=pads`. The old name `BONES_PAGE` is what a page in a browser says its own address with.
- Tools: the check of gamepads in a browser, `tools/test/pads.mjs`, is a suite of its own now, `tools/test.sh pads`. It presses for some pictures and not for a time, so a busy machine no longer makes it fail.
