# Streets, gardens and architecture around Stanford Shopping Center

## Public approaches

The Garden Walk axes use the same registration as [the mall](stanfordMall.md). The outer road edges and lane transitions are a reconstruction of the [2025 Santa Clara County aerial survey](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer). The curved entry to Palo Alto Avenue, the right turn from El Camino onto Quarry and the skewed pedestrian crossings at Sweet Olive and Arboretum are particularly visible there. The street center lines, illustrated signs, signal support positions, traffic schedules and curb ramp profiles are interpretations for the game. Run `python3 geo/stanford/avenues.py` in `work` to rebuild the committed paving data. The script reads the same corners, drive mouths and sidewalk axes as navigation and the renderer.

Tree locations and approximate dimensions of the crowns in the public belt come from the [2020 USGS 3DEP data for Santa Clara County](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) and the [city's tree inventory](https://data.cityofpaloalto.org/). The fit uses a 40 cm canopy height grid and local maxima, with the dominant radial extent and two angular terms to retain asymmetry. Recovered stems are moved onto the verge or median and away from the accessible crossings. Where there is no secure inventory match, the botanical model and fall color are estimates. Low vegetation and newer planting are artistic interpretations.

The campus boundary and surface sampling use [Stanford Open Campus Map 1.0](https://huggingface.co/datasets/Alexanderyue/stanford-open-campus-map) and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0. The sources are credited separately in the game distribution. Unlike the city's street frame, Stanford has local relief. Each station of the Quarry sidewalk profile is measured on bare terrain and the vertical adjustment fades inland over 137 metres. Both terrain and foliage use the same adjustment.

### Regression checks

`node test/stanfordCenter.mjs` walks the urban side of each seam, checks the width of active traffic lanes and verifies the signals against the new sidewalks. `test/stanfordWalk.mm` also exercises both sides of each seam in the native game. Its scripted journeys use the same third-person controls, controller timestep, guide and grade tests as players. `test/stanfordMall.mjs` covers the private rooms, parking spaces, pedestrian doors and internal walkways.

## Garages and pedestrian crossings

The [center's visitor information](https://www.simon.com/mall/stanford-shopping-center/about), 2025 survey and 2020 point cloud distinguish the taller garage with the long straight ramp south of Macy’s from the two-level deck at Neiman Marcus. The latter has a tree court with an asymmetric opening and a curved ramp that emerges on the diagonal side.

The [older staircase](https://www.mapillary.com/app/?pKey=184350676888707&focus=photo), [parking entrance](https://www.mapillary.com/app/?pKey=560614561595606&focus=photo), [Sweet Olive corner](https://www.mapillary.com/app/?pKey=862791081317330&focus=photo), [steel stairs](https://www.mapillary.com/app/?pKey=319578432858557&focus=photo), [ivy](https://www.mapillary.com/app/?pKey=523441192356677&focus=photo) and [vertical sign](https://www.mapillary.com/app/?pKey=314618150065519&focus=photo) guide the original geometry and drawn details. No street photographs are shipped. The exact bay spacing, obscured piers, sign text, deck elevations, lighting and occupancy are reconstructed. Players can walk the ground floor. The upper parking levels and connecting ramps are scenery.

`node test/stanfordDecks.mjs` checks support across each parked vehicle against the actual upper floor polygons, checks oriented vehicle overlap per level, and walks the four raised crossings with third-person camera input in both directions. The collision and grade checks in `test/stanfordMall.mjs` cover the ground story.
