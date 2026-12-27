### Faster
- `kit`: with `KitDesc.taa` the clouds before the scene are drawn only where a cloud can stand before something. Without `taa` that was so already. A game whose late pass is empty then takes the cheaper pass of `taa`: `start_race` with `taa` needs 14 % less of the graphics card (3.68 to 3.17 ms at 1080p on a GB10). A game that shows glass or other blended things keeps that pass and gains nothing (`start_third`), and without `taa` nothing changes.

### Fixed
- `kit`: with `taa`, or with glass or water in view, outlines before an open sky with clouds change by a hair: they are smoother now, and closer to a picture drawn at four times the size.
