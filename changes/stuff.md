### Changed
- Models made from words look used by themselves: wood is boards with knots and sawn ends, iron is forged, rust dark and patchy, colour words washed out, corners hold dirt. `style new` makes them new. `model NAME materials=1` brings back exactly what a recipe without `materials=` was before; recipes that say `materials=2` stay as they were.
- Thin cloth in a recipe hangs between what holds it. `sag=0` keeps it flat, `sag=4` lets it hang most.
- Wheels, pots and other round shapes of a recipe have more sides unless `detail=` says how many.
- Pictures of round things no longer show a hard edge where the light ends.

### Added
- The words `new`, `clean`, `used` and `old`, on a part of a recipe or on `style`.

### Fixed
- A stone or plaster wall with a broken size no longer keeps a build running for ever.
