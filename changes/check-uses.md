### Added
- `bones check GAME` reads models that `use` other recipes or name an art style (`style art=`), and the model files among the game's assets. A mistake in a file that a recipe uses is told with that file and line. A file that only the code hands over is not known to it: then only the recipe's own lines are read.
