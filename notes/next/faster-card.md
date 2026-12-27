UNFINISHED (second push, 27 December 2026, 01:05): sources, what earlier rows say, and first findings of one round on the RTX 5090. The rounds of five, the passes left out one by one and the M4's rows are still to come; the ranking is not made yet.

## First findings (RTX 5090, headless, ONE round under load: directions, not numbers)
- **Memory traffic is not where Bones loses glass and sparks.** Counted (`card/census.mjs`): in the stress scenes three.js keeps its four-sample colour and its four-sample depth at the end of every scene pass (`rgba16float x4 clear/store`, `depth24plus x4 clear/store`, 111 MB a picture at 1920x1080) and loads the window's picture and a depth again for its last pass (32 MB); Bones keeps nothing but the joined picture (16 MB). Both pictures are a scene pass and one pass into the window; Bones draws no shadow map while nothing moves, three.js 2.75 a picture. So what is left is the lit pixel.
- **How the sun's shadow finds its map differs** (shader texts of both sides, `card/texts.mjs`): three.js picks the cascade by the depth from the eye, two comparisons a cascade, and multiplies one matrix a pixel; Bones multiplies all four matrices at every pixel of a blended thing (`bones_shadow_veiled`) and up to four for solid ones (`bones_cascade`). The M4's rows call exactly this the dear part (2.7 of 4.2 ms of a pane's shadow). The four places are straight-line functions of the place in the world, so they can be worked out at the corners and handed over: a throwaway variant (`card/seat-variants.mjs`) does so by swapping shader text in the page, and its picture is the same to the pixel (0 of 57,600 pixels, software driver, 40 panes). Its time on the RTX 5090 is being measured; its time on the M4 is what counts.
- **Code that never runs**: lamps, cloud shadow, occlusion, haze, the search for soft shadows and contact shadows are in the pane's shader though the scene has none of them. Taken out (`card/spared-variants.mjs`) the picture is the same to the pixel. Whether a card is faster for it is being measured; on the M4 earlier rows give 4 to 5 % for each of two such parts.
- **The lab without an engine** (`card/card-lab.mjs`): 64 blended panes with one sample instead of four take 0.64 times as long, drawn after the samples are joined 0.70, at half size 0.27 (another picture); in `rg11b10ufloat` the picture is off by 9 of 255 in the mean after 64 layers, so that format is not for blended things. 200,000 sparks of 2 to 8 pixels: one sample 0.73, by compute into a buffer 2.3 times as long: dead on this card. A whole-picture pass more costs about 0.011 ms here. Farthest first costs a cheap pixel 3 times and a dear one over 10 times as much, and a depth pass mends most of it: here the order matters, as Apple says it does not there. Ten values from corner to pixel instead of one: 0.37 against 0.17 ms for 980,000 small triangles.
- `shader-f16` is not offered by this driver, so half precision can be measured on the M4 only.


# What the graphics card has to do for a picture, and how to ask less of it

Research only, no change to the engine. Branch `v08/research-card` (never to be merged); tools and raw rows on `v08/research-card` of the versus repository, folder `card/`.
Bones 19871e51 (`join/0.8`), three.js r188 `WebGPURenderer`. Machine here: RTX 5090, Linux, Chromium of Playwright 1223. The M4 was not in my hands: what must be shown there is a ready script (`card/card-lab.mjs`), see the end.

## What earlier rows already say about each loss (not measured by me)
All on the Mac mini M4, 1920x1080, Chrome in a window; versus `bench/judge-m4`.

| Scene | Bones / three.js, ms a picture | What the rows say the difference is |
| --- | --- | --- |
| `show_players` in motion | 4.73 / 4.23 (0.89); standing 4.17 / 4.23 | 39 draw passes and 10 compute passes a picture against 20 and 1 (`demos/players/NOTES.md`); card 5.2 against 4.3 ms |
| glass, whole circle | 10.51 / 11.79 (1.12) after `v08/blended` | lit pixel of a pane: the sun's shadow was 4.2 of 14.4 ms from the dear side, finding the cascade 2.7 of them (`blended/README.md`) |
| sparks | 2.92 / 2.28 (0.78) after `v08/blended` | the picture without sparks 0.66 against 0.43; the sparks themselves 2.00 against 1.71; Bones moves them in every picture, three.js 60 times a second |
| `postprocessing_ao` with TAA | 2.66 / 2.27 (0.85) | the small passes round TAA 0.45 against 0.15; four samples against one in the room |
| `shadowmap_csm` | 1.04 / 0.93 (0.89) | scene pass 0.52 against 0.31 though three.js also draws 0.41 of shadow maps: the lit pixel |
| `skinning_instancing` | 2.45 / 1.67 (0.68) | lit pixels of the dancers: a plain colour saves Bones 1.07 ms and three.js 0.09; with one sample the gap falls from 0.82 to 0.33 (`fixed-cost/README.md`) |
| `meshlets_city` | 14.5 / 9.75 (0.67) | three.js's visibility buffer with clusters, levels of detail and hidden clusters left out |

Two causes run through all of them: **what one lit pixel costs on Apple's card** (skinning, csm, glass, players) and **how many passes a picture has** (players, sparks, ao).

## What the vendors and the papers say, and whether it holds on Apple and on NVIDIA

| Technique | Source | On Apple (tiles, hidden surfaces removed by the card) | On NVIDIA (draws at once) | In WebGPU today |
| --- | --- | --- | --- | --- |
| Fewer passes; load and keep only what is needed | Apple [A1]: "load and store actions are executed for each render pass so you can minimize load and store traffic by reducing the number of render passes" | the first rule | small | yes |
| Depth first (prepass) | Apple [A1]: "if you only perform a depth pre-pass for performance, then hidden surface removal serves the same purpose on Apple GPUs" | no gain, costs all corners twice | gain where the pixel is dear and the order bad | yes (`gfx.DepthFirst` exists) |
| Nearest first | the same talk: "opaque draws can be in any order" | no gain | gain | Bones does it |
| Half precision in shaders | Apple [A2]: "use half and short for arithmetic wherever you can"; halves are free to convert and save registers | gain expected in large shaders | none expected, the card computes in 32 bits | `shader-f16` |
| Samples joined at the end of the pass, never kept | Apple [A1] ("store action improvement … multi-sampled apps"), Arm [R1] | must | small | Bones does it (`bones_weigh`) |
| Deferred shading inside a tile | Apple [A3]: programmable blending and tile shaders keep the G-buffer in tile memory | large, but only in Metal | – | **not offered**: a G-buffer must go to memory and back, so forward with clusters [P3] stays right |
| Visibility buffer | Burns and Hunt [P1], Karis [P2] | one lighting a pixel however small the triangles; the card already removes hidden surfaces, so the gain is in small triangles and four samples only | the same, and less overdraw | yes, with compute; three.js r188 has one as an experiment |
| Blended things without order (WBOIT) | McGuire and Bavoil [P4] | two more targets at four samples: more memory traffic, not less | saves the sorting on the thread only | yes; another picture |
| Sparks at half size | Cantlay, GPU Gems 3 [P5] | for large soft puffs; a spark of 2 to 8 pixels gains nothing | the same | yes |
| Points by compute | Schütz, Kerbl, Wimmer [P6] | no triangles to sort into tiles | no triangle setup | yes, with atomics |
| Shadow maps kept and scrolled | Acton [P7] | fewer passes with large depth targets kept | fewer corners | yes; Bones draws far cascades every 2nd and 4th picture, and none while nothing moves |
| Variable rate of lighting | Drobot [P8] | – | hardware has it | **not offered** |
| Upscaling over time (FSR 2 kind) | AMD [V1], Karis [P9] | fewer pixels lit; one more pass | the same | yes, in WGSL; draws less, so it is no gain by our rule |
| Subgroups | WebGPU [W1] | for compute that counts and packs | the same | feature `subgroups` |

## Sources
- [A1] Apple, WWDC 2020, session 10632, "Optimize Metal Performance for Apple silicon Macs": https://developer.apple.com/videos/play/wwdc2020/10632/
- [A2] Apple, WWDC 2016, session 606, "Advanced Metal Shader Optimization": https://developer.apple.com/videos/play/wwdc2016/606/
- [A3] Apple, "Tailor your apps for Apple GPUs and tile-based deferred rendering": https://developer.apple.com/documentation/metal/tailor-your-apps-for-apple-gpus-and-tile-based-deferred-rendering ; and "Load and Store Actions" in the Metal Best Practices Guide: https://developer.apple.com/library/archive/documentation/3DDrawing/Conceptual/MTLBestPracticesGuide/LoadandStoreActions.html
- [R1] Arm GPU Best Practices Developer Guide: https://developer.arm.com/documentation/101897/latest/
- [P1] Burns, Hunt, "The Visibility Buffer: A Cache-Friendly Approach to Deferred Shading", JCGT 2013: https://jcgt.org/published/0002/02/04/
- [P2] Karis, "Nanite, A Deep Dive", SIGGRAPH 2021: https://advances.realtimerendering.com/s2021/Karis_Nanite_SIGGRAPH_Advances_2021_final.pdf
- [P3] Olsson, Billeter, Assarsson, "Clustered Deferred and Forward Shading", HPG 2012: https://www.cse.chalmers.se/~uffe/clustered_shading_preprint.pdf
- [P4] McGuire, Bavoil, "Weighted Blended Order-Independent Transparency", JCGT 2013: https://jcgt.org/published/0002/02/09/
- [P5] Cantlay, "High-Speed, Off-Screen Particles", GPU Gems 3, chapter 23: https://developer.nvidia.com/gpugems/gpugems3/part-iv-image-effects/chapter-23-high-speed-screen-particles
- [P6] Schütz, Kerbl, Wimmer, "Rendering Point Clouds with Compute Shaders and Vertex Order Optimization", 2021: https://arxiv.org/abs/2104.07526
- [P7] Acton, "CSM Scrolling", SIGGRAPH 2012: https://advances.realtimerendering.com/s2012/insomniac/Acton-CSM_Scrolling(Siggraph2012).pdf
- [P8] Drobot, "Software-based Variable Rate Shading in Call of Duty: Modern Warfare", SIGGRAPH 2020: https://advances.realtimerendering.com/s2020/
- [P9] Karis, "High Quality Temporal Supersampling", SIGGRAPH 2014: https://advances.realtimerendering.com/s2014/
- [V1] AMD FidelityFX SDK (FSR 2 and 3): https://github.com/GPUOpen-LibrariesAndSDKs/FidelityFX-SDK
- [W1] WebGPU: https://www.w3.org/TR/webgpu/
- three.js r188: `src/renderers/webgpu/WebGPUBackend.js` (what is loaded and kept, lines 966 to 1068), `examples/jsm/pipelines/MeshletDrawingPipeline.js`, `VisibilityBufferDrawingPipeline.js`.
