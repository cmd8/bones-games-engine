### Faster
- `vfx`: effects that only add light, as fire, sparks and magic do (`cover 0`), are no longer sorted by distance: light adds up the same in any order. With 200,000 sparks that is 0.18 ms a picture less on a plain M4 in a browser. As soon as something plays that hides or bends what is behind it, everything is sorted again. Games need no change.
