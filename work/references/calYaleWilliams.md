# Williams Street at South California Avenue

The side facing College Terrace lies a block west of [the Yale and California junction](calYaleSouthHomes.md). The coordinates below use the same frame, in metres from the centerline of Ash at California. Positive u runs toward the train station along California. Negative v runs toward Cambridge along Williams.

I checked the municipal BuildingRoof and RoadEdge outlines against [USGS 3DEP](https://www.usgs.gov/3d-elevation-program) roof sections, the [county’s 2026 orthophoto](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2026/ImageServer) and street photographs. All the linked approaches in this group are by pixelpete on Mapillary, January 10, 2025. The geometry is hand built. Heights and plan dimensions follow measured sections. The photographs guide the window layout, planting, finishes and street details. The more distant parts of the back yards, the precise garage widths, closed doors and small fittings are estimates.

## North side of California

| Site | Details |
| --- | --- |
| 44349 | The [upper windows and gate](https://www.mapillary.com/app/?pKey=1755520032059490&focus=photo&x=.952&y=.617&zoom=.031) stand above a short line of cedar pickets. The tall paired banks of lights face the street over the smaller projecting gable. The front sill, porch rail, transom and side light have separate profiles. The [corner of the garden](https://www.mapillary.com/app/?pKey=1332835588158478&focus=photo&x=.001&y=.562&zoom=.044) has a narrow border of rushes in front of the magnolia. Laser sections give a 7.24 m ridge and a 3.7 m lower connection to the rear. |
| 44348 | The rear roof is detached, 7.2 m wide with a 6.36 m peak running north. It faces a small paved court at the end of the [left of the two neighboring drives](https://www.mapillary.com/app/?pKey=1755520032059490&focus=photo&x=.067&y=.59&zoom=.132). Vehicle bays here are inferred from the orientation, paving and width. |
| 44347 | Two galleries rise over the stucco garage. The [view across Williams](https://www.mapillary.com/app/?pKey=1262249728365304&focus=photo&x=.483&y=.47&zoom=.063) gives the dark timber rail, projecting air conditioner, single and double garage openings, light hatchback and the separate courtyard wall. The [northern view](https://www.mapillary.com/app/?pKey=963162258481268&focus=photo&x=.574&y=.526&zoom=.112) shows the little basketball backboard on the balcony, the five narrow clipped shrubs and blue bins. The hoop is fixed to the balcony with the rim just over three metres above the driveway. The 7.09 m ridge extends over the upper story, from one end gable to the other. |
| 44346 | Across the street the [dark garage and shutters](https://www.mapillary.com/app/?pKey=1262249728365304&focus=photo&x=.001&y=.546&zoom=.067) project forward of the center entrance and low lawn. The [second approach](https://www.mapillary.com/app/?pKey=963162258481268&focus=photo&x=.001&y=.587&zoom=.032) has a matching wide garage door and cart group. Both ends of the 7.15 m hipped roof extend past the entrance recess. |

The [eastern corner](https://www.mapillary.com/app/?pKey=621483093672440&focus=photo&x=.001&y=.467&zoom=.067) has a yellow hydrant separating the verge tree from the ramp, then a red compact and dark crossover. I spaced the two trees at v −13.4 and −20.1 to follow their positions in the approach. The apparent trunk at v −35.64 was removed to leave the drive and recycling bins clear. The opposite [stop sign and light standard](https://www.mapillary.com/app/?pKey=1262249728365304&focus=photo&x=.803&y=.483&zoom=.438) have separate foundations.

The two narrow aprons at u −375.013 and −371.103 keep the grass wedge between them. Two trees on this line move to the central planting strip at (−372.998, −12.733) and (−372.897, −26.51) to leave both drives usable. The trees are approximations. I placed the parked cars to represent occupied spaces in the photographs and chose compact bodies to keep room for the crossings, hydrant and garage turns.

## Verification

Run `node test/calYaleWilliams.mjs` and `node test/calYaleSouthHomes.mjs` together to cover the two adjoining properties and their shared verge. Both use the same walking, vehicle clearance, driveway slope, pane visibility and coincident face checks.
