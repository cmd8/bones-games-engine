### Faster
- Games draw faster in a browser without WebGPU that has a graphics card: `start_top` 99 instead of 73 pictures a second, `start_third` 52 instead of 43, `start_side` 90 instead of 79 (Mac mini M4, Chromium 160, 1280x720 at High, without the screen's limit, against a state just after 0.6.0). `start_boat` is as fast as before. With WebGPU `start_third` shows 153 instead of 136 there and the other three as many as before.

### Known limits
- `start_third` shows about 3 instead of 4 pictures a second on a computer without a graphics card; its first picture comes 2 to 3 s sooner there (Mac mini M4, Chromium 160, 1280x720, three rounds against a state just after 0.6.0). The cause is not known yet.
