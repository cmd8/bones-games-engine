### Faster
- Many copies of a fine still model draw faster by themselves: `gfx.Batch` makes coarser meshes of it while the game runs, a little in each frame, and shows them, in the picture and in every shadow map, only where the difference is smaller than a pixel. Files from other programs and models made in play gain as well; `batch.thins = false` refuses it.
