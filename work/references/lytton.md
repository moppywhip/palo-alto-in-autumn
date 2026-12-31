# The south field at El Camino Park

Follow the path outside the rail-side dugout past first base. It rounds the end of the outfield fence into a gravel court. You can sit with Q on either side of the curved seat wall, looking back at the trees or toward the field. The grove walk returns to the Quarry trail. The short paved spur leads to the bus turnaround.

## Evidence and interpretation

* The city report on [El Camino Park](https://www.cityofpaloalto.org/files/assets/public/v/1/agendas-minutes-reports/reports/city-manager-reports-cmrs/year-archive/2013/id-3937.pdf#page=12) locates the south field, the grove, the circulation routes and Lytton. [Sheet ECP 7](https://www.cityofpaloalto.org/files/assets/public/v/1/agendas-minutes-reports/reports/city-manager-reports-cmrs/year-archive/2013/id-3937.pdf#page=17) gives a perspective of the low seat wall, planting, bands and gravel. These are early drawings. The illustration and later aerial differ in particular at the path junction.
* The [architectural review](https://www.paloalto.gov/files/assets/public/v/1/agendas-minutes-reports/agendas-minutes/architectural-review-board/archive-table-layout-2011-and-newer/2013/staff-report-38229.pdf#page=16) describes the visual relationship between the three park buildings. Pages 17 and 18 identify the ground-face block, gray metal roof and insulated translucent panels. The block finish uses the nominal 8 by 16 inch face and a finer grain than the split-face masonry elsewhere in the game.
* The [2020 USGS elevation survey](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) gives the two low wings, the slope of the large roof, the top edges of the field lights and the two main clusters of trees. Ground return intensity helps locate the change between turf, paving and the lower path through the trees. The [2025 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) shows three roof lights, the bend in the wall and the paths that meet the turnaround and the ball field.
* This is an exterior interpretation. Panel divisions, doors, vents, flashings, footing positions, plant species and parts of the trail under the trees are estimates. The game simplifies the gentle grade. The aerial and public drawings are references only.

## Checks

The walk test in `test/lyttonPark.mjs` covers the rail-side path, the fork, the grove and the exit beside the terminal. It checks trunks against the paving and the playing surface. At each of ten seating positions it sits and stands from the approach using the same player controls as the game. The older path from Mitchell along the other side of the diamond has its own tests in `test/macArthurMitchell.mjs`.
