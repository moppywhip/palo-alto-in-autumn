# Paly’s Tower Building

The game connects the lawn, a cross hall, the Tower Learning Center and the quad. The main doors and both interior routes work in first and third person. The other doors and the small balcony above the reading room are scenery.

## Evidence for the model

* The city roof polygon (59414) and 2020 USGS Santa Clara County 3DEP returns give the position and outline. In campus coordinates, the two roof slopes over the old library intersect at about 12.5 m above grade, nearly 14 m north of the origin. The exterior is registered to this ridge. The eave and end wall are estimated from separate sections through the point cloud.
* [Alumni photos and school history](https://www.palyalumni.net/class_index.cfm) show the gable facing the drive, the shape of the tall arched window, the parking plate on the pole, the quad entrance, the woodwork, and the stained glass. The tree beside the end window is positioned using the taller returns north of the gable. The understory has a separate clipped hedge.
* [The architect’s photographs of the restoration](https://hed.co/projects/palo-alto-high-school-tower/) informed the corridor lighting and green floor, the repeated transoms, the suspended lamps, the bracketed trusses, and the arrangement of the counter and reading areas. The [district construction update](https://www.pausd.org/about-us/school-construction/sc/~board/f/post/palo-alto-high-school-tower-building-renovation-construction-phase-112023) gives another view under the high roof.
* [The Paly Voice](https://palyvoice.com/177007/news/new-tower-building-provides-more-space-new-features/) describes the building’s reopening and the use of the former library.

## Interpretation

The hall length, the turns between the doors, the counter, furniture, and decorative details are estimated for the game. The public rooms share a level floor. Panels and two-sided medallions were drawn for this scene. Notices, yearbook art, people and activity are fictional. No photographs, yearbook scans, personal records or student names are embedded. The route is intended for exploration in the game.

Run `node test/towerLearning.mjs` from `work/` to check the doors, study and exit routes. The test samples the floor at 12.5 cm intervals, follows routes through the aisles, and checks camera clearance in both directions.

