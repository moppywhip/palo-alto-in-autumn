# Palo Alto in Autumn at 60 fps

The [film player](https://moppywhip.github.io/palo-alto-in-autumn/?watch=theatre) hosts the published trailer. The [previous 4K edit](https://github.com/moppywhip/palo-alto-in-autumn/releases/download/preview-51/Palo-Alto-in-Autumn-4K.mp4) used 21 shots from Preview 51.

The current [one-minute plan](../autumnFilm.mjs) uses 14 takes. It opens under the trees on Emerson Street, walks past the theatre and follows the aisle to a meal at Local Union 271. The train passes the station and the rider on the path beside the tracks. From the pergola on Valley Way, the route heads up Palm Drive to the Main Quad and the bells of Hoover Tower. At sunset the camera returns to University Avenue. Two passes down this street line up for a dissolve into evening.

Walking and riding use the game's movement and steering. The cinema and Palm Drive shots position the lens relative to the moving player. Run `node test/passing.mjs` to check passing room in play on University Avenue. `node test/fall.mjs` checks that stepping under a falling leaf does not change its size or stop its descent.

If the film pauses to load, switch on **Data saver** in the player. It keeps your place and plays a 35 MB copy at 1280 × 640 with the same 60 fps timing and audio. The player selects this version automatically if your browser requests reduced data usage. **Save HD** and **Save 4K** always download the full versions. To send someone a particular moment, pause, choose **Share** and tick **Start at**.

## Capture

Use a Mac with the game [built from source](../../../README.md), Node.js and FFmpeg with libx264rgb and libx264. The camera reads `build/ready` by default. Set `AUTUMN_READY` to the path of a different matching resource directory if needed. Run from `work`.

### Check framing and movement

First inspect the stills and the path. The shot list prints the time in the edit, the first frame in the raw capture, the number of frames and the name.

```sh
set -e -o pipefail
mkdir -p build/film/stills
sh mac/compile test/film.mm -o build/film/camera
node test/autumnFilm.mjs --timing
node test/autumnFilm.mjs --print > build/film/shots.json
AUTUMN_SCREENSHOTS=build/film/stills AUTUMN_FILM_STILLS=1 AUTUMN_FILM_TRACE=1 \
  build/film/camera 1120 560 60 build/film/shots.json 1 > build/film/trace.jsonl
node test/autumnFilm.mjs --trace build/film/trace.jsonl
```

This mode replays the movement, crowd, train and traffic throughout each take. It saves three stills per shot, with twelve samples of camera history before each still. To inspect particular moments, pass a list of zero-based raw frame numbers such as `AUTUMN_FILM_STILLS=600,750,899`. For a motion check with all 16 shutter samples, omit the stills settings, keep `AUTUMN_FILM_TRACE=1` and replace the final `1` argument with `"$(node test/autumnFilm.mjs --samples)"`.

The [path checker](motion.mjs) tests camera motion, the line of sight to the player, separation from people and both bicycle wheels, and lens clearance from car and bus envelopes. It also checks that the order arrives in view and that the overlapping passes align. The native trace records a row for every output frame. Distances to people and vehicles are minima over its shutter samples. Check the pictures as well, especially near parked vehicles, lamps, door frames and diners.

### Capture the full roll

Allow about 30 GB for the lossless intermediate. Clear `AUTUMN_FILM_STILLS` and `AUTUMN_FILM_TRACE` before capturing. `AUTUMN_FILM_REPORT` saves the motion of the recorded frames to a fresh file while the camera streams pixels.

```sh
set -e -o pipefail
AUTUMN_FILM_REPORT=build/film/recorded.jsonl \
  build/film/camera 3840 1920 60 build/film/shots.json "$(node test/autumnFilm.mjs --samples)" |
  ffmpeg -n -f rawvideo -pix_fmt bgra -video_size 3840x1920 -framerate 60 -i - \
    -an -pix_fmt bgr0 -threads 5 -c:v libx264rgb -qp 0 -g 30 -preset ultrafast \
    -fps_mode passthrough -video_track_timescale 60000 \
    -movflags +frag_keyframe+empty_moov+default_base_moof build/film/takes.mp4
node test/autumnFilm.mjs --trace build/film/recorded.jsonl
```

The [camera](../film.mm) normally integrates sixteen renders per frame across a 198° shutter interval. The cycling shots use a longer exposure. The `shutter` field gives the exposed fraction of a frame. Each render advances the camera and the world. Metal averages the samples in linear light. The camera starts each take with 12 warm-up frames so a cut never blends in the prior shot.

### Replace a complete shot

Keep the first `shots.json`, `recorded.jsonl` and `takes.mp4` together. Change the framing in `test/autumnFilm.mjs`, leave the durations alone, then run the capture pipeline with three changes.

1. Save the new plan with `node test/autumnFilm.mjs --print > build/film/bike.json` and use it as the camera input.
2. Set `AUTUMN_FILM_TAKES=7,9 AUTUMN_FILM_REPORT=build/film/bike.jsonl` on the camera command. These are one-based shot numbers. The camera replays traffic and records the path up to the end of the last selected shot. It emits pixels only for the two rides, in story order.
3. Write the video to `build/film/bike.mp4`.

Run `node test/film/pickups.mjs build/film recut bike=7,9`. It checks the paths, assembles the lossless edit, compares the decoded pixels on both sides of each splice to the camera files and writes `recut.mp4`, `recut.json` and `recut.jsonl`. For multiple passes, `bike=7,9=9 rail=7` selects shot 9 from a two-shot roll and shot 7 from a separate roll. Use `recut.mp4` instead of `takes.mp4` below and append `--edit recut` on the mix command.

## Canopy motion

The [walk past the Stanford Theatre](https://moppywhip.github.io/palo-alto-in-autumn/?watch=theatre&t=10) runs from 10 to 15 seconds. The [ride beside Caltrain](https://moppywhip.github.io/palo-alto-in-autumn/?watch=theatre&t=27.5) runs from 27.5 to 31.25 seconds. Choose **Cinema** in the game for the same fine branches and dappled shade. The film combines all 16 camera sampling positions in each output frame. A leaf silhouetted against the sky sees the same distribution of positions on successive frames.

For a repeatable check on the geometry, build and run [canopyTravel.mm](../canopyTravel.mm) as described in the [test commands](../../../README.md). The camera, light, wind and sampling phase stay fixed. The test moves the point used for selecting detail by a centimetre at a time and counts pixels whose depth changes, including the busiest 32 × 32 pixel square. This isolates branches changing shape from branches moving in the wind or passing behind a pole. [crown.mm](../crown.mm) checks that the two versions of each shoot are available throughout the blend.

The [film check](canopy.mjs) runs on the encoded files. It measures how abruptly the average brightness in a 32 × 32 pixel patch changes from one frame to the next. It uses three consecutive frames so a gradual change as the camera passes a branch has little effect. It follows the crown on Emerson, the orange leaves across from the theatre, the trees ahead of the bicycle on the rail path and Palm Drive, and the leaves over University during the dissolve. The sampled areas shift to avoid passing lamps and trunks. Revisit the rectangles when the camera paths change. Run `node test/film/canopy.mjs --test` to verify coverage and test a lasting change against a gradual transition.

For a moving crown the checker estimates translation from a ring outside the measured patch, separately in both adjacent frames. The correction needs to improve the fit on both sides. It retains the uncorrected value in the log. The independent continuity check also searches the rest of the frame for flashes, abrupt jumps and repeated frames.

All editions are measured at 1920 × 960. The values below give the largest absolute second difference in mean brightness, using an 8-bit grayscale image. Smaller values indicate a smoother change in the sampled patches. The historical results below use the earlier framing. Pass `--preview51` before a filename to reproduce those windows. The current edit keeps the same two limits and tests the four additional views with a limit of 10.

| Shot | Preview 50 HD | Preview 51 HD | Preview 50 4K | Preview 51 4K | Preview 51 Data saver | Limit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Stanford Theatre | 27.27 | 6.57 | 27.42 | 5.88 | 6.86 | 10 |
| Caltrain | 19.70 | 5.77 | 18.34 | 5.40 | 5.57 | 8 |

## Edit and check

To lay out the effects, use a local one-minute original score at 48 kHz. The source recording is separate from this repository. The mix script uses NumPy, SciPy and FFmpeg. It positions the tyres and station sounds along the camera path and cues a single synthesized tower bell over the final campus views.

```sh
mkdir -p build/film/foley
sh mac/compile test/film/effects.mm -o build/film/effects
build/film/effects build/film/foley
python3 test/film/mix.py build/film "$SCORE" build/film/mix.wav
MIX=build/film/mix.m4a
ffmpeg -n -i build/film/mix.wav -c:a aac -b:a 256k -movflags +faststart "$MIX"
```

You may also set `MIX` to a local file containing the finished one-minute AAC mix, such as the existing trailer. The edit copies the first audio stream unchanged. For a silent timing test, first create an AAC file with `ffmpeg -f lavfi -i anullsrc=r=48000:cl=stereo -t 60 -c:a aac build/film/silence.m4a` and use that file for `MIX`.

```sh
node test/film/finish.mjs build/film/takes.mp4 "$MIX" build/film/master.mp4 master build/film/web-source.mp4
node test/film/web.mjs build/film/web-source.mp4 build/film/web.mp4
node test/film/web.mjs build/film/web-source.mp4 build/film/web-small.mp4 --small
node test/film/verify.mjs "$MIX" build/film/master.mp4 build/film/web.mp4 build/film/web-small.mp4
node test/film/canopy.mjs build/film/master.mp4 build/film/web.mp4 build/film/web-small.mp4
node test/film/continuity.mjs build/film/master.mp4 build/film/web.mp4 build/film/web-small.mp4
```

The [continuity check](continuity.mjs) decodes each file once at 480 × 240. It checks for repeated frames, abrupt jumps and single-frame flashes away from the deliberate cuts. At each suspected flash it follows an 8 × 8 patch across three frames to allow for ordinary movement. It reports the top-left corner of the patch in 1920 × 960 coordinates. Investigate the reported time at full size. A fast foreground object can also trigger the check. Run `node test/film/continuity.mjs --test` for synthetic motion, flash, freeze and jump controls.

The 3,720 source frames include 120 frames of overlap between two passes down the same stretch of University at different times of day. The edit dissolves from one pass to the other and adds the closing titles. The 3840 × 1920 master and both web copies should each have exactly 3,600 frames, one every 1/60 second. The check also compares the timing and bytes of the audio packets. Use a fresh filename for each encode.

The optional `web-source.mp4` holds a lossless HD copy of the edit before compression for the 4K release. Allow about 4 GB for this intermediate. If you have only the finished 4K file, `web.mjs` can also downsample it directly.

### Walk 54 export checks

Each file has 3,600 consecutive frames and the matching AAC packets. These are the peak 32 × 32 patch excursions reported by `canopy.mjs` after following motion across the three frames. Values are on the 0–255 luminance scale. Larger numbers indicate larger one-frame brightness changes.

| Shot | 4K | Local HD | Web HD | Data saver | Limit |
| --- | ---: | ---: | ---: | ---: | ---: |
| Emerson | 6.29 | 6.41 | 6.67 | 7.11 | 10 |
| University | 3.21 | 3.33 | 3.50 | 5.92 | 10 |
| Stanford Theatre | 6.12 | 6.01 | 7.26 | 6.74 | 10 |
| Caltrain | 6.02 | 5.62 | 6.73 | 6.55 | 8 |
| Palm Drive | 8.98 | 5.01 | 9.64 | 7.55 | 10 |
| Theatre lights | 7.46 | 6.98 | 9.00 | 7.25 | 10 |

The full-frame scan also passed on all four files. These checks cover the specified captures. When changing camera placement, review the footage at normal speed and step through the reported peaks. The encoder alone can change the order of the worst patches.

## Restaurant walks

From [University Avenue](https://moppywhip.github.io/palo-alto-in-autumn/local-union.mp4?v=50), follow the central aisle at Local Union 271 to the bar. Watch a cocktail being mixed, order a burger and try French toast by the folding doors. The [Local Union camera path](../lunchFilm.mjs) lasts 36 seconds.

At [Wildseed](https://moppywhip.github.io/palo-alto-in-autumn/wildseed.mp4?v=46), enter through the teal doors and follow the oak tables toward the mural. Visit the bar and kitchen, sit by the banquette for mushroom bao and head out to the patio for pizza. The [Wildseed camera path](../wildFilm.mjs) lasts 30 seconds.

The nine shots at Local Union use `preview-50`. Wildseed uses `preview-46`. Use the current capture scripts with that version’s app resources for the closest match. The game seats the character, places each order, moves the servers and sets down the dishes. Each camera path checks the seat and order before capture. The two stereo mixes use the same wind, voices, street sounds, footsteps and plate sounds as the game.

Run the commands from `work` on a Mac after building the game. They use Node, FFmpeg with libx264, and Python with NumPy and SciPy. Start with an empty output directory. The raw frames go directly to the encoder.

```sh
set -eo pipefail
mkdir -p build/lunch
sh mac/compile test/lunchFoley.mm -o build/lunch/foley
build/lunch/foley
python3 test/lunchMix.py
python3 test/lunchMix.py --wildseed
sh mac/compile test/film.mm -o build/lunch/camera

capture_restaurant_walk() {
  local tour="$1" camera="$2" mix="$3" dest="build/lunch/$1"
  mkdir -p "$dest"
  ffmpeg -n -i "build/lunch/$mix.wav" -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$dest/mix.m4a"
  node "$camera" --print > "$dest/shots.json"
  build/lunch/camera 2560 1600 60 "$dest/shots.json" "$(node "$camera" --samples)" |
    ffmpeg -n -f rawvideo -video_size 2560x1600 -pix_fmt bgra -framerate 60 -i - \
      -vf 'scale=out_color_matrix=bt709:out_range=limited:flags=accurate_rnd+full_chroma_inp,format=yuv420p' \
      -color_primaries bt709 -color_trc bt709 -colorspace bt709 -an -threads 5 -c:v libx264 \
      -preset fast -crf 14 -g 60 -video_track_timescale 60000 -fps_mode passthrough \
      -movflags +faststart "$dest/takes.mp4"
  ffmpeg -n -i "$dest/takes.mp4" -i "$dest/mix.m4a" -map 0:v:0 -map 1:a:0 \
    -c copy -movflags +faststart "$dest/master.mp4"
  ffmpeg -n -i "$dest/master.mp4" -vf scale=1920:-2:flags=lanczos+accurate_rnd \
    -crf 18 -preset medium -c:v libx264 -threads 6 -g 60 -c:a copy -video_track_timescale 60000 \
    -movflags +faststart -fps_mode passthrough "$dest/web.mp4"
  node test/film/verify.mjs "--$tour" "$dest/mix.m4a" "$dest/master.mp4" "$dest/web.mp4"
}

capture_restaurant_walk lunch test/lunchFilm.mjs street
capture_restaurant_walk wildseed test/wildFilm.mjs terrace
```

## Panoramas

[Look around](https://moppywhip.github.io/palo-alto-in-autumn/look/) uses sixteen views captured in `preview-51`. The [bike path](https://moppywhip.github.io/palo-alto-in-autumn/look/#caltrain) is at the same tree as the Caltrain shot, seen at walking height. Look up at the [longship over the stadium gate](https://moppywhip.github.io/palo-alto-in-autumn/look/#stadium) or turn around [under the bridges](https://moppywhip.github.io/palo-alto-in-autumn/look/#creek) to follow the creek. Choose **Tables** for four seats with food already served.

The camera stays at one point in the simulation while it captures each set of six overlapping square views. The [WebGL viewer](https://github.com/moppywhip/palo-alto-in-autumn/tree/gh-pages/look) projects those views onto the lens as you drag or zoom. It loads a small preview first and shares the location, direction and field of view in the link.

To capture all sixteen from a built game, run these commands from `work`.

```sh
sh mac/compile test/render.mm -o build/cubeRender
node test/film/look.mjs
```

Pass names to rebuild a selection, for example `node test/film/look.mjs local-union bar`. The output in `build/look` contains 2048, 1160 and 272 pixel WebP files for each face. For `burger`, `brunch`, `pizza` and `bao`, it also contains a `table.webp` preview taken at the same seat with the same order and time of day. Keep the same dimensions for all six faces in a set. To check the viewer locally, serve the Pages branch over HTTP and visit `/look/#local-union`.
