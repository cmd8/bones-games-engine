### Faster
- `model`: drawings with many corners or holes become solids in a time that grows with their corners and no longer with the cube of them: an outline of 1,600 corners takes 1.2 ms instead of 1,400, a plate drawn with 100 round holes 3 ms instead of 7,400. Flat faces with holes get wider triangles, so they shade more evenly; the shape is the same.
