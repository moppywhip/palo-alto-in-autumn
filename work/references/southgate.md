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

## Escobita gates and gardens

The [city parcel lines](https://opengis.cityofpaloalto.org/OpenGisData/) turn slightly relative to the houses on this block. The side fences use those lines. The front walks and garage sills follow the building footprints. The 2026 aerial view shows the paths from above, including a shorter paved area next to the through lane and the line of foliage between them.

- In [pixelpete’s view of the two pads](https://www.mapillary.com/app/?pKey=1341738543861696&focus=photo), a single low curb serves both. The [oblique view](https://www.mapillary.com/app/?pKey=2184042762025059&focus=photo&x=0.486&y=0.511&zoom=0.76) shows a low planted strip, a taller screen and branches above the parked car. The path past the car turns behind it before reaching the rear garage. The other side of the blue house has an open lawn, a large conifer and a recessed gate.
- [Across the street](https://www.mapillary.com/app/?pKey=1331926248117537&focus=photo&x=0.011&y=0.502&zoom=0.52) the boarded enclosure turns beside an attached garage. Two small trees rise from the mulched bed in front. The garage and its driveway occupy the south end of the building. The concrete flares slightly to meet the sill below the projecting upper room.
- [The next parcel](https://www.mapillary.com/app/?pKey=8945842435493781&focus=photo) still had green construction screens in January 2025. The county’s newer image shows a completed roof and open approach. The game follows the newer layout, with a timber partition along the side of the driveway.

The positions of the gate leaves, hardware, plant species, paint and details hidden behind foliage are estimates. The game keeps the survey tree near the back garage and parks the car far enough forward to walk around its tail. Run `node test/escobita.mjs` from `work` to check both sidewalks, the gates, all four curb openings, the parked cars and the match between the rendered panels and collision geometry at all three drawing distances.

### The brick front and white gable garage

The earlier model treated the entire house as stucco. A street photograph supplied for comparison shows a long brick wall with green board shutters and a perforated panel beside the window. A taller white wing rises behind it. A single white gable garage sits back from the house, with six panes above the door and a narrow iron gate beside it. The pavers flare toward the gate. The white garden wall carries railings and ends at two brick piers. The foliage in front of the wall hides most of the path from the street.

The roof returns locate the change of wall, chimney, garage ridge and inset upper roof. Near the garage the masonry starts about 1.15 m in from the end of the city outline. The house and garage now have separate outlines, roofs and collision geometry. The low garden, raised path, gate and two sets of steps share their heights with the walking surface. The approach is kept clear of generated cars. The path behind the foliage, open angle of the gate, hidden windows, rear finishes and exact planting are estimates. The photograph remains outside the repository and game.

Use `python3 mac/view.py escobita` for the paired approaches, garden and street perspectives. The view called `brick` looks across the garage toward the front wall. For the original wide framing add `--size 1916 718 --fov 32.6 --time 25 --light 1`.

## The three Castilleja gardens

On the east side of Castilleja, three consecutive lots are each 18.29 m wide and 30.48 m deep. The [city parcel survey](https://opengis.cityofpaloalto.org/OpenGisData/) sets the lines between the houses. The 2020 roof survey gives the two gables, their valley and the steep roof over the middle house. The 2026 county aerial view shows where each driveway meets the building. Two January 11, 2025 photographs by **pixelpete** on Mapillary supply the street details.

- [Raised walk and timber gates](https://www.mapillary.com/app/?pKey=1279451133174847&focus=photo) shows the stair at the public sidewalk, grass on the north side and planting between the walk and the paired gate leaves. The steps and raised walk lead into a small recess. One tree whose position came from its canopy now stands on the lawn clear of the walk. The city street trees stay in place.
- The same view shows the clipped hedge, chimney, upper shutters and projecting porch next door. The long front wall faces the double garage. Its driveway narrows to pass between trees at the curb, and the path to the porch turns behind the hedge. The car occupies the south side, as in the newer aerial view.
- [Twin gables and arched gate](https://www.mapillary.com/app/?pKey=1678617489369136&focus=photo&x=0.5&y=0.51&zoom=0) shows the shuttered bay, small vents, low white wall and lawn. The walk turns off the driveway to the garden gate. A separate wooden gate stands farther back on the lane beside the car.

The heights of the gates and steps, planting varieties, small roof projections, parked vehicles and details hidden by the trees are estimates. No photographs are bundled. From `work`, run `node test/castillejaSouth.mjs` to check both directions on the sidewalk and bike route, all three ramp openings, paths to the doors and gates, and contact between the cars and paving. The test also checks the rendered boards against collision at all three drawing distances.

## The Manzanita walk between Castilleja and Mariposa

The [OpenStreetMap footway](https://www.openstreetmap.org/way/83231969) identifies the through connection east of Manzanita. The [city parcel lines](https://opengis.cityofpaloalto.org/OpenGisData/) leave a 3.05 m strip between two pairs of 30.48 m lots. The county imagery and height survey above locate the paved approaches and the changes between clipped hedges and timber screens. The concrete narrows and bends near the two large trunks in the eastern half. The paved width, slight bends and sections obscured by leaves are estimates. Both ends meet the sidewalks. The verge and curb remain intact opposite the path.

- [The Castilleja entrance](https://www.mapillary.com/app/?pKey=955111639386480&focus=photo), photographed by pixelpete on January 11, 2025, shows the lantern, post and two different front gardens. The north house has a small arched entrance, shed dormer, brick chimney and open pergola. The driveway passes the opposite end of the gable. [The earlier listing](https://www.redfin.com/CA/Palo-Alto/1521-Castilleja-Ave-94306/home/592372) mentions a garage. Dense canopy hides the far end of the lane, and the city survey gives no separate garage footprint, so the game leaves that lane open.
- The same view shows the tiled porch, pale columns, ironwork, shuttered upper window and clipped shrubs on the south side. Its driveway passes the narrow evergreens to the garage at the back of the lot. A [2015 permit report](https://www.paloaltoonline.com/real-estate/2015/08/14/building-permits-in-palo-alto-4/) describes the two-storey house and garage. The game shows the iron gate closed. Its dimensions, the stair heights and details behind the trees are estimates.
- [The Mariposa view](https://www.mapillary.com/app/?pKey=1361641685002397&focus=photo&x=0.74&y=0.51&zoom=0.97), also by pixelpete on January 11, 2025, gives a partial view of the low pale fence and planting. The [2025 listing](https://www.redfin.com/CA/Palo-Alto/1520-Mariposa-Ave-94306/home/1507030) and [second listing view](https://www.zillow.com/homedetails/1520-Mariposa-Ave-Palo-Alto-CA-94306/19497422_zpid/) inform the timber deck, brick approach, white trim and mulched beds. The game fits the upper windows to the surveyed gable. Their spacing, the doorway position and details under the canopy are inferred.

No reference photographs are bundled with this walk. From `work`, run `node test/manzanitaWalk.mjs` to check both directions along the passage, the two sidewalks, all three drives and porch approaches. It also compares the visible paving, gates and screens with the walkable surfaces and barriers across all three mesh levels.

## Checking an edit

From `work`, run `python3 mac/view.py --front 49862 67012 49936 49897 --plan-only` to draw the street elevations, grades and proposed views on the CPU. Omit `--plan-only` to render at walking height too. Use `node test/southgate.mjs` to check both sides of the bend, all three mesh levels, driveway openings, walking surfaces and stairs. `node test/gardens.mjs` and `node test/aprons.mjs` check the rest of the map.

To refit the map, use the [Seneca rebuild](seneca.md#rebuilding-and-testing) with both the southern survey and Seneca inputs available. The street correction runs before the yards, traffic circle and final driveway alignment. A normal game build reads the fitted map directly.
