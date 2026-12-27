# Offline vehicle compilation

The native app reads `assets/cars/00.car` through `11.car`. They are complete
game resources and can be copied into the bundle without a model importer.
The corresponding artists, source links, changes and licenses are in
[the credits](../../CREDITS.md#vehicles).

To rebake, run from `work/`. Place the original embedded-buffer glTFs in
`build/fleet/` under the keys given in the `vehicle` declarations in
`convert.py` (for example `tesla30.glb` for the first vehicle). Use the glTF
exports archived in Objaverse 1.0 with the corresponding Sketchfab IDs.
A new export may have different nodes and materials. Inspect its grouping
with `python3 geo/fleet/gltf.py tesla30 --split` before changing a mapping.

```sh
npm install --prefix build/fleet --no-save meshoptimizer@1.3.0
# Python with numpy and scipy
python3 geo/fleet/convert.py
node test/vehicles.mjs
```

Each file starts with PA01, a 32-bit model number, then two pairs of
32-bit floats for the rear and front axle's longitudinal position and
tire radius in metres. Three levels of detail follow, farthest first.
Each contains 32-bit vertex and index counts, 16-byte vertex records
and unsigned 16-bit triangle indices, all little endian. The vertex
layout is defined in `mac/Vehicles.hh`. The compact format keeps glass
and opaque parts in the same mesh. The loader creates separate ranges for
the reflection pass. Only the opaque range participates in sun shadows.
Front and rear wheel vertices retain their own pivots at all three levels.

The contact patch of each tire is measured in a full revolution in the
test suite. Traffic uses distance travelled, including across lane wraps.
The front wheels turn with lane curvature. The sedan and hatchback bodies
also respond to braking. Driving and parking share geometry. Only cars
in traffic light their headlamps and brake lights or show a driver in
cabins that are modelled inside.
