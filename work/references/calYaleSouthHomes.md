# Homes on the west side of Yale and the north side of South California

This block continues the [Yale approach to California](calYaleSouth.md). Coordinates are metres in the Ash and California frame, with the first axis pointing along California toward the train station. The house numbers in the table are municipal building IDs, including separate garage and rear-house footprints.

The surveyed roof outlines set the orientation and position of each house. I took sections through the 2020 [USGS 3DEP](https://www.usgs.gov/3d-elevation-program) points and checked the result against [Santa Clara County’s 2026 aerial coverage](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2026/ImageServer). The links below go to street photographs taken by pixelpete on January 10, 2025, on Mapillary. All geometry is built locally.

## From Cambridge toward the corner

| Site | Details from the public approaches |
| --- | --- |
| 44358 and 59066 | The [cream cross gable](https://www.mapillary.com/app/?pKey=1079275553949435&focus=photo&x=0.501&y=0.454&zoom=0.083) sits over a tall sash. Its [lower wing](https://www.mapillary.com/app/?pKey=1385969759448898&focus=photo&x=0.501&y=0.465&zoom=0.084) has a long enclosed window, set back from a five-step landing. The side lane follows the pickets past a pair of carts to a small court. The rear house has two distinct ridges at about 6.6 and 3.8 m. |
| 66444 and 66443 | The [east projection](https://www.mapillary.com/app/?pKey=1385969759448898&focus=photo&x=0.501&y=0.465&zoom=0.084) has paired dark windows, a deep light soffit, a lower roof over the side entry and a narrow entrance at the right of the hedge. The [view back along the frontage](https://www.mapillary.com/app/?pKey=602659099076685&focus=photo&x=0.501&y=0.454&zoom=0.083) gives the red timber screen, the utility drop, and a dark sedan. The light hawthorn canopy on the east side of the hedge is fitted to the narrow sapling visible in these photographs. The older laser scan predates these houses. I fitted the new roof volumes and small trellis to the city outlines, current aerial shadows and the appearance from Yale. |
| 44356 | The [two-storey bay](https://www.mapillary.com/app/?pKey=948727670187630&focus=photo&x=0.501&y=0.454&zoom=0.083) sits between a narrow recessed porch and the white vehicle in the garage drive. The main ridge is about 7.6 m up. The lower side garage is under 3 m tall. The street frontage has short white pickets, including an opening for the steps. |
| 44357 | The [corner on Yale](https://www.mapillary.com/app/?pKey=4140354166220357&focus=photo&x=0.501&y=0.454&zoom=0.083) has tall sash windows over a raised foundation, a short hedge and a chimney near the east slope of the roof. The [view from California](https://www.mapillary.com/app/?pKey=1127139339046206&focus=photo&x=0.874&y=0.461&zoom=0.12) gives the front gable above paired windows, the adjacent low veranda, stair rails, pickets returning along both streets and a curb drain. |

## Walking west along California

| Site | Details from the public approaches |
| --- | --- |
| 44354 and 44355 | The [front and driveway](https://www.mapillary.com/app/?pKey=580401741812939&focus=photo&x=0.001&y=0.455&zoom=0.079) show the cream gable with a blue verge, the suspended lantern, brick flue, white boarded gate and cart visible beyond it. The steeper main roof reaches roughly 5.4 m. The little garage at the end of the drive has its own 3.3 m gable. The east gate leaf is turned inward in the game to make the walk to the garage possible. |
| 44353 | The [view back along California](https://www.mapillary.com/app/?pKey=1755520032059490&focus=photo&x=.067&y=.590&zoom=.132) resolves the white porch, upper gable, low fence and light gray exterior to the east of a pair of narrow driveway openings. The taller house with the red pickets across the two openings is [44349](calYaleWilliams.md). The laser sections show a shallow loft, then a low connecting roof, then a much taller wing. The ridge there runs across the lot, about 6.5 m above ground. |

The [25 mph plate](https://www.mapillary.com/app/?pKey=9320788254650654&focus=photo&x=0.001&y=0.477&zoom=0.095) is strapped to the silver streetlight near (−356.75, −7.48). The sign and the large hedge behind it are both visible from the street. I estimated the top of the lamp from the adjacent poles. The small plate at the drain faces away from the camera, so I left its wording off.

Ground returns along the north curb showed a change in reflectivity about 1.52 m behind the curb and another near 2.97 m. The new walk runs behind the four verge trees nearest Yale, with the plate pole and trunks clear of the walking line. The tree positions were adjusted to the visible strip at (−329.11, −7.64), (−340.35, −7.83), (−349.99, −7.78) and (−353.18, −7.82). Their species and canopy shapes are approximations. The five driveway crossings use measured curb locations and separate grades at their upper edges.

I estimated the surfaces and openings hidden by trees and fences, especially the private rear elevations, small court details, gates, gardens, wiring and garage doors. Parked vehicles represent occupied spaces in the street photographs or the county image. House and garage doors stay closed.

## Checks

`test/calYaleSouthHomes.mjs` checks all nine site IDs, four driveway slopes, five vehicles and five landing heights. It walks both directions from Cambridge around the corner, through the driveways, across the gate threshold, up the front stairs and along the curb. It checks the public sidewalk surface behind the trees, collision at the poles, rail and gate leaves, and overlapping faces at every detail level. It also checks that the nearby walls leave the window glass visible. `test/calYaleSouth.mjs` checks the adjoining street crossings and cycle lanes. `test/calYaleMesh.mjs` covers all 27 sites in this group.
