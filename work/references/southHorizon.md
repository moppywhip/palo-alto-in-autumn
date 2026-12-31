# Looking south from California Avenue

The view beyond Sheridan continues across the intersection of El Camino Real and Page Mill Road. To the east it follows Bryant, South Court and Waverley toward Colorado. These blocks give the streets and the view above Ivy Park a skyline. They sit outside the walking boundary.

## Measurements and interpretation

The [Palo Alto Open GIS](https://opengis.cityofpaloalto.org/OpenGisData/) BuildingRoof, TreeData, RoadEdge and TC_ROAD layers provide the outlines, public tree positions, kerbs and centre lines. On the east side the game follows the road axes and continues the widths from the previous intersections. The openings fit the existing surfaces at the Bryant curve and at Park Plaza. The western part of roof group 59043 joins its more detailed eastern wing in the Park Boulevard scene.

The [2020 Santa Clara County 3DEP point cloud](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) supplies roof heights and tree crowns. The fit estimates grade from nearby bare ground. It also uses local height peaks to place taller trees in private lots. Their species are approximate. Roof slopes, mechanical equipment, finishes, windows and the heights of buildings added after the scan are interpretations. The fitted survey contains 212 smaller roof groups and 434 surrounding trees. The shallow pitched roofs on Pepper use the spread in elevation returns inside each footprint.

The two larger towers of Palo Alto Square stand separately on groups 59065 and 42884. [The city’s report on the site](https://www.cityofpaloalto.org/files/assets/public/v/1/agendas-minutes-reports/reports/city-manager-reports-cmrs/year-archive/2000/cmr-270-00.pdf) places a ten-storey office building southwest of Page Mill and El Camino. [Building photographs](https://www.loopnet.com/Listing/3000-El-Camino-Real-Palo-Alto-CA/30673551/) informed the light concrete and inset glass. Elevation samples show seven projecting piers at about 5.49 metres on each face, a floor pitch of 3.66 metres, a parapet at about 40 metres and a smaller enclosure rising to about 44 metres. The upper enclosures face at right angles to one another.

[OpenStreetMap contributors](https://www.openstreetmap.org/copyright) mark the signalised crossings at [El Camino and Page Mill](https://www.openstreetmap.org/#map=18/37.4232/-122.1419). The positions of the four mast arms follow the high returns over the road. The lane stripes, lanterns and signal timing are approximate. No photograph or point data ships with the scene.

The two large parking lots at Palo Alto Square follow [OpenStreetMap way 1049230737](https://www.openstreetmap.org/way/1049230737) and [way 1049230739](https://www.openstreetmap.org/way/1049230739). The [2025 Santa Clara County aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) locates the planted islands, the angled banks, the service drive and the rows behind the smaller buildings facing El Camino. The game leaves the eastern rows mostly open, as in the aerial. Individual cars, stall spacing and small lights are illustrative.

## Reproduction

Run `python geo/southhorizon.py --world geo/world.json --fetch` from the game workspace with the survey environment used for `geo/southscan.py`. Use an extended world that includes the Bryant and Park Boulevard approaches. The initial fit downloads missing public survey tiles. Later runs can omit `--fetch`. The game reads the fitted `src/southHorizonPlan.js` directly.

Run `node test/caltrainHorizon.mjs geo/world.json` to check the survey joins, tree positions, parking clearances and lane paint. The test projects rays through the streamed meshes from five viewpoints, including the Ivy Park roof and an eye 1.72 metres above El Camino. The projected tree envelopes include the transparent edges of the leaf clusters. Street trees in front of the new district can hide the towers from ground level.
