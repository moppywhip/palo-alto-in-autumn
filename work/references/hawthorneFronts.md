# Emerson at Hawthorne

The two sides of the street have different setbacks, entrances and roof heights. The game uses the city footprints, the 2025 county orthophoto and filtered points from the 2020 USGS Santa Clara County 3DEP survey. The Mapillary panoramas by pixelpete below were visual references. No photography, names of residents or raw points are distributed with these models.

## West side

* [206](https://www.mapillary.com/app/?pKey=1058856875851228&focus=photo&x=.978&y=.512&zoom=.52) has a wide overhang with brackets, a small row of lights in the front gable, a partly sheltered bay and the entrance on the right.
* [The neighbouring apartment building](https://www.mapillary.com/app/?pKey=1058856875851228&focus=photo&x=.917&y=.424&zoom=.05) has a continuous upper terrace over two doors and a wide stair. The model includes the dark and teal parasols, white balcony rails and a short dormer above the eaves.
* [220](https://www.mapillary.com/app/?pKey=533601749371929&focus=photo&x=.922&y=.515&zoom=.48) has paired white porch uprights on low piers. The upper front gable sits back over a low hipped porch. The roof turns at a cross wing to the side.

## East side

* At [205](https://www.mapillary.com/app/?pKey=1058856875851228&focus=photo&x=.482&y=.505&zoom=.376) a band of small panes runs across the second floor. The entrance sits off to the left. The recessed part, chimney and planting behind the street tree are estimates. The walk bends to keep the tree clear.
* [213](https://theresolvegroup.co/properties/213emerson) has a canted bay below the crossing gables, paired upstairs sash, scalloped shingles and a series of steps and pickets. [The view from Emerson](https://www.mapillary.com/app/?pKey=1058856875851228&focus=photo&x=.608&y=.486&zoom=.44) also shows the edge of the drive.
* The [historical inventory](https://www.pastheritage.org/inv/invE/225emerson.html) describes the 1893 cottage at 225. [The street view](https://www.mapillary.com/app/?pKey=838922708349834&focus=photo&x=.487&y=.441&zoom=.142) shows a white fence, contrasting trim, a projecting front gable and the porch to the right. The taller roof starts farther back. The fan and scrollwork follow the inventory and the public views. The modern rear volume, colour and decorative profiles are approximate.

## Geometry and checks

With the caches described in [Bryant Street](bryantNorth.md), run `python geo/nearEmerson.py` to rebuild `geo/emersonRoofs.js`. The unit is a metre. The measured frame for each house also anchors its door, stairs, path and street boundary. The model uses the same footprints and roof planes at every viewing distance.

| Front | Filtered roof returns | Median absolute vertical residual | 95th percentile |
| --- | ---: | ---: | ---: |
| 206 | 2,330 | 0.042 m | 0.871 m |
| 210–216 | 3,386 | 0.058 m | 0.179 m |
| 220 | 4,085 | 0.110 m | 2.146 m |
| 205 | 2,372 | 0.085 m | 0.689 m |
| 213 | 2,521 | 0.106 m | 0.664 m |
| 225 | 2,239 | 0.060 m | 1.497 m |

These are in-sample comparisons of the roof planes. The differences at the level changes on 220 and 225 are substantial. Some window positions, sheltered and rear walls, plants and details of the fences are inferred. The steps stop at the exterior of each home.

`node test/hawthorneFronts.mjs` checks the approach width through the gates, mesh and roof integrity and the placement of the windows on the dormer and stepped walls.
