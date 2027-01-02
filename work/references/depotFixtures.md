# Fittings at Palo Alto station

[Caltrain drawing SD-3220, detail 2](https://www.caltrain.com/media/36344/download?inline=#page=16)
gives a 26-inch plan, a 36-inch concrete body and an 8-inch top.
The [March 2023 station photograph](https://commons.wikimedia.org/wiki/File:Palo_Alto_-_Palo_Alto_station_-_20230331150514.jpg)
shows the square, four-opening bin by the depot windows and another one
at the edge of the arcade. The two openings visible at the corner,
the light green top and the recessed foot inform the model. The liner,
small service fittings and use of the same type along the open platforms
are interpretations. No waste stream is assigned to individual bins.

The [southbound platform in 2018](https://commons.wikimedia.org/wiki/File:Southbound_platform_at_Palo_Alto_station,_July_2018.JPG)
shows the single curved arm above the waiting room side. The
[2022 view facing southeast](https://commons.wikimedia.org/wiki/File:Palo_Alto_platform_looking_southeast_February_2022.jpg)
shows the paired silver bells, the two clamp bands and the three small
fins over each shade. The [November 2026 view](https://commons.wikimedia.org/wiki/File:Platforms_of_Palo_Alto_station_20261107.jpg)
shows the platform markers with the overhead power equipment in place.
Lamp dimensions, arm counts away from these views and plate locations
are approximate. Photos and drawings are references only.

## Building the fixtures

The exported files in `geo/fixtures/` are part of the game source.
To regenerate them from `work/`, I used Blender 5.3.1 on macOS.

```sh
/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup \
  --disable-autoexec --python-exit-code 1 --python geo/fixtures/bake.py
node --test test/depotFixtures.mjs test/depotFlicker.mjs
```

The script writes editable Blender files to `build/fixtures/`. Each has
three collections. Only Close is visible initially. The generator in
`station.py` is the source for edits that should survive regeneration.
Building the game and walking through the station require no Blender installation.

The exporter applies the modifiers, triangulates in Blender and preserves
split normals at the casting edges. The vertices use tenths of a millimetre,
signed normals in the engine's scale and a finish index. The native street
builder puts them in the same mesh as the surrounding architecture.
The distant mesh retains the hood openings and lamp curves. Hinges, folds
and cooling fins account for much of the extra geometry up close.
