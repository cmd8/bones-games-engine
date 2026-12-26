### Fixed
- `gfx`: windows, softboxes and tubes (`Light.form` other than `.Lamp`) no longer draw stripes into the soft edges of the shadows they throw. Each pixel searched for what stands in the way in a direction of its own, so neighbours found different things. The shadows lie where they did, their edges are even, and they cost no more. Games need no change.
