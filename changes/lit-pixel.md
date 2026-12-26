### Faster
- `gfx`: many different solid things that were placed one by one are drawn without their far sides even when one among them is open. Before, that one kept the far sides of all beside it, and nothing was left out until every mesh had been looked through.
- `gfx`: which meshes are closed is known sooner. Balls, boxes, rods and what is put together from them are known at once; others take less than half as many frames, and a small mesh takes an eighth of the time.
