# Without a graphics card: what is left

Found on 26 December 2026 while small things were mended for 0.8. Nothing here is begun.

## The first picture waits for shaders that the processor makes into machine code

`start_third`, WebGL2 on SwiftShader, 10 cores of a busy arm64 machine, traced with every pass timed by itself (`readPixels` after each). The first picture stands after 30 to 36 s. Most of that is not drawing: a pass takes this long the first time and nearly nothing the second time.

| Pass | First time | Later |
| --- | --- | --- |
| the scene with its light, 589 x 331 (`vs_skin fs`, `vs fs`, `vs fs_blend`) | 11.3 s | 0.7 to 0.9 s |
| `screen`, 320 x 180 | 2.9 s | 0.01 s |
| `cube_face`, 128 x 128 | 2.8 s | 0.01 s |
| sky before anything stands in it (`vs_skin fs`, `vs sky`) | 2.5 s | 0.02 s |

SwiftShader translates a shader when it is first drawn with, not when the program is linked, and it does so on one thread, one after another. So `KHR_parallel_shader_compile` says "ready" long before it is. The page itself stands still for part of it (2.9 s and 8.3 s): `near` in `engine/rhi/web/webgl.js` reads back the 144 bytes of the light from the sky, and `readPixels` waits for all that was drawn before.

What might help, none of it small:
- **A smaller lit shader where `SOFTWARE` is true.** The three variants of `fs` are the 11.3 s. What they contain and never use there still has to be translated. This is work in `engine/gfx`.
- **Read back without waiting:** `readPixels` into a `PIXEL_PACK_BUFFER`, a fence, and `getBufferSubData` when it has passed. The page then answers while it loads; the first picture comes no sooner. The light would arrive a few frames later than today, so whoever reads it must be able to wait.

Mended already: after the first picture `app.Quality` counted a picture that took a second as a quarter of one, and showed about eleven that were too large before it drew fewer pixels.

## `BONES_DRAW=0` stops games that take models away

`BONES_HEADLESS=1 BONES_DRAW=0` plays the rules and draws nothing: every buffer then has the id 0. `show_endless` stops within 5 s.
1. `integer_overflow in gfx.Page.empty` (`engine/gfx/pages.blood`): a page that is free is told by `vb.id == 0`, so without a card every page is free. Asking for `room == 0` instead, in both places that look for one, gets past it (tried, not kept).
2. Then `integer_overflow in gfx.soup_of` (`engine/gfx/levels.blood`): `move_out` reads the indices of a page back, gets zeros, and takes the page's `base` from them. A page would have to keep its indices in memory, or not move anything without a card.

Until then a game that takes models away cannot be played blind.

## Smaller things
- A recipe with `style art=` that a running game makes through `Kit.model` or `Stage.build` gets no style: `Making` passes on an empty `style.Choice`. `bones check` accepts such a recipe, for the command line makes it with its style.
- `skills/bones/references/frame.md` shows "soft fire whoosh" as a sound. It is heard as fire. `bones check` now says so. And "bow" is no word at all, so "bow shot" is a gunshot.
