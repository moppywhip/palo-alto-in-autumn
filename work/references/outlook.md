# Over the tree line

At Paly, face El Camino from the west side of the soccer field. Look
between the redwoods to catch the observation deck of Hoover Tower. A
walk parallel to the fence changes which trees hide it. The view east
from downtown crosses the flat bay before reaching higher ground.
These longer views are available in the native Mac build.

## Survey and limits

* The [USGS one arc-second terrain model](https://data.usgs.gov/datacatalog/data/USGS%3A35f9c4d4-b113-4c8d-8691-47c428c29a5b)
  supplies the Peninsula, Santa Cruz Mountains and Diablo Range. Four
  adjoining grids cover a 56.5 km radius around University and Emerson.
  The packaged 2,048-square field uses 56 m spacing and signed decimetres.
  Datum at the intersection is approximately 18 m above NAVD88 zero.
* The [2020 Santa Clara 3DEP returns](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json)
  supply grade, canopy peaks and heights. The long view uses a sparse
  sample of 13,697,224 returns. The adjoining 5,073 building outlines
  come from [City of Palo Alto Open GIS](https://opengis.cityofpaloalto.org/OpenGisData/).
  At this distance roofs have inferred finishes, and represent a typical
  height of the returns over each outline. The 18,145 additional trees
  are interpreted from tall vegetation, without individual species records.
  Buildings outside the city survey are incomplete. Distant scenery
  does not change the walking boundary.
* City outlines 60436 and 60365, denser returns and a county orthophoto
  locate [Hoover Tower](https://architectplanning.stanford.edu/hoover-tower)
  and [Stanford Stadium](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=09-505).
  The shaft, gallery openings, dome, stadium decks, end boards and
  press box are original simplified geometry for these sight lines.
  Street-level access and interiors are outside the map.
* The clouds and haze are artistic lighting choices. The wind clock
  stops in Reduced Motion. Reflections sample the same 3D field with
  a shorter integration. The horizon samples 4,096 directions in 32
  distance bands from the eye. Far trees use silhouettes of the same
  native tree models as the nearby streets.

## Reproducing the data

An ordinary build uses the checked-in files and requires no survey
downloads. To refresh the data in a configured GIS environment, place
the four GeoTIFFs linked in `geo/peninsula.py` under `build/peninsula`.
Run the following commands from the work directory.

```sh
python3 geo/peninsula.py
python3 geo/outlook.py fetch samples pack
npm run build
node test/lookout.mjs
sh mac/compile test/horizon.mm -o build/horizon
sh mac/compile test/sky.mm -o build/sky
build/horizon
build/sky
```

The horizon test compares the Metal profiles against independent 8 m
steps along 512 bearings at each of four viewpoints. Both use the same
input grid. This tests the projection. The accuracy of the original
survey is a separate question. The sky test covers all four presets, a small
walking displacement, reflections, time continuity and pausing motion.
