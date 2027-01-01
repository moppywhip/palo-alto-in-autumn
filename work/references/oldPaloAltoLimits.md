# Joining the south survey

The render boundary, collision grid and printed map share the same street edges. The player limits step inward from the larger collection area so houses, trees and cars on the far side of each street still appear. The sources are the [Palo Alto city road and roof outlines](https://opengis.cityofpaloalto.org/OpenGisData/), the [2025 Santa Clara County aerial survey](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) and the street views linked from the corresponding block notes.

## From Coleridge across Lowell

Between z 1453 and z 1868 the playable grid keeps its old eastern limit of x 884. That leaves the two Middlefield walks connected to Coleridge, Lowell and Tennyson. At z 1868 the grid narrows to x 397. The last side street on the eastern extension is Tennyson.

The collection area extends from x 466 to 938 and from z 1608 to 1925 in addition to the previous survey. Coleridge crosses the short join at x 466. The city road edges and walks taper into the earlier survey on Cowper, Webster and Middlefield. Their widths at the join are interpolated. Lowell ends at Middlefield. The back buildings and some trees beyond Tennyson are visible across the playable edge.

The [658 Lowell stop](lowell658.md) uses an individual reconstruction. Other buildings in the extension use the city's footprints, estimated elevations and residential details unless separately documented. The street trees use the city inventory and canopy data. On the south side of Lowell five London planes have their bases corrected to the planting strip.

`test/lowellAvenue.mjs` follows the actual player collision paths across the joins and the six junctions at Lowell and Tennyson. It also checks the transition from the sidewalk to the paths and gates at 658. `test/oldPaloAltoGrid.mjs` checks the stepped outline in the printed map, route cache and native guide.

## From El Camino to Staunton Court

The campus boundary turns west at city z 2140, where the approach to El Camino meets city RoadEdge records 2800, 2786, 2787 and 2808. The public walks reach z 2156 so that the garage and upper office entrance at 2051 El Camino fit on the same sidewalk as Oxford. The 4.87 m portal has a 356 mm flare on each side. The Oxford band extends to x −976 behind the gardens on Yale, across the Oxford intersection and past the paired drives north of College, where the wider California Avenue band takes over. This keeps the rear of [College Terrace Centre and the market](calOxford.md) in the same survey as the clock tower. Both the public passage under the building and the service drive run all the way out to Staunton. The city curb follows the drive opening. The apron across it drops to the aisle and meets the reconstructed garage entry.

## College Terrace

Between z 2308 and 2644, the map extends to x −1147. This clears the open stairs, parking aisles and service courts behind the facades on Yale, the gravel path at Cambridge and the Park Williams carports. The two arms of Wellesley now clear the west side of the library and the fenced play yard, including both turns onto the short approach from Cornell. Both planted circles at College and Cambridge remain within the walkable area. South of that strip the public route steps back to x −916 at Grant. The map outline takes the same turn as the walking and cycling limits.

The rendering survey runs 200 m farther west than its old x −953 cut, as far as x −1153 between z 2140 and 2805. It includes both ends of Wellesley and the curved section around the island, plus Williams and the two avenues. The January fit has 587 trees and 160 buildings counted by the centre of the roof bounding box within the strip. Replacing the Stanford edge and the city ground together keeps both sides of the former seam at the same grade. `test/collegeTerrace.mjs` follows the city road centrelines and offsets, then checks both sidewalks on each block of College and California. The collection limits and the walking limits can be adjusted independently.

## From Sheridan to Page Mill

South of Grant the playable edge passes the Ivy Park drive and follows the playing fields to z 2930 between x −916 and −759. The full path past the [Mayfield pitches](calMayfield.md), the bus shelter and the near corner of Page Mill is inside the boundary. The traffic light cycle, lane paint and grade extend beyond the walking area. The opposite side of Page Mill is still scenery.

## Park Boulevard to the station

The southern end of the station aisle is reachable from Grant. The bands share their edge at x −304 and keep the rail side open to z 2706. `test/stationRide.mjs` rides in both directions at 60 and 120 steps a second. `test/oldPaloAltoGrid.mjs` checks the same joins in the grid, map and route planner. The aisle previously ran into the edge of the simulation.

At the east end of Sherman the turning head extends to the apron at 2501 Park. A historical building polygon crossed the modern drive. The twin porticos set the replacement edge. The exact apron slopes and widths are inferred from the curb survey, aerial and [parking court photos](calParkSouth.md).

Regenerate the campus geometry as well as the city if moving their shared boundary. Keep `src/campusBoundary.js`, `geo/southgrid.py` and the player limits in `src/oldPaloAltoBounds.js` consistent. Check the retained roof count on both sides of the change.
