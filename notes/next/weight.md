# What a web game carries

Baseline at `770f30a62`, Blood 0.0.24. WebGPU in Chromium on Linux arm64 at a 1920 × 1080 viewport with the games’ own resolution scaling, one Wasm thread, the game on the page, early picture off. For the empty kit, `tools/bones new wempty --empty --kind third` still makes a hero and a world. The gfx game opens an app and a default frame, draws empty shadow, opaque and late passes and finishes the frame. It has no kit, UI or game assets.

## First minute

Bytes on disk and after compressing each response separately with gzip 9 or Brotli 11. The page total counts each requested file once including HTML. It leaves out response headers, source maps, a missing favicon and files the browser did not request. Compression is reproducible offline, and the server decides which encoding travels. The script pressed Enter and held W after the first ten pictures. An instrumented copy of each Wasm function marked its first entry. The sizes below come from the original binaries.

| Page | Plain | gzip | Brotli | Frames | Functions entered | Bytes of functions entered | Bytes of all functions |
|---|---|---|---|---|---|---|---|
| Empty third-person kit | 6024965 | 2398843 | 1784753 | 2934 | 1537 | 1870082 | 5001371 |
| start_third | 8227180 | 3286400 | 2428107 | 3396 | 3273 | 4328854 | 6977595 |
| start_tiles | 2188882 | 852828 | 663732 | 3454 | 709 | 831155 | 1476420 |
| gfx only | 735616 | 265832 | 219807 | 3517 | 211 | 217315 | 417500 |

### What the host ran

A second pass used Chromium precise block coverage on the original pages. The positions count UTF-16 code units. The shader column sums source lengths handed to WebGPU, including generated variants and reused fragments. A module reaching the device need not draw. The pages kept the default sans and bold faces for UI and player text. The file list distinguishes which extra faces were requested.

| Page | Host length | Host covered | Shader modules | Shader source length |
|---|---|---|---|---|
| Empty third-person kit | 125071 | 62456 | 86 | 1073491 |
| start_third | 125070 | 63797 | 87 | 1070367 |
| start_tiles | 125070 | 55843 | 11 | 24020 |
| gfx only | 125058 | 54260 | 23 | 55766 |

### Files actually requested

| Page | File | Plain | gzip | Brotli |
|---|---|---|---|---|
| Empty third-person kit | game.wasm | 5852616 | 2330012 | 1724411 |
| Empty third-person kit | host.js | 125078 | 43700 | 38223 |
| Empty third-person kit | index.html | 5544 | 2936 | 2355 |
| Empty third-person kit | world.scene | 1111 | 614 | 524 |
| Empty third-person kit | fonts/bubble.ttf | 40616 | 21581 | 19240 |
| start_third | barrel.txt | 1016 | 522 | 481 |
| start_third | crate.txt | 541 | 307 | 299 |
| start_third | flowers.txt | 435 | 268 | 245 |
| start_third | game.wasm | 7996283 | 3184869 | 2338414 |
| start_third | grass.txt | 266 | 210 | 191 |
| start_third | host.js | 125077 | 43701 | 38190 |
| start_third | index.html | 5544 | 2936 | 2358 |
| start_third | tree.txt | 436 | 276 | 260 |
| start_third | village.scene | 3934 | 1632 | 1388 |
| start_third | village.scene.baked | 62992 | 35633 | 31083 |
| start_third | well.txt | 2621 | 1108 | 1033 |
| start_third | windmill.txt | 3283 | 1377 | 1248 |
| start_third | fonts/paper.ttf | 24752 | 13561 | 12917 |
| start_tiles | game.wasm | 2016645 | 783654 | 603110 |
| start_tiles | host.js | 125077 | 43700 | 38213 |
| start_tiles | index.html | 5544 | 2935 | 2354 |
| start_tiles | fonts/comic.ttf | 41616 | 22539 | 20055 |
| gfx only | game.wasm | 605007 | 219202 | 179243 |
| gfx only | host.js | 125065 | 43695 | 38206 |
| gfx only | index.html | 5544 | 2935 | 2358 |

There were no separate pictures in these four downloads. The extra fonts left in the folder cost nothing until requested. Shader text and the two default faces below are in the Wasm bytes above. A WebGL2 fallback would also fetch its adapter and shader translator.

### Inside game.wasm

Each cell gives plain / gzip bytes for the named data alone. Compressed parts do not add up to the whole. The linker map locates read-only data, and the same classifier as `tools/wasm/lean.mjs` separates WGSL strings from other text. Face totals include eight bytes of framing per embedded font. Tables include other binary constants. Section headers, alignment and linker bookkeeping stay in the file totals.

| Page | WGSL | Faces | Tables | Other strings |
|---|---|---|---|---|
| Empty third-person kit | 427146 / 110793 | 129752 / 64944 | 91824 / 45861 | 188058 / 65219 |
| start_third | 427146 / 110793 | 129752 / 64944 | 174164 / 61850 | 267843 / 92790 |
| start_tiles | 306816 / 78630 | 129752 / 64944 | 56965 / 33808 | 39891 / 13910 |
| gfx only | 157570 / 35771 | 0 / 0 | 24981 / 17274 | 1655 / 1054 |

### Functions by package

Each cell gives plain bytes / gzip bytes / plain bytes in functions entered. It counts a whole function once even if only one branch ran. The package is that of the function left after inlining. Runtime includes unnamed helpers. Missing packages have no functions of their own in the binary.

| Package | Empty third-person kit | start_third | start_tiles | gfx only |
|---|---|---|---|---|
| figure | 122768 / 51904 / 0 | 1495843 / 610567 / 823408 | – | – |
| model | 806265 / 345273 / 0 | 808731 / 346699 / 475692 | – | – |
| std | 396454 / 134665 / 153434 | 420572 / 140042 / 206344 | 202840 / 75126 / 94501 | 127884 / 45332 / 43379 |
| gfx | 449566 / 193825 / 220826 | 449467 / 193908 / 255511 | 54354 / 21963 / 25675 | 191235 / 79388 / 110780 |
| ui | 335957 / 144403 / 160074 | 337199 / 144968 / 174867 | 339303 / 145107 / 198107 | – |
| mixer | 281980 / 120999 / 136677 | 282226 / 121160 / 214692 | 280635 / 119739 / 203565 | – |
| kit | 340012 / 147013 / 230669 | 378263 / 164188 / 299999 | 71378 / 31453 / 51135 | – |
| runtime | 265443 / 50820 / 40217 | 327761 / 67388 / 106246 | 118895 / 24794 / 18868 | 18629 / 5628 / 6504 |
| scene | 311853 / 129068 / 129337 | 311924 / 129251 / 195825 | – | – |
| phys | 289381 / 127631 / 136394 | 289566 / 127715 / 228145 | – | – |
| anim | 225845 / 95737 / 165409 | 332538 / 139120 / 234651 | – | – |
| vfx | 210214 / 83205 / 47965 | 212018 / 84210 / 190035 | 38514 / 16888 / 18435 | – |
| town | 772 / 553 / 0 | 351255 / 142658 / 300251 | – | – |
| mat | 173368 / 67327 / 100758 | 173352 / 67405 / 100746 | – | – |
| nav | 117340 / 49379 / 88633 | 162670 / 70046 / 138766 | – | – |
| agent | 88565 / 33540 / 15306 | 90190 / 34134 / 16175 | 87901 / 33025 / 15106 | – |
| geo | 98212 / 39934 / 21644 | 98376 / 40056 / 58891 | 3117 / 1499 / 3117 | – |
| app | 53076 / 20548 / 43530 | 54439 / 20772 / 42598 | 49072 / 19547 / 37234 | 19186 / 8121 / 13022 |
| sky | 71634 / 27778 / 67147 | 71785 / 27834 / 67298 | 31016 / 11670 / 0 | – |
| math | 41744 / 15933 / 16640 | 40833 / 15573 / 28023 | 2198 / 1152 / 1604 | 25816 / 9746 / 13500 |
| fewer | 52379 / 20245 / 0 | 52379 / 20252 / 50435 | – | – |
| rhi | 26587 / 11918 / 22363 | 26601 / 11923 / 22647 | 22719 / 10078 / 19960 | 24665 / 10898 / 23566 |
| seq | 41269 / 19036 / 25711 | 41656 / 19214 / 25709 | 10776 / 5179 / 7613 | – |
| input | 29048 / 12406 / 9981 | 29048 / 12424 / 9981 | 28895 / 12334 / 9305 | 5334 / 1801 / 5121 |
| vehicle | 76903 / 29247 / 0 | – | – | – |
| logic | 21734 / 9180 / 16337 | 22491 / 9283 / 16661 | 21759 / 9143 / 17708 | – |
| sprite | – | – | 60438 / 26669 / 58256 | – |
| kept | 19104 / 6109 / 8015 | 27576 / 7623 / 17969 | – | – |
| start_tiles | – | – | 46375 / 19868 / 46375 | – |
| sorting | 14840 / 3246 / 6300 | 17153 / 3664 / 11656 | 5040 / 2149 / 4152 | 3961 / 1718 / 653 |
| press | 13789 / 6324 / 226 | 13665 / 5985 / 226 | – | – |
| start_third | – | 26938 / 10433 / 6314 | – | – |
| style | 9054 / 3601 / 0 | 9054 / 3604 / 722 | – | – |
| par | 6208 / 1155 / 2683 | 7583 / 1361 / 5788 | 434 / 224 / 434 | – |
| gltf | 3467 / 1802 / 0 | 3467 / 1800 / 0 | – | – |
| organ | – | 5659 / 2796 / 0 | – | – |
| live | 2527 / 1501 / 793 | 2531 / 1507 / 797 | – | – |
| wempty | 2958 / 1644 / 2958 | – | – | – |
| cast | – | 1709 / 1028 / 1709 | – | – |
| episode | 567 / 384 / 0 | 567 / 385 / 0 | 567 / 384 / 0 | – |
| wgfx | – | – | – | 790 / 562 / 790 |
| held | 304 / 234 / 55 | 326 / 234 / 77 | 10 / 27 / 5 | – |
| lines | 184 / 160 / 0 | 184 / 160 / 0 | 184 / 160 / 0 | – |

### Largest functions and data

#### Empty third-person kit

| Function | Plain | gzip | Entered |
|---|---|---|---|
| model.Builder.make | 33611 | 12685 | no |
| anim.HumanDesc.make | 32539 | 13480 | yes |
| figure_cast.Actor.finish | 22130 | 9122 | no |
| figure_cast.Drape.tick | 21601 | 9223 | no |
| scene.Doc.apply_one | 21174 | 9076 | no |
| gfx.Frame.begin | 21147 | 9057 | yes |
| kit.Level.spawn | 17926 | 7643 | yes |
| model.Builder.copies | 16975 | 7298 | no |
| sky.Sky.prepare | 16748 | 5895 | yes |
| scene.parse_rule | 16399 | 6747 | no |

| Constant or start of text | Plain | gzip |
|---|---|---|
| WGSL · scene prelude | 80482 | 17829 |
| Bold face | 65020 | 32576 |
| Sans face | 64732 | 32604 |
| Material names and descriptions | 34188 | 11622 |
| WGSL · `@group(0) @binding(0) var<uniform> U: array<vec4u` | 25735 | 7470 |
| WGSL · batch materials | 20375 | 5841 |
| WGSL · `@group(1) @binding(1) var trans: texture_2d<f32>;` | 14650 | 4735 |
| WGSL · `const LIGHT_LOW = 0.35; const LIGHT_HIGH = 0.8; c` | 12939 | 3505 |
| `.u_69fdded3b2485fd` | 12296 | 5501 |
| WGSL · particle definitions | 12028 | 3573 |

#### start_third

| Function | Plain | gzip | Entered |
|---|---|---|---|
| town.part_pen | 52683 | 16985 | yes |
| figure_cast.Job.build | 45111 | 15251 | yes |
| figure_cast.Job.build_folk | 35652 | 12695 | yes |
| model.Builder.make | 33959 | 12883 | yes |
| anim.HumanDesc.make | 32539 | 13490 | no |
| figure_cast.Sculpt.folk_tool | 24850 | 10655 | yes |
| figure_cast.Job.build_gear | 23121 | 8120 | yes |
| figure_cast.Job.build_facet | 22359 | 7774 | yes |
| figure_cast.Actor.finish | 22155 | 9101 | yes |
| figure_cast.Drape.tick | 21601 | 9224 | yes |

| Constant or start of text | Plain | gzip |
|---|---|---|
| WGSL · scene prelude | 80482 | 17829 |
| Bold face | 65020 | 32576 |
| Sans face | 64732 | 32604 |
| Material names and descriptions | 34188 | 11622 |
| WGSL · `@group(0) @binding(0) var<uniform> U: array<vec4u` | 25735 | 7470 |
| WGSL · batch materials | 20375 | 5841 |
| WGSL · `@group(1) @binding(1) var trans: texture_2d<f32>;` | 14650 | 4735 |
| WGSL · `const LIGHT_LOW = 0.35; const LIGHT_HIGH = 0.8; c` | 12939 | 3505 |
| `qconst_val_38abca5` | 12816 | 1672 |
| `.u_69fdded3b2485fd` | 12296 | 5501 |

#### start_tiles

| Function | Plain | gzip | Entered |
|---|---|---|---|
| mixer.Mixer.block | 28075 | 9810 | yes |
| agent.Agent.request | 15716 | 5850 | no |
| std.json.push_str_bytes_with | 14026 | 3930 | no |
| ui.Ui.check | 13896 | 5670 | no |
| kit.Kit.begin | 13007 | 5726 | yes |
| gfx.Frame.bare | 12717 | 4518 | yes |
| ui.Canvas.icon | 12230 | 4477 | yes |
| sprite.Painter.draw | 11738 | 4985 | yes |
| mixer.Verb.turn | 11692 | 3171 | yes |
| sky.Sky.new | 10976 | 4409 | no |

| Constant or start of text | Plain | gzip |
|---|---|---|
| WGSL · scene prelude | 80482 | 17829 |
| Bold face | 65020 | 32576 |
| Sans face | 64732 | 32604 |
| WGSL · batch materials | 20375 | 5841 |
| WGSL · `@group(1) @binding(1) var trans: texture_2d<f32>;` | 14650 | 4735 |
| WGSL · particle definitions | 12028 | 3573 |
| WGSL · `@group(1) @binding(1) var trans: texture_2d<f32>;` | 11484 | 3646 |
| WGSL · post-processing copies | 11342 | 3314 |
| `qconst_val_3cd0454` | 9920 | 9627 |
| WGSL · UI items | 9579 | 3289 |

#### gfx only

| Function | Plain | gzip | Entered |
|---|---|---|---|
| gfx.Frame.begin | 15867 | 6558 | yes |
| gfx.Frame.bare | 12716 | 4512 | yes |
| math.Mat4.try_inverse | 9579 | 3808 | yes |
| gfx.Frame.finish | 7216 | 3262 | yes |
| gfx.Frame.know | 7070 | 3149 | no |
| rhi.wanted | 6160 | 2908 | yes |
| std.num.parse_f64 | 5500 | 2085 | no |
| std.text.split | 5224 | 1910 | yes |
| app.scripted | 5029 | 1663 | no |
| gfx.Chain.resize | 4927 | 2167 | yes |

| Constant or start of text | Plain | gzip |
|---|---|---|
| WGSL · scene prelude | 80482 | 17829 |
| WGSL · `const LIGHT_LOW = 0.35; const LIGHT_HIGH = 0.8; c` | 12939 | 3505 |
| `.u_69fdded3b2485fd` | 12296 | 5501 |
| WGSL · post-processing copies | 11342 | 3314 |
| WGSL · `struct Ask { now: mat4x4f, back: mat4x4f, before:` | 9194 | 2735 |
| WGSL · post-processing look | 5905 | 1823 |
| `qconst_val_3caa2a6` | 5352 | 5140 |
| `qconst_val_3cfc2f9` | 5352 | 5358 |

## Page and card at 1080p

A separate trace logged WebGPU allocations and explicit destruction for a minute from navigation, without input. The last two scenes use `stress` at `c8b8e59dbc` with `N=1000`. MB means 1,000,000 bytes. The card total uses buffer sizes and texture dimensions, samples, layers, format widths and mip levels, including small allocations. It excludes driver padding, the presentation chain and browser internals. Peak is the highest live sum. Wasm is the linear memory size. JS and embedder are the used heaps reported by Chromium. None is a process memory reading. The probes themselves use some JS memory.

| Scene | Frames | Card MB | Peak MB | Wasm MB | JS MB | Embedder MB |
|---|---|---|---|---|---|---|
| show_isle | 3459 | 289.61 | 316.97 | 46.07 | 7.03 | 8.31 |
| show_players | 2916 | 349.87 | 456.21 | 44.11 | 14.70 | 2.39 |
| show_worlds | 3446 | 463.72 | 530.53 | 78.84 | 13.84 | 4.28 |
| kinds | 3498 | 253.71 | 253.71 | 32.11 | 4.88 | 1.90 |
| glass | 3516 | 238.80 | 238.81 | 2.16 | 5.79 | 4.27 |

### Every allocation of at least one MB

Texture columns give format, width, height, layers, samples and mip levels. The first named function made the request. A second gives the caller. The screen belongs to the host. “Read” means a copy source, attachment load, vertex, index or indirect use. “Bound” means available to a shader, which may skip it or write through it. “Target” means a render attachment or resolve destination seen only as output. A multisample colour target can feed a resolve in the same pass. “None” means no recorded consumer. Writes by the queue alone do not count as reads. Freed objects are included. IDs are local to each run.

#### show_isle

| ID | Bytes | Resource | Requested by | Use | End |
|---|---|---|---|---|---|
| 0 | 8294400 | rgba8unorm 1920 1080 1 1 1 | host screen | Read (copied, load) | live |
| 7 | 4194240 | rgba16float 256 256 6 1 8 | gfx.SkyMap.new ← gfx.Frame.bare | Bound | live |
| 8 | 4193280 | rgba16float 256 256 6 1 6 | gfx.SkyMap.new ← gfx.Frame.bare | Bound | live |
| 11 | 3760128 | rgba32uint 544 432 1 1 1 | gfx.Frame.bare ← show_isle.init | Bound | live |
| 40 | 4194304 | r8unorm 2048 2048 1 1 1 | ui.Painter.new ← show_isle.init | Bound | live |
| 45 | 16777216 | depth32float 1024 1024 4 1 1 | gfx.Frame.make_sun ← gfx.Frame.begin | Bound | freed |
| 46 | 32514048 | rgba16float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | freed |
| 47 | 16257024 | depth32float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 48 | 10826592 | rgba16float 1344 756 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 49 | 4064256 | r32float 1344 756 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 50 | 8128512 | rgba16float 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 51 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 54 | 2707656 | rgba16float 672 378 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 55 | 2705808 | rgba16float 672 378 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 56 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | freed |
| 57 | 2073600 | rgba8unorm 960 540 1 1 1 | ui.Painter.draw ← show_isle.frame | None | live |
| 66 | 2171808 | buffer | show_isle.corners_of ← show_isle.Paint.add | Read (vertex) | live |
| 198 | 1305864 | buffer | show_isle.corners_of ← show_isle.Paint.add | Read (vertex) | live |
| 206 | 1357488 | buffer | show_isle.corners_of ← show_isle.Paint.add | Read (vertex) | live |
| 342 | 51376000 | rgba16float 1690 950 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | freed |
| 343 | 25688000 | depth32float 1690 950 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 344 | 17103856 | rgba16float 1690 950 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 345 | 6422000 | r32float 1690 950 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 346 | 12844000 | rgba16float 1690 950 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 347 | 6422000 | rgba8unorm 1690 950 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 350 | 4274832 | rgba16float 845 475 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 351 | 4271920 | rgba16float 845 475 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 352 | 6422000 | rgba8unorm 1690 950 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | freed |
| 353 | 67108864 | depth32float 2048 2048 4 1 1 | gfx.Frame.make_sun ← gfx.Frame.set_shadow_size | Bound | live |
| 354 | 66355200 | rgba16float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | live |
| 355 | 33177600 | depth32float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | live |
| 356 | 22096320 | rgba16float 1920 1080 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | live |
| 357 | 8294400 | r32float 1920 1080 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | live |
| 358 | 16588800 | rgba16float 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 359 | 8294400 | rgba8unorm 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 360 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.resize ← gfx.Frame.resize | Bound | live |
| 361 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 362 | 5527200 | rgba16float 960 540 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 363 | 5523360 | rgba16float 960 540 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 364 | 8294400 | rgba8unorm 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | live |

#### show_players

| ID | Bytes | Resource | Requested by | Use | End |
|---|---|---|---|---|---|
| 0 | 8294400 | rgba8unorm 1920 1080 1 1 1 | host screen | Read (copied, load) | live |
| 7 | 4194240 | rgba16float 256 256 6 1 8 | gfx.SkyMap.new ← gfx.Frame.bare | Bound | live |
| 8 | 4193280 | rgba16float 256 256 6 1 6 | gfx.SkyMap.new ← gfx.Frame.bare | Bound | live |
| 11 | 3760128 | rgba32uint 544 432 1 1 1 | gfx.Frame.bare ← kit.Kit.open | Bound | live |
| 33 | 9586688 | rgba8unorm 128 128 128 1 5 | sky.Sky.new ← kit.Kit.open | Bound | live |
| 34 | 1198080 | rgba8unorm 64 64 64 1 4 | sky.Sky.new ← kit.Kit.open | Bound | live |
| 35 | 4194304 | rgba8unorm 1024 1024 1 1 1 | sky.Sky.new ← kit.Kit.open | Bound | live |
| 36 | 8388608 | rgba8unorm 128 128 128 1 1 | sky.Sky.new ← kit.Kit.open | Bound | live |
| 37 | 2097152 | rgba8unorm 1024 512 1 1 1 | sky.Sky.new ← kit.Kit.open | Bound | live |
| 40 | 1179648 | rgba16float 384 384 1 1 1 | sky.Sky.new ← kit.Kit.open | Bound | live |
| 43 | 8294400 | rgba16float 160 90 72 1 1 | sky.Sky.new ← kit.Kit.open | None | freed |
| 44 | 8294400 | rgba16float 160 90 72 1 1 | sky.Sky.new ← kit.Kit.open | None | freed |
| 45 | 8294400 | rgba16float 160 90 72 1 1 | sky.Sky.new ← kit.Kit.open | None | freed |
| 46 | 8294400 | rgba16float 160 90 72 1 1 | sky.Sky.new ← kit.Kit.open | None | freed |
| 47 | 8294400 | rgba16float 160 90 72 1 1 | sky.Sky.new ← kit.Kit.open | None | freed |
| 51 | 2097152 | rgba16float 64 64 64 1 1 | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 53 | 4194304 | rgba8unorm 128 128 64 1 1 | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 54 | 4194304 | rgba8unorm 128 128 64 1 1 | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 55 | 2097152 | rgba16float 16 16 1024 1 1 | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 57 | 1048576 | buffer | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 64 | 1048576 | buffer | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 65 | 1835008 | buffer | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 67 | 1572864 | buffer | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 71 | 1048576 | buffer | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 92 | 4194304 | r8unorm 2048 2048 1 1 1 | ui.Painter.new ← kit.Kit.open | Bound | live |
| 96 | 1398096 | rgba8unorm 256 256 4 1 9 | gfx.Shelf.reserve ← gfx.Shelf.add | Read (copied) | freed |
| 99 | 2796192 | rgba8unorm 256 256 8 1 9 | gfx.Shelf.reserve ← gfx.Shelf.add | Bound | live |
| 111 | 2796200 | rgba8unorm-srgb 512 512 2 1 10 | gfx.Shelf.reserve ← gfx.Shelf.add | Bound | live |
| 113 | 2796200 | rgba8unorm 512 512 2 1 10 | gfx.Shelf.reserve ← gfx.Shelf.add | Bound | live |
| 614 | 1228800 | rgba16float 80 48 40 1 1 | sky.Sky.new_sight ← sky.Sky.grade | Bound | freed |
| 615 | 1228800 | rgba16float 80 48 40 1 1 | sky.Sky.new_sight ← sky.Sky.grade | Bound | freed |
| 616 | 1228800 | rgba16float 80 48 40 1 1 | sky.Sky.new_sight ← sky.Sky.grade | Bound | freed |
| 617 | 1228800 | rgba16float 80 48 40 1 1 | sky.Sky.new_sight ← sky.Sky.grade | Bound | freed |
| 618 | 1228800 | rgba16float 80 48 40 1 1 | sky.Sky.new_sight ← sky.Sky.grade | Bound | freed |
| 627 | 4677120 | rgba16float 720 406 2 1 1 | sky.Sky.prepare ← kit.Kit.weather_for | Bound | freed |
| 628 | 4677120 | rgba16float 720 406 2 1 1 | sky.Sky.prepare ← kit.Kit.weather_for | Bound | freed |
| 630 | 16777216 | depth32float 1024 1024 4 1 1 | gfx.Frame.make_sun ← gfx.Frame.begin | Bound | freed |
| 631 | 32514048 | rgba16float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | freed |
| 632 | 16257024 | depth32float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 633 | 10826592 | rgba16float 1344 756 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 634 | 4064256 | r32float 1344 756 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 635 | 8128512 | rgba16float 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 636 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 639 | 2707656 | rgba16float 672 378 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 640 | 2705808 | rgba16float 672 378 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 641 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | freed |
| 642 | 2073600 | rgba8unorm 960 540 1 1 1 | ui.Painter.resize ← ui.Painter.upload | Bound | live |
| 652 | 1398080 | rgba8unorm 128 128 16 1 8 | gfx.Shelf.reserve ← gfx.Shelf.add | Read (copied) | freed |
| 696 | 2796160 | rgba8unorm 128 128 32 1 8 | gfx.Shelf.reserve ← gfx.Shelf.add | Bound | live |
| 723 | 1036800 | rgba16float 480 270 1 1 1 | sky.Sky.prepare ← kit.Kit.weather_for | Bound | freed |
| 724 | 1036800 | rgba16float 480 270 1 1 1 | sky.Sky.prepare ← kit.Kit.weather_for | Bound | freed |
| 725 | 8294400 | rgba16float 960 540 2 1 1 | sky.Sky.prepare ← kit.Kit.weather_for | Bound | freed |
| 726 | 8294400 | rgba16float 960 540 2 1 1 | sky.Sky.prepare ← kit.Kit.weather_for | Bound | freed |
| 728 | 51376000 | rgba16float 1690 950 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | freed |
| 729 | 25688000 | depth32float 1690 950 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 730 | 17103856 | rgba16float 1690 950 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 731 | 6422000 | r32float 1690 950 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 732 | 12844000 | rgba16float 1690 950 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 733 | 6422000 | rgba8unorm 1690 950 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 736 | 4274832 | rgba16float 845 475 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 737 | 4271920 | rgba16float 845 475 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 738 | 6422000 | rgba8unorm 1690 950 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | freed |
| 748 | 67108864 | depth32float 2048 2048 4 1 1 | gfx.Frame.make_sun ← gfx.Frame.set_shadow_size | Bound | live |
| 749 | 8294400 | rgba16float 160 90 72 1 1 | sky.Sky.new_sight ← sky.Sky.grade | Bound | live |
| 750 | 8294400 | rgba16float 160 90 72 1 1 | sky.Sky.new_sight ← sky.Sky.grade | Bound | live |
| 751 | 8294400 | rgba16float 160 90 72 1 1 | sky.Sky.new_sight ← sky.Sky.grade | Bound | live |
| 752 | 8294400 | rgba16float 160 90 72 1 1 | sky.Sky.new_sight ← sky.Sky.grade | Bound | live |
| 753 | 8294400 | rgba16float 160 90 72 1 1 | sky.Sky.new_sight ← sky.Sky.grade | Bound | live |
| 755 | 1036800 | rgba16float 480 270 1 1 1 | sky.Sky.prepare ← kit.Kit.weather_for | Bound | live |
| 756 | 1036800 | rgba16float 480 270 1 1 1 | sky.Sky.prepare ← kit.Kit.weather_for | Bound | live |
| 757 | 8294400 | rgba16float 960 540 2 1 1 | sky.Sky.prepare ← kit.Kit.weather_for | Bound | live |
| 758 | 8294400 | rgba16float 960 540 2 1 1 | sky.Sky.prepare ← kit.Kit.weather_for | Bound | live |
| 760 | 66355200 | rgba16float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | freed |
| 761 | 33177600 | depth32float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 762 | 22096320 | rgba16float 1920 1080 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 763 | 8294400 | r32float 1920 1080 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 764 | 16588800 | rgba16float 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 765 | 8294400 | rgba8unorm 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 766 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.resize ← gfx.Frame.resize | Bound | freed |
| 767 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 768 | 5527200 | rgba16float 960 540 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 769 | 5523360 | rgba16float 960 540 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 770 | 8294400 | rgba8unorm 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | freed |
| 796 | 26214400 | depth32float 512 512 25 1 1 | gfx.Frame.begin ← kit.Kit.open_view | Bound | live |
| 798 | 32514048 | rgba16float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | freed |
| 799 | 16257024 | depth32float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 800 | 10826592 | rgba16float 1344 756 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 801 | 4064256 | r32float 1344 756 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 802 | 8128512 | rgba16float 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 803 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 804 | 1016064 | rg16float 672 378 1 1 1 | gfx.Chain.resize ← gfx.Frame.resize | Bound | freed |
| 805 | 1016064 | rg16float 672 378 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 806 | 2707656 | rgba16float 672 378 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 807 | 2705808 | rgba16float 672 378 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 808 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | freed |
| 809 | 66355200 | rgba16float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | freed |
| 810 | 33177600 | depth32float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 811 | 22096320 | rgba16float 1920 1080 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 812 | 8294400 | r32float 1920 1080 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 813 | 16588800 | rgba16float 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 814 | 8294400 | rgba8unorm 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 815 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.resize ← gfx.Frame.resize | Bound | freed |
| 816 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 817 | 5527200 | rgba16float 960 540 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 818 | 5523360 | rgba16float 960 540 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 819 | 8294400 | rgba8unorm 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | freed |
| 820 | 32514048 | rgba16float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | freed |
| 821 | 16257024 | depth32float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 822 | 10826592 | rgba16float 1344 756 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 823 | 4064256 | r32float 1344 756 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 824 | 8128512 | rgba16float 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 825 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 826 | 1016064 | rg16float 672 378 1 1 1 | gfx.Chain.resize ← gfx.Frame.resize | Bound | freed |
| 827 | 1016064 | rg16float 672 378 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 828 | 2707656 | rgba16float 672 378 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 829 | 2705808 | rgba16float 672 378 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 830 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | freed |
| 831 | 66355200 | rgba16float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | freed |
| 832 | 33177600 | depth32float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 833 | 22096320 | rgba16float 1920 1080 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 834 | 8294400 | r32float 1920 1080 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 835 | 16588800 | rgba16float 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 836 | 8294400 | rgba8unorm 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 837 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.resize ← gfx.Frame.resize | Bound | freed |
| 838 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 839 | 5527200 | rgba16float 960 540 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 840 | 5523360 | rgba16float 960 540 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 841 | 8294400 | rgba8unorm 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | freed |
| 843 | 32514048 | rgba16float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 844 | 16257024 | depth32float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Read (load) | live |
| 845 | 10826592 | rgba16float 1344 756 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | Bound | live |
| 846 | 4064256 | r32float 1344 756 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | live |
| 847 | 8128512 | rgba16float 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 848 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 849 | 1016064 | rg16float 672 378 1 1 1 | gfx.Chain.resize ← gfx.Frame.resize | Bound | live |
| 850 | 1016064 | rg16float 672 378 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 851 | 2707656 | rgba16float 672 378 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 852 | 2705808 | rgba16float 672 378 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 853 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | live |
| 854 | 32514048 | rgba16float 1344 756 1 4 1 | rhi.Cmd.submit ← kit.Kit.show_flat | Read (load) | live |

#### show_worlds

| ID | Bytes | Resource | Requested by | Use | End |
|---|---|---|---|---|---|
| 0 | 8294400 | rgba8unorm 1920 1080 1 1 1 | host screen | Read (copied, load) | live |
| 7 | 4194240 | rgba16float 256 256 6 1 8 | gfx.SkyMap.new ← gfx.Frame.bare | Bound | live |
| 8 | 4193280 | rgba16float 256 256 6 1 6 | gfx.SkyMap.new ← gfx.Frame.bare | Bound | live |
| 11 | 3760128 | rgba32uint 544 432 1 1 1 | gfx.Frame.bare ← kit.Kit.open | Bound | live |
| 29 | 2097152 | rgba16float 64 64 64 1 1 | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 31 | 4194304 | rgba8unorm 128 128 64 1 1 | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 32 | 4194304 | rgba8unorm 128 128 64 1 1 | vfx.Vfx.bare ← kit.Kit.open | Bound | live |
| 33 | 2097152 | rgba16float 16 16 1024 1 1 | vfx.Vfx.bare ← kit.Kit.open | None | live |
| 35 | 1048576 | buffer | vfx.Vfx.bare ← kit.Kit.open | None | live |
| 42 | 1048576 | buffer | vfx.Vfx.bare ← kit.Kit.open | None | live |
| 43 | 1835008 | buffer | vfx.Vfx.bare ← kit.Kit.open | None | live |
| 45 | 1572864 | buffer | vfx.Vfx.bare ← kit.Kit.open | None | live |
| 49 | 1048576 | buffer | vfx.Vfx.bare ← kit.Kit.open | None | live |
| 70 | 4194304 | r8unorm 2048 2048 1 1 1 | ui.Painter.new ← kit.Kit.open | Bound | live |
| 74 | 1327104 | rgba16float 96 54 32 1 1 | show_worlds.market.Night.new ← show_worlds.init | Read (copied) | live |
| 77 | 1327104 | rgba16float 96 54 32 1 1 | show_worlds.market.Night.new ← show_worlds.init | Bound | live |
| 83 | 3072000 | rgba8unorm 3840 200 1 1 1 | show_worlds.Glass.new ← show_worlds.init | Read (load) | live |
| 87 | 2073600 | rgba8unorm 960 540 1 1 1 | ui.Painter.draw ← kit.Kit.show_flat | None | live |
| 92 | 21437024 | buffer | show_worlds.Next.work ← show_worlds.build | Read (vertex) | live |
| 93 | 8205960 | buffer | show_worlds.Next.work ← show_worlds.build | Read (index) | live |
| 238 | 2097152 | rgba16float 64 64 64 1 1 | vfx.Vfx.bare ← show_worlds.market.Play.new | Bound | live |
| 240 | 4194304 | rgba8unorm 128 128 64 1 1 | vfx.Vfx.bare ← show_worlds.market.Play.new | Bound | live |
| 241 | 4194304 | rgba8unorm 128 128 64 1 1 | vfx.Vfx.bare ← show_worlds.market.Play.new | Bound | live |
| 242 | 2097152 | rgba16float 16 16 1024 1 1 | vfx.Vfx.bare ← show_worlds.market.Play.new | Bound | live |
| 244 | 1048576 | buffer | vfx.Vfx.bare ← show_worlds.market.Play.new | Bound | live |
| 251 | 1048576 | buffer | vfx.Vfx.bare ← show_worlds.market.Play.new | Bound | live |
| 252 | 1835008 | buffer | vfx.Vfx.bare ← show_worlds.market.Play.new | Bound | live |
| 258 | 1048576 | buffer | vfx.Vfx.bare ← show_worlds.market.Play.new | None | live |
| 286 | 8294400 | rgba8unorm 1920 1080 1 1 1 | show_worlds.Glass.fit ← show_worlds.draw | Bound | live |
| 291 | 32514048 | rgba16float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 292 | 16257024 | depth32float 1344 756 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Read (load) | freed |
| 293 | 10826592 | rgba16float 1344 756 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 294 | 4064256 | r32float 1344 756 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | freed |
| 295 | 8128512 | rgba16float 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 296 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 299 | 2707656 | rgba16float 672 378 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 300 | 2705808 | rgba16float 672 378 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | freed |
| 302 | 16257024 | rgba32uint 1344 756 1 1 1 | gfx.Frame.begin ← show_worlds.market.Night.picture | Bound | freed |
| 303 | 16257024 | rgba32uint 1344 756 1 1 1 | gfx.Frame.begin ← show_worlds.market.Night.picture | Bound | freed |
| 304 | 16257024 | rgba32float 1344 756 1 1 1 | gfx.Frame.begin ← show_worlds.market.Night.picture | Bound | freed |
| 305 | 4064256 | depth32float 1344 756 1 1 1 | gfx.Frame.begin ← show_worlds.market.Night.picture | Target | freed |
| 306 | 2032128 | rgba16float 672 378 1 1 1 | show_worlds.market.Night.picture ← show_worlds.one | Bound | freed |
| 307 | 1016064 | depth32float 672 378 1 1 1 | show_worlds.market.Night.picture ← show_worlds.one | Target | freed |
| 312 | 4064256 | rgba8unorm 1344 756 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | freed |
| 313 | 32514048 | rgba16float 1344 756 1 4 1 | rhi.Cmd.submit ← kit.Kit.show_flat | Read (load) | freed |
| 314 | 26214400 | depth32float 512 512 25 1 1 | gfx.Frame.begin ← show_worlds.market.Night.picture | Bound | live |
| 317 | 18742656 | buffer | show_worlds.Next.work ← show_worlds.prepare | None | live |
| 318 | 7128432 | buffer | show_worlds.Next.work ← show_worlds.prepare | None | live |
| 320 | 66355200 | rgba16float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | None | freed |
| 321 | 33177600 | depth32float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Read (load) | live |
| 322 | 22096320 | rgba16float 1920 1080 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | Bound | live |
| 323 | 8294400 | r32float 1920 1080 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | live |
| 324 | 16588800 | rgba16float 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 325 | 8294400 | rgba8unorm 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 326 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.resize ← gfx.Frame.resize | Bound | live |
| 327 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 328 | 5527200 | rgba16float 960 540 1 1 6 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 329 | 5523360 | rgba16float 960 540 1 1 5 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 330 | 33177600 | rgba32uint 1920 1080 1 1 1 | gfx.Frame.begin ← show_worlds.market.Night.picture | Bound | live |
| 331 | 33177600 | rgba32uint 1920 1080 1 1 1 | gfx.Frame.begin ← show_worlds.market.Night.picture | Bound | live |
| 332 | 33177600 | rgba32float 1920 1080 1 1 1 | gfx.Frame.begin ← show_worlds.market.Night.picture | Bound | live |
| 333 | 8294400 | depth32float 1920 1080 1 1 1 | gfx.Frame.begin ← show_worlds.market.Night.picture | Target | live |
| 334 | 4147200 | rgba16float 960 540 1 1 1 | show_worlds.market.Night.picture ← show_worlds.one | Bound | live |
| 335 | 2073600 | depth32float 960 540 1 1 1 | show_worlds.market.Night.picture ← show_worlds.one | Target | live |
| 336 | 8294400 | rgba8unorm 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.pair | Bound | live |
| 337 | 66355200 | rgba16float 1920 1080 1 4 1 | rhi.Cmd.submit ← kit.Kit.show_flat | Read (load) | live |

#### kinds

| ID | Bytes | Resource | Requested by | Use | End |
|---|---|---|---|---|---|
| 0 | 8294400 | rgba8unorm 1920 1080 1 1 1 | host screen | Read (copied) | live |
| 7 | 4194240 | rgba16float 256 256 6 1 8 | gfx.SkyMap.new ← gfx.Frame.bare | Bound | live |
| 8 | 4193280 | rgba16float 256 256 6 1 6 | gfx.SkyMap.new ← gfx.Frame.bare | Bound | live |
| 11 | 3760128 | rgba32uint 544 432 1 1 1 | gfx.Frame.bare ← stress.init | Bound | live |
| 200 | 1048576 | buffer | gfx.Batch.settle ← gfx.Batch.part | Read (vertex) | live |
| 350 | 2096896 | buffer | gfx.Batch.settle ← gfx.Batch.part | Read (vertex) | live |
| 646 | 2096896 | buffer | gfx.Batch.settle ← gfx.Batch.part | Read (vertex) | live |
| 941 | 2096896 | buffer | gfx.Batch.settle ← gfx.Batch.part | Read (vertex) | live |
| 1072 | 67108864 | depth32float 2048 2048 4 1 1 | gfx.Frame.make_sun ← gfx.Frame.begin | Bound | live |
| 1073 | 66355200 | rgba16float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | live |
| 1074 | 33177600 | depth32float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | live |
| 1075 | 22096320 | rgba16float 1920 1080 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | live |
| 1076 | 8294400 | r32float 1920 1080 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | live |
| 1077 | 16588800 | rgba16float 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 1078 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.resize ← gfx.Frame.resize | Bound | live |
| 1079 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | None | live |

#### glass

| ID | Bytes | Resource | Requested by | Use | End |
|---|---|---|---|---|---|
| 0 | 8294400 | rgba8unorm 1920 1080 1 1 1 | host screen | Read (copied) | live |
| 7 | 4194240 | rgba16float 256 256 6 1 8 | gfx.SkyMap.new ← gfx.Frame.bare | Bound | live |
| 8 | 4193280 | rgba16float 256 256 6 1 6 | gfx.SkyMap.new ← gfx.Frame.bare | Bound | live |
| 11 | 3760128 | rgba32uint 544 432 1 1 1 | gfx.Frame.bare ← stress.init | Bound | live |
| 65 | 67108864 | depth32float 2048 2048 4 1 1 | gfx.Frame.make_sun ← gfx.Frame.begin | Bound | live |
| 66 | 66355200 | rgba16float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Target | live |
| 67 | 33177600 | depth32float 1920 1080 1 4 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | live |
| 68 | 22096320 | rgba16float 1920 1080 1 1 5 | gfx.Frame.resize ← gfx.Frame.begin | None | live |
| 69 | 8294400 | r32float 1920 1080 1 1 1 | gfx.Frame.resize ← gfx.Frame.begin | Bound | live |
| 70 | 16588800 | rgba16float 1920 1080 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | Bound | live |
| 71 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.resize ← gfx.Frame.resize | Bound | live |
| 72 | 2073600 | rg16float 960 540 1 1 1 | gfx.Chain.picture ← gfx.Chain.resize | None | live |
