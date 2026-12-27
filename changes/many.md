### Faster
- A plain loop that pushes thousands of copies of one mesh, `for x in all { b.push_tinted(id, x.placed(time), x.tint) }`: the loop only writes down where they are, and `upload` packs them, in a browser on several threads. Games need no change, and the picture is the same. `push_all` also shares out what the game works out for each copy, and stays the fastest way.
