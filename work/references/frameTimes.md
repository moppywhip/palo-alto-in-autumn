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

### Whole-frame timing

With the same 55.19 streets and shaders, compare the packaged helper and
the new helpers using one executable built from the updated source. Launch
twice in each configuration, reversing the order on the second pair.
Use the commands above. The original resources have no `pose.js`, so the
same executable runs the original serial solver.

At Cinema the mean CPU time per Theatre frame went from 8.82 to 7.93 ms.
The mean interval between GPU completions stayed around 10.6 ms. Across
all six trips, 6 of 3,228 intervals before and 5 of 3,228 after exceeded
16.67 ms. This preset is mostly limited by the GPU.

At Ultra the Theatre trip averaged 114 and 120 frames/s off screen.
The short trip showed a higher 95th percentile interval after the change
(11.65–12.21 ms versus 10.25–10.55 ms). Repeating the same turn and
continuing past the entrance (`1062 2 3 "Trip Theatre"`) gave these results.

| 37 m walk | Mean CPU per frame | Mean GPU interval | p95 GPU interval | Off-screen rate |
| --- | ---: | ---: | ---: | ---: |
| 55.19 | 8.30–8.32 ms | 8.89–8.91 ms | 12.12–12.46 ms | 112.2–112.3 fps |
| Parallel walkers and road search | 7.39–7.41 ms | 8.54–8.55 ms | 11.55–11.60 ms | 116.9 fps |

Shorter CPU times leave more room for the simulation. The improvement
in total throughput depends on the scene. These are uncapped measurements
on one machine, excluding the display and HUD.

## Comparing playable previews

Recompiled the trip harness against each preview's corresponding native
headers and used that preview's packaged scene, geometry, and shaders.
On the same M5 Pro, ran 55.17, 55.20, 55.20, 55.17 at Cinema and repeated
that order at Ultra. Each result pools 538 intervals for that route,
excluding the first frame of each 270-frame run. The figures in each
cell are uncapped frames per second followed by p95 frame spacing in
milliseconds. The window, compositor, audio and HUD are outside the test.

| Route | Cinema 55.17 | Cinema 55.20 | Ultra 55.17 | Ultra 55.20 |
| --- | ---: | ---: | ---: | ---: |
| Theatre | 55.7 / 20.15 | 92.6 / 12.71 | 56.5 / 19.70 | 116.7 / 11.82 |
| Emerson | 61.1 / 18.67 | 104.1 / 11.71 | 62.6 / 17.57 | 155.7 / 7.71 |
| Bryant | 54.9 / 20.82 | 79.8 / 15.86 | 60.3 / 18.64 | 155.3 / 8.38 |
| California | 62.5 / 17.77 | 111.2 / 10.18 | 61.2 / 17.95 | 150.7 / 8.02 |
| Palm | 66.6 / 16.78 | 134.0 / 8.77 | 61.0 / 18.58 | 171.3 / 6.79 |
| Stanford | 62.2 / 17.51 | 116.8 / 9.94 | 58.8 / 18.84 | 137.4 / 8.20 |

This comparison includes map changes as well as renderer changes. Both
builds still had the same elevation cutoff on moving shadows and fixed
capacity for crowd poses. To cover the larger crowds in future runs,
use `GardenWalk` in place of `Trip` for a ride by the storefronts of
Stanford Shopping Center. The last column reports the number of animated figures that passed the
camera visibility tests, including the player. Compare that count along
with frame times to catch changes in street population.
