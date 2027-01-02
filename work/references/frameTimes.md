# Measuring game rendering

Use the native game with its prepared resources. Run one benchmark at a time
with other builds, tests and the game closed. From the work directory run

```sh
sh mac/compile test/stroll.mm -o build/stroll
AUTUMN_FRAME_LOG=1 build/stroll 2560 1600 270 3 3 Trip build/ready 0 > build/cinema.log
AUTUMN_FRAME_LOG=1 build/stroll 2560 1600 270 2 3 Trip build/ready 0 > build/ultra.log
```

Replace `build/ready` with a packaged app's Contents/Resources directory to
time its shaders and assets with the same harness. Resolution 0 uses the
game's Smooth setting. The native display grid remains 2560 × 1600. Compare
the same quality setting with the same aspect ratio, queue depth and clock.
Allow for compiler caching and repeat runs in both orders.

Each third-person trip settles for 32 frames and advances by 1/60 second
per measured step, including a turn and recovery. The route length varies
with on-foot or bike input and collisions. The CPU column includes simulation
and encoding. Simultaneous GPU command buffers overlap, so compare end-to-end
throughput and the 95th and 99th percentiles of **GPU end spacing**. There
are 269 intervals per trip. First-frame interval zero is a placeholder.
The trip summary also measures elapsed wall time, including queue drain.
The display link, HUD, presentation and frame limit are outside this test.

## Lighting change in 55.18

The same surface lighting is used for the camera, opaque reflections,
shop windows and the extra paths through glassware. Keeping directLight
and reflected as separate Metal functions avoids duplicating these large
paths in the full-screen lighting kernel. No sampling rates, draw distances,
models, quality presets or material equations changed.

Apple M5 Pro measurements with 55.17 assets, Cinema, Smooth, three buffers.
Times are milliseconds per completed frame, including slow frames.

| Route | Mean before | Mean after | p95 before | p95 after |
| --- | ---: | ---: | ---: | ---: |
| Stanford Theatre | 18.51 | 10.58 | 20.68 | 12.70 |
| Emerson | 17.20 | 9.44 | 19.80 | 11.06 |
| Bryant | 20.65 | 11.86 | 23.30 | 14.26 |
| California Avenue | 17.21 | 9.08 | 19.32 | 10.86 |
| Palm Drive | 15.80 | 7.43 | 17.01 | 8.83 |
| Stanford Bookstore | 17.44 | 8.89 | 18.42 | 10.13 |

In a paired PNG comparison of 44 views across four presets, including
two 15-frame pans, over 99.99% of 49,646,520 RGB pixels matched exactly.
One pixel changed by more than two levels in any channel, by seven at
most. Floating-point optimization and GPU drivers can affect these numbers.
Check the marquee, moving branches by the train, automotive paint, lit
storefronts and the glassware at both restaurants when changing the shader.

## Simulation with 55.19 streets

The dense part of University Avenue has a different cost from a quiet
side street. Traffic now bounds sets of consecutive street segments before
projecting the player. Nearby projections keep the original arithmetic,
order and tie break. The signed positions used to clear the rail crossing
remain unbounded. Run `node test/roadProjection.mjs` to compare the
accelerated projections to a full scan on each side of the town seam.

When the app contains `pose.js`, independent walkers share the same pose
routine in up to three private JavaScriptCore contexts. The main scene
still steers the crowd, queues the poses and handles gestures, animals,
bikes and the people between the player and camera. The workers join
before the renderer sees a frame. Each actor keeps the previous frame's
pose, including when the animation path changes. Test the math with
`node test/walkBatch.mjs` and run the native motion checks to compare
serial and parallel poses on the same inputs.

In a controlled M5 Pro replay of the 55.19 simulation and both changes,
4,721 frames gave identical transforms for 1,075,600 actor instances and
identical values for 228,731,412 joint components, including history.
The table reports median CPU milliseconds spent on actors. Whole-frame
throughput also depends on how long the GPU takes to render a scene.

| Location | 55.19 | With both changes |
| --- | ---: | ---: |
| University Avenue | 6.755 | 5.664 |
| Stanford Theatre | 6.552 | 5.434 |
| California Avenue | 2.063 | 1.843 |
| Bryant Street | 1.565 | 1.343 |
| Seneca Street | 1.237 | 1.022 |
| Peers Park | 1.216 | 0.989 |
