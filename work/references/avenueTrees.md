# University Avenue trees

The walk from the underpass at Alma through downtown has 114 individual plane crowns and two southern magnolias in the planted median. The smaller group in Lytton Plaza keeps the planting geometry in [lytton.py](../geo/lytton.py). Three of these use the shorter, divided leaflets of Chinese pistache. The other small trees retain the broad forms already on the map.

## Evidence

* The [city tree inventory](https://opengis.cityofpaloalto.org/OpenGisData/) supplies species, planting type, height classes and stem diameters. The in-game planting pockets follow the curb model. There can be several years and a few metres of disagreement between those records, photographs and the survey.
* [Santa Clara County 2020 3DEP](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) supplies the canopy returns. The [county 2025 aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) was a cross-check on outlines and gaps. Two inventory entries marked OPEN fell in the center of the approach west of High. The earlier game had attached them to opposite curbs. Median samples between 1.2 and 3.6 metres above the road put the likely stems at approximately −114.2 and −108 metres along the University axis. The island, trees, bushes, ground heights and collision geometry now agree.
* Pixelpete's [August](https://www.mapillary.com/app/?pKey=1215541706337232) and [September 2024](https://www.mapillary.com/app/?pKey=1576449093225205) views near the Stanford Theatre, and the [High Street view](https://www.mapillary.com/app/?pKey=402112105928509), informed crown clearance, pale bark and the branches over the curb. The [city's streetscape report](https://www.cityofpaloalto.org/files/assets/public/v/1/public-works/engineering-services/cip-contracts/2023-12-6-palo-alto_university-avenue-streetscape-feasibility-report-final.pdf) and [September 2024 working group presentation](https://www.paloalto.gov/files/assets/public/v/1/public-works/engineering-services/working-group-meeting-presentation-9.10.2024.pdf) include design proposals. We used existing conditions as a guide.

## How it fits

[avenue_trees.py](../geo/avenue_trees.py) gives each return a choice of nearby trees, including specimens outside the selection. Height and estimated spread affect the choice. A lobe across a corner has to be connected to the central crown. Clusters in a 24.8 cm grid give the relative positions and extents of 9,654 groups of shoots. The two magnolias split the canopy in the central island. A small crown near the south sidewalk at x = 283.75 m has a reduced trunk and height to agree with the later planting.

The data support individual crown shape and height. The fork height, branching structure, bark pattern, pruning cuts, state of leaf fall, colors and placement of lights are estimates. Where a public shop facade and a surveyed branch overlap, the renderer bends the branch back to maintain space. This can narrow the silhouette. It doesn't establish today's exact clearance.

[avenueWood.js](../src/avenueWood.js) builds each trunk from its own section, lean and flare. A common skeleton supports three distance levels and the detailed blades. [Orchard.hh](../mac/Orchard.hh) grows four forked shoots at each broadleaf tip, with paired side shoots and individually curved blades folded through their attachment points. That change also applies to broadleaf trees elsewhere in the city. The nearest trees transition a few shoots at a time across 64 steps. At a distance the native renderer uses a view of the corresponding model.

## Rebuilding and testing

The compact [fitted records](../geo/avenueCrowns.js) are part of the game source. Playing and packaging don't require raw survey files. With the normalized local 3DEP tiles from [scan.py](../geo/scan.py) available, run the following from `work`.

```sh
python3 geo/avenue_trees.py
node test/avenueTrees.mjs
node test/circle.mjs
```

The first test checks the three levels, wood-to-shoot contacts, all cable wraps and their bulbs, and the finished map. The second checks both sidewalks and the center island. On an Apple silicon Mac, after staging the current game assets, `test/crown.mm` checks the index ranges and facade clearances and `test/wind.mm` checks the motion vectors with wind active and paused.

## Emerson Street and Lincoln Avenue

[The municipal inventory](https://opengis.cityofpaloalto.org/OpenGisData/) and the corrected curb plan supply the anchor points. The [county lidar report](https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/laz/geoid18/9329/supplemental/312020310_SantaClara_County_CA_2020_LidarReport.pdf) describes leaf-off conditions in the 2020 flight. Returns through the outer crown are useful for the height and sweep of the large branches, but leave gaps underneath. The [2025 aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) helps identify gaps that should remain, particularly near the alley along Lincoln.

[side_street_trees.py](../geo/side_street_trees.py) reads the game's corrected plantings and lets nearby trees, including backyard trees, compete for each return. It keeps the existing planting when the returns are sparse or disagree substantially with its height or extent. In the 81 accepted crowns it fits 5,081 groups to the returns, then grows secondary branches within that footprint. The placement, age, amount of foliage and precise shape of individual limbs are estimates. [Western catalpa](https://trees.stanford.edu/ENCYC/CATbi.htm) shifts toward yellow while the fern pines stay green.

The [records](../geo/sideStreetCrowns.js) include the additional shoots. The game builds the same fork structure for walking, shadows and reflections. Separate texture layers hold their distant silhouettes. The same shape also determines where the breeze lifts loose leaves.

With the local 3DEP tiles prepared in `build/cloud`, regenerate from `work` and run the geometry checks.

```sh
python3 geo/side_street_trees.py
node test/sideStreetTrees.mjs
```

The native `test/canopyTravel.mm` scene at Emerson holds the view and wind still, then changes the distance used to select detail in one-centimetre increments. This isolates abrupt transitions. Camera motion, video compression and wind require a separate visual check.

## Keeping the near leaves in memory

The game keeps each crown’s wood and sprays, the silhouettes used from afar and the shared species meshes. In Cinema the Metal renderer also prepares individual leaves for surveyed specimens within 118 m of the player. A branch comes into the detailed blend at most 57.02 m from its root. Moving a few metres across the 118 m boundary repeatedly keeps the same mesh. At 165 m the renderer releases it. A map jump finishes any visible mesh before drawing the new scene. The worker uses the same bud order, colors and rank boundaries on every visit.

Run `python3 mac/check.py trees --app "/path/to/Palo Alto in Autumn.app"` to compare the vertex colors, indices, blend ranges and groups before and after eviction. It also checks individual shoots near walls and runs the stationary and moving camera tests. The [California Avenue pass](calCambridge.md) adds Birch Street as a fifth view. The app supplies the packaged data, while the native tests compile the renderer from the current checkout.
