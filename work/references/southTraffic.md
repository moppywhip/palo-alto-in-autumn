# Driving past California Avenue

The City of Palo Alto’s TC_ROAD and RoadEdge surveys locate the two carriageways on El Camino Real and the curve on Alma Street beside [California Avenue station](caltrain.md). [Santa Clara County's 2025 orthophotography](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) informed the widths of the medians, turn pockets and the fork at Oregon. The lane fit near California Avenue follows [sheet PD-23 of the Caltrans Route 82 bikeway plans, revised November 18, 2024](https://www.paloalto.gov/files/assets/public/v/1/transportation/projects/el-camino-real-improvements/4j89u-bikeway-cco-pd-plan-11-18-24.pdf#page=46).

## Grant and Sheridan

[The city reports the road work complete](https://www.paloalto.gov/Departments/Transportation/Transportation-Projects/Caltrans-El-Camino-Real-Pavement-Improvements-Project). At Grant the county imagery shows bare asphalt with temporary markers, so the bike lane transitions, shared bus markings, Sheridan ladder and turn arrows follow [the revised Caltrans approach drawing](https://www.paloalto.gov/files/assets/public/v/1/transportation/projects/el-camino-real-improvements/4j89u-bikeway-cco-pd-plan-11-18-24.pdf#page=44). The four corner ramps follow the city's curb chords. Their slopes, the exact sign positions and the length of individual paint bars are estimates. Neither side street carries a pedestrian crossing all the way across El Camino in this model.

The strips and the driving curves share a table of middle-lane positions. The bike lane narrows first on the west side, then again on the east side as the second left-turn lane opens. `node test/calCamino.mjs` checks both directions on foot, stop-post clearances, the marking vertices and the car path through each taper.

## In the game

* One stream of cars in each direction continues the original traffic on each street. El Camino drivers stay in the middle through lane, clear of the turn bays and curbside space for bikes and buses. Cars continue beyond the walking boundary and fade out at the far end of the road.
* Cambridge and California share the game's 36-second signal clock. The driver brakes for amber when there is enough room and otherwise clears the junction. College has a marked crossing. On Alma a visitor in the station underpass can travel beneath a moving car without stopping traffic.
* The south extension adds 16 cars on Alma and 22 on El Camino. Counts, speeds, signal timing and queueing are illustrative. The model keeps the roads level. It omits local turns and lane changes.

## Checks

Run `node test/southTraffic.mjs` with an optional survey JSON path. The expanded map tests a pickup along each lane, queue gaps, red lights, manual bicycle clearance at a stopped car, and 36 guided trips. The [Churchill crossing](caltrain.md) has separate train and driving checks in `test/caltrainChurchill.mjs`.

## Oxford Street and El Camino Real

Oxford jogs at the median. On the west side [the view across the cleaners in January 2025](https://www.mapillary.com/app/?pKey=1536700796993208&focus=photo) shows the timber diverter behind Odori with its yellow reflector. The crossing and green bike lane dashes follow [the west approach](https://www.mapillary.com/app/?pKey=1755088461869265&focus=photo) and [the retail corner](https://www.mapillary.com/app/?pKey=2964153877106067&focus=photo) photographed in October 2025. The January imagery predates the east curb work, so the striping there follows [Caltrans sheet PD-23A](https://www.paloalto.gov/files/assets/public/v/1/transportation/projects/el-camino-real-improvements/4j89u-bikeway-cco-pd-plan-11-18-24.pdf#page=46). Each Oxford crossing follows its own ramps. Neither directs pedestrians through the center island. Sign heights and individual stripe lengths are estimates.

## Cambridge, Grant and Staunton

* [Cambridge Avenue beside Peral Lane](https://www.mapillary.com/app/?pKey=490272467291706&focus=photo) shows the fluorescent crossing sign by the small shop on the south side. The paint follows the stagger between the two curb cuts. Driveway cuts to either side of the paint follow the city’s [curb survey](https://opengis.cityofpaloalto.org/OpenGisData/) and the [county’s 2025 aerial coverage](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer).
* [The beacon at 2555 Park](https://www.mapillary.com/app/?pKey=2394314050902873&focus=photo) has yellow housings above and below the sign and a push button near the bottom of the pole. The lights are shown at rest. The [east approach on Grant](https://www.mapillary.com/app/?pKey=1546945882893551&focus=photo) and [north approach on Park](https://www.mapillary.com/app/?pKey=1785949728631902&focus=photo) supplement the county aerial in the shadow of the office. Bright ground returns from 3DEP locate the two crossings and their shared corner. The new curb extension leaves the old sidewalk in place behind the wider landing. Paint spacing, brightness and the slopes around the corner are estimates.
* The stops on Staunton Court face the through streets at either end. [The garden fence and Oxford stop](https://www.mapillary.com/app/?pKey=614651707643472&focus=photo) establish which side the pole belongs on. The second set of parallel stripes at the south end turns onto College. See the [College Terrace survey](calOxford.md) for the rear drive and courtyard.
* `test/calShermanCrossings.mjs` covers stops, signs, grades and the two short Staunton crossings plus the crossing of College. `test/calZebras.mjs` checks the signs and paint at all three viewing distances, then traverses the Cambridge, Park and Grant ramps in both directions.

The [raised walk on Park](https://www.mapillary.com/app/?pKey=2394314050902873&focus=photo&x=0.072&y=0.386&zoom=0.036) is a short speed table. Median ground returns over the through lanes rise approximately 13 to 15 cm. The model uses a 128 mm lift with 2.145 m approaches and a 3.256 m level section. The section applies to both the mesh and the height at each wheel. Opposing pairs of triangles follow the high intensity returns, with a BUMP warning ahead of the northbound approach.
