# 275 Hawthorne at Bryant

Follow the walk through the green arbor. It climbs six open steps to a terrace, passes an entry buzzer and descends under a low roof. On the left is the long garden walk to Bryant. On the right are the clubhouse and pool. The narrower stair on Hawthorne also leads into the court.

## What informed the model

* The [property listing](https://www.apartments.com/hawthorne-apartments-palo-alto-ca/vw775hg/) and [Stanford housing sheet](https://rde.stanford.edu/sites/default/files/Housing/PDF/Hawthorne%20Property%20Info%20Sheet%20-%20FINAL-10.25.21_0.pdf) document the apartments and shared facilities.
* Street photographs by pixelpete on Mapillary show the [main stair](https://www.mapillary.com/app/?pKey=877136997268838&focus=photo&x=.502&y=.455&zoom=.31), [hydrant and green post](https://www.mapillary.com/app/?pKey=520734450362413&focus=photo&x=.494&y=.45&zoom=.35) and the [second entrance](https://www.mapillary.com/app/?pKey=1034567744637533&focus=photo&x=.537&y=.463&zoom=.35). At Bryant the [outer stair](https://www.mapillary.com/app/?pKey=1732035210948255&focus=photo&x=.544&y=.441&zoom=.201) and [the driveway looking west](https://www.mapillary.com/app/?pKey=1181520319737882&focus=photo&x=.502&y=.478&zoom=.201) show the gable, wood screens and open bay under the last two floors.
* City building outlines 57439, 57507, 57441 and 57505 locate the four rows, 57506 the small clubhouse. County aerial imagery from 2025 shows the court, deck, spa, position of the trees and two rows of parking. The 2020 USGS 3DEP returns separate the roof planes. The west and south wings have a step between pitches, the other two have conventional gables.
* We modeled the observable features. The inner windows, planting, furnishings, division of the balconies, individual treads and signs are interpretations. Apartments are closed. The game includes no street photos, private names or access codes.

## Walking and rendering

The driveway on Bryant has a lowered curb. The game keeps the runs between buildings open below overhead bridges and uses the stair dimensions for both drawing and walking. Close to the arbor there are additional low boughs extending from the measured conifers, with clearance for the walk. Shading integrates the grooves in the siding and the board screens over the width of a pixel.

Run `node test/hawthorne275.mjs` in `work` for all five outlines, the two stair routes, garden, lot and exterior stair. The test checks which surface is uppermost underfoot on the path and over the two basins, including a check for pavement covering the water.
