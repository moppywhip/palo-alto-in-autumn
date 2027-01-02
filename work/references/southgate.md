# Southgate, south of Churchill

The downtown export already included building outlines past Churchill. The second survey skipped overlapping outlines, leaving a row of commercial shells in the middle of a residential block. `geo/southgate.py` refits those records in place, preserves their identifiers, and leaves the individually drawn Churchill properties alone. The fitted area runs from the school side to Mariposa. It covers 102 houses and 52 smaller buildings. One former building behind Mariposa has only ground returns and paving in the recent aerial view.

## Streets and yards

The [City of Palo Alto](https://opengis.cityofpaloalto.org/OpenGisData/) supplies the BuildingRoof, RoadEdge and TreeData layers. The street ribbons for Portola, Madrono, Escobita, Castilleja and Mariposa meet the adjoining pavement at the bend by Manzanita. At the old map boundary the five streets used to flare out to 10.84 m. The curb pairs now follow the city edges, about 7.4 to 7.9 m apart. The sidewalk and planting strip widths are estimates. The paths, collision edges and driveway aprons all use the revised curbs.

The [Santa Clara County 2020 survey](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) supplies heights and roof planes. Ground returns help establish the height of a garden above the walk. [County aerial photography from 2026](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2026/ImageServer) provides a second check on roof materials, additions, driveways and pavement. Many small features are occluded. Roof tone and trees within the lots are estimates, and most window and doorway layouts in this area are still inferred.

## Individual street elevations

I used January 2025 street views by **pixelpete** on Mapillary to check these approaches. The game builds the geometry and materials locally. It does not include the photographs.

- [Mariposa north of the bend](https://www.mapillary.com/app/?pKey=1361641685002397&focus=photo) has a deep shadow line under the low front gable. The red door and paired window groups sit behind the painted balustrades. A single rise near the sidewalk precedes the two porch steps.
- [Mariposa at the bend](https://www.mapillary.com/app/?pKey=1367369664431974&focus=photo) has a tapered chimney and a separate arched opening. The wall follows the brick patio and stops on both sides of the steps. The roof over the entrance follows the shallower pitch behind the parapet.
- [Escobita north of the shared driveway](https://www.mapillary.com/app/?pKey=1331926248117537&focus=photo) has two separate flights of steps. The first brings the walk up to the sloped grass banks. The second reaches the porch beneath the small gable. The upper wall continues over the low roof at the entrance.
- [The adjoining house](https://www.mapillary.com/app/?pKey=1341738543861696&focus=photo) has a low front room, a higher band of windows, two small deciduous trees and a hedge. [The shared lane](https://www.mapillary.com/app/?pKey=2184042762025059&focus=photo) has a single dropped curb. At the far end only the recessed bay faces the lane. The door finish and details behind the parked car are inferred.

## Checking an edit

From `work`, run `python3 mac/view.py --front 49862 67012 49936 49897 --plan-only` to draw the street elevations, grades and proposed views on the CPU. Omit `--plan-only` to render at walking height too. Use `node test/southgate.mjs` to check both sides of the bend, all three mesh levels, driveway openings, walking surfaces and stairs. `node test/gardens.mjs` and `node test/aprons.mjs` check the rest of the map.

To refit the map, use the [Seneca rebuild](seneca.md#rebuilding-and-testing) with both the southern survey and Seneca inputs available. The street correction runs before the yards, traffic circle and final driveway alignment. A normal game build reads the fitted map directly.
