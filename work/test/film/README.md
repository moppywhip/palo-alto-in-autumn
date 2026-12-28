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
