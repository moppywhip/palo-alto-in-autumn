# Palo Alto in Autumn at 60 fps

The [one-minute film](https://moppywhip.github.io/palo-alto-in-autumn/) uses 21 shots from the Mac game. The location and lens angles for each shot live in [autumnFilm.mjs](../autumnFilm.mjs). In the third-person shots the capture tool sends movement and steering to the same walker used in play. On University Avenue the walker keeps to the storefront side of the lamp so the camera has room to pass.

## Capture

Use a Mac with the game [built from source](../../../README.md), Node.js and FFmpeg with libx264rgb and libx264. The published film uses the world from `8dfb298` with the current capture and editing tools. Rebuilding with newer game assets will show newer streets. Run these commands from `work`. The lossless intermediate needs about 30 GB of space.

```sh
set -e -o pipefail
mkdir -p build/film
sh mac/compile test/film.mm -o build/film/camera
node test/autumnFilm.mjs --print > build/film/shots.json
build/film/camera 3840 1920 60 build/film/shots.json "$(node test/autumnFilm.mjs --samples)" |
  ffmpeg -n -f rawvideo -pix_fmt bgra -video_size 3840x1920 -framerate 60 -i - \
    -an -pix_fmt bgr0 -threads 5 -c:v libx264rgb -qp 0 -g 30 -preset ultrafast \
    -fps_mode passthrough -video_track_timescale 60000 \
    -movflags +frag_keyframe+empty_moov+default_base_moof build/film/takes.mp4
```

The [camera](../film.mm) integrates four to nine renders per frame across a 198° shutter interval. Each render advances the camera and the world. Metal averages the samples in linear light. The camera starts each take with 12 warm-up frames so a cut never blends in the prior shot.

## Edit and check

Set `MIX` to the path of a local file containing the finished one-minute AAC mix, such as the existing trailer. The edit copies the first audio stream unchanged. For a silent timing test, first create an AAC file with `ffmpeg -f lavfi -i anullsrc=r=48000:cl=stereo -t 60 -c:a aac build/film/silence.m4a` and use that file for `MIX`.

```sh
node test/film/finish.mjs build/film/takes.mp4 "$MIX" build/film/master.mp4
node test/film/web.mjs build/film/master.mp4 build/film/web.mp4
node test/film/verify.mjs "$MIX" build/film/master.mp4 build/film/web.mp4
```

The 3,720 source frames include 120 frames of overlap between two passes down the same stretch of University at different times of day. The edit dissolves from one pass to the other and adds the closing titles. Both the 3840 × 1920 master and 1920 × 960 web copy should have exactly 3,600 frames, one every 1/60 second. The check also compares the timing and bytes of the audio packets. Use a fresh filename for each encode.

## Local Union 271

The [36-second walk](https://moppywhip.github.io/palo-alto-in-autumn/local-union.mp4) starts on University Avenue. The second shot moves continuously through the open doors to the bar. It then follows two simulated orders and looks back at the entrance from the high tables. The street and restaurant ambience, footsteps and sound of setting down the plate all come from the game.

[The nine shots](../lunchFilm.mjs) use the world in `preview-44`. For the closest match, use the app resources from that tag with the current camera. Later versions of the game change the shot composition, lighting and details in the dining room. The recording uses the same seats, orders, gestures, camera and food as the Mac game. Tables are checked before each take. Positions and angles in the dolly shots use meters and radians.

Run these commands from `work` on a Mac after building the game. They use Node, FFmpeg with libx264, and Python with NumPy and SciPy. The raw frames go directly to the encoder. Use an empty output directory or rename any previous exports first.

```sh
set -eo pipefail
mkdir -p build/lunch
sh mac/compile test/lunchFoley.mm -o build/lunch/foley
build/lunch/foley
python3 test/lunchMix.py
ffmpeg -n -i build/lunch/street.wav -c:a aac -b:a 256k -ar 48000 -movflags +faststart build/lunch/street.m4a
sh mac/compile test/film.mm -o build/lunch/camera
node test/lunchFilm.mjs --print > build/lunch/shots.json
build/lunch/camera 2560 1600 60 build/lunch/shots.json "$(node test/lunchFilm.mjs --samples)" |
  ffmpeg -n -f rawvideo -video_size 2560x1600 -pix_fmt bgra -framerate 60 -i - \
    -vf 'scale=out_color_matrix=bt709:out_range=limited:flags=accurate_rnd+full_chroma_inp,format=yuv420p' \
    -color_primaries bt709 -color_trc bt709 -colorspace bt709 -an -threads 5 -c:v libx264 \
    -preset fast -crf 14 -g 60 -video_track_timescale 60000 -fps_mode passthrough \
    -movflags +faststart build/lunch/takes.mp4
ffmpeg -n -i build/lunch/takes.mp4 -i build/lunch/street.m4a -map 0:v:0 -map 1:a \
  -c copy -movflags +faststart build/lunch/master.mp4
ffmpeg -n -i build/lunch/master.mp4 -vf scale=1920:-2:flags=lanczos+accurate_rnd \
  -crf 18 -preset medium -c:v libx264 -threads 6 -g 60 -c:a copy -video_track_timescale 60000 \
  -movflags +faststart -fps_mode passthrough build/lunch/web.mp4
node test/film/verify.mjs --lunch build/lunch/street.m4a build/lunch/master.mp4 build/lunch/web.mp4
```
