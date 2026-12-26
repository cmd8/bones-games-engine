### Changed
- `Cast.learn` and `bones character film WHO --move FILE` hold the feet: one that stands in the file stands still on the new body too. Before, it slid with the difference between the two pairs of legs. Hips and knees of such a move are up to a few centimetres elsewhere than before; `Anim.retargeted` is as it was.

### Added
- **Motion capture:** a `.bvh` file plays on every figure, built from a recipe or loaded from a `.glb`, like any other move. With `kit`: `hero.learn_file(mut k, "dance", "dance.bvh", kit.Take { looped: true })`, then `hero.act("dance")` and `hero.stop()`. Skeletons of the CMU collection, Mixamo and Blender are known; unit, way up, front and frame rate are found out, and a faulty file is told with its line. See [CHARACTERS.md](docs/CHARACTERS.md#a-model-from-elsewhere).
- `kit`: `Hero.learn_file` takes a clip of a `.glb` or `.fbx` as well; `Kit.recorded` and `Kit.take` give a recorded move for anybody else; `Hero.stop` ends a move softly.
- `anim`: `Anim.grounded` puts a recording on another body with its feet held, `Anim.part` cuts a stretch out of a clip, `Anim.looping` finds a loop in a recording.
- `gltf`: `read_bvh`, and `.bvh` in `read_any`; `cast.learn_on` for a body of which there is only the skeleton.

### Fixed
- A skeleton with a joint `LHipJoint` or `LeftHip` between the hips and a leg of its own had its thighs taken for shins, and left and right swapped.