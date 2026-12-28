# Cowper between Lincoln and Kingsley

Walk down Cowper from Lincoln. The steep roof belongs to the sanctuary. Left of the tall glass entrance, a path leads to a pair of low wood and brick seats by the office. Press **Q** at a bench to sit. Continue beneath the canopy to the paved court or turn back toward the entrance to the smaller chapel. A separate drive on Kingsley leads past two brick piers toward the half-timbered house and the hall.

## Two gables on Cowper

The [church plan](https://fpcpaloalto.org/wp-content/uploads/2012/09/Church-Map.pdf) distinguishes walls, covered passages and garden beds within the outline of the roof. The game has separate collision boundaries for the sanctuary, offices, classrooms, fellowship hall, lounge, chapel, service wings and columns. You can walk around the buildings and into the courtyard. Doors to these buildings are closed.

The [PAST patio and side photographs](https://www.pastheritage.org/houses/cHouses/Cowper1140.html) show the braces at the glass wall, the chapel’s irregular transoms, the office roof vent and the brick ends of the benches. A [January 2025 view from Cowper](https://www.mapillary.com/app/?pKey=589515373790641&focus=photo&x=0.009&y=0.536&zoom=0) helps place the banners and the broad walk. An [oblique view](https://www.mapillary.com/app/?pKey=2042612962918945&focus=photo&x=0.037&y=0.545&zoom=0) and the [church’s campus page](https://fpcpaloalto.org/locations/our-campus/) show the low sign and the planting by the street. The banner type, details of the sign, windows facing the inner court, individual plants and the exact length of the short seat are interpretations.

## Facing Kingsley

[Westminster House at 457 Kingsley](https://www.pastheritage.org/inv/invK/Kingsley457.html) has a curved shingle canopy, leaded sidelights, a projecting gable, a long shed dormer and two brick chimneys. The steps and raised side ramp are exterior details. The [view between the brick piers](https://www.mapillary.com/app/?pKey=535343736194294&focus=photo&x=0.489&y=0.51&zoom=0) shows the smaller detached Youth House on the other side of the drive. The pale window trim, flat roof and group of three bins can be seen from Kingsley. The back and side openings are estimates. Parking spaces and the three driveway cuts follow the [county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer). The cars and their positions can vary in real life.

The model uses the city survey with [Santa Clara County 2020 3DEP measurements](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) relative to local grade. The main ridge rises about 14.1 m, the large crossing about 11.2 m and the little crossing about 7 m. A separate peak over the chapel reaches about 10.2 m. The house has an 11 m ridge with chimney caps reaching almost 13 m. Heights and breaks in the crowns also help locate the trees in the courtyard. The game includes original geometry. Reference imagery and survey point clouds stay outside the build.

## Checks

Run `node test/cowper1140.mjs` and `node test/benches.mjs` from `work`. They exercise the walks, parking, three levels of building detail, seat selection from multiple distances and standing up. [The face test](../test/sharedFaces.js) compares axis-aligned triangles at equal depth, including around the dormer and the bronze window bars. It also checks that the paving polygons on this block meet without overlap. It does not cover inclined surfaces or other parts of town.

