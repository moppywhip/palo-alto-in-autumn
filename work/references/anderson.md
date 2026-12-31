# Anderson Collection at Stanford University

The museum at 314 Lomita Drive has a continuous walk from the campus sidewalk, through two moving glass doors, past the reception desk and up the tapering stair. The upper gallery can be walked in either direction around the stair. The lower route passes the Wisch Family Gallery and the Denning Family Resource Center on its way to the doors facing Cantor.

## Building and grounds

* The [Stanford Open Campus Map](https://huggingface.co/datasets/Alexanderyue/stanford-open-campus-map) supplies the irregular outlines, folded precast panels, projecting metal window frames and roof lantern. The game replaces the lower walls, the reflective window fills and the floor and roof caps across the stair and light well. It retains the downturned edges of the cantilever. Includes data from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
* [Ennead’s plans and section, published by Architectural Record](https://www.architecturalrecord.com/articles/7526-anderson-collection-at-stanford-university), and the accompanying Tim Griffith photographs guided the stair, the staggered wings, the bowed ceiling, track lighting and the two deep picture windows. [Stanford’s account of the building](https://anderson.stanford.edu/about/the-building/) describes how the stair and the natural light connect the two levels.
* [Clearstory’s signage and lobby photographs](https://www.clearstorysf.com/projects/stanford-university-anderson-museum) guided the bronze lettering, the blade sign on the walk from Lomita and the view past reception. [Stanford’s visitor guide](https://anderson.stanford.edu/wp-content/uploads/2021/09/anderson_visitorsguide_new_v5.pdf#page=1) and [campus access guide](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=07-110) informed the room names and the positions of the two entrances.
* [Santa Clara County’s 2025 aerial survey](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer), the [2020 USGS 3DEP point cloud](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) and [Degenkolb’s view from the approach](https://degenkolb.com/projects/stanford-university-anderson-collection/) informed the width of the walk, the dark granite seats and the split trunk and spreading crown of the yucca. [The Stanford Daily](https://stanforddaily.com/2026/04/05/the-life-of-a-stanford-tree/) also identifies the tree.

The plans and photographs represent different years. The gallery positions, arch of the ceiling, number of treads, height of each floor, window divisions, individual lights, finishes, furnishings and planting are estimates. The two walking surfaces use the same coordinates as the nearby [Cantor Arts Center](stanford.md#cantor-arts-center). The game uses the central staircase between floors. Elevator doors and the closed service areas are scenery.

## The long afternoon

This fictional exhibition follows a Peninsula autumn from a study of pressed leaves at reception to the sunset painting at the top of the stair and the views of orchards and tide flats around the upper floor. The images, their titles and media, the sculptures, signs, labels, map and printed guide were designed for the game. The exhibition uses no museum artwork or images from the reference photographs.

## Visiting the galleries

Follow the concrete walk from the nameplate on Lomita past the giant yucca. Both glass entrances open automatically. The main stair leads to the upper galleries and the two large window seats. The reading room looks across the side path toward Cantor.

The exhibition brings together 61 original images and eight sculptures. Two readers have their catalogues open to paintings hung upstairs. Press **Q** by an available seat to sit. The two granite benches outside, five oak benches upstairs and pulled-out chairs in the reading room have 37 available places. The model and the game both read [the furniture positions](../geo/stanford/anderson-seats.json). The visitors are fictional.

## Checks

From the checkout root, run the geometry and seating checks with the project Python and Node environments.

```sh
source work/env
cd work
"$PY" test/andersonWalk.py
node test/andersonSeats.mjs
```

The Python test samples the approach from Lomita, the connection toward Cantor, the swing of both pairs of doors at close range and all 42 rises in both directions along three lines. It follows the gallery loop and visits the project and reading rooms. It checks the barriers at the stair, front desk and plinths, the wall behind every image and caption, and the limits of the paving and tree changes. It uses model triangles before campus packaging.

The Node test registers the seats and visitors and verifies that the game offers the correct place from each approach on the correct floor. It isolates seat selection from the native collision mesh.
