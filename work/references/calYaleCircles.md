# Yale Street at College and Cambridge

The city's [College Terrace traffic calming report, page 3](https://www.cityofpaloalto.org/files/assets/public/agendas-minutes-reports/reports/city-manager-reports-cmrs/year-archive/2012/collegeterrtrafficcalm.pdf#page=3) places the two landscaped traffic circles. TC_ROAD has the curved street axes through the junctions. The original RoadEdge layer omits the central planting and the two rounded lawns that narrow College. The lawns follow a band of raised, bright returns in the 2020 USGS 3DEP survey. The sidewalk runs straight behind each. Six fan ramps follow the tangent and two wing depths of the measured outside corners.

| Junction | Centre along and across the California Avenue frame (m) | Outer radius (m) | Traffic control |
| --- | --- | --- | --- |
| College | −317.724, −200.767 | 3.289 | Both Yale approaches stop |
| Cambridge | −317.045, −100.393 | 2.566 | Cambridge stops at Yale |

These are fitted values. The centre and radius follow the outer contrast between asphalt and concrete returns and the low slope in their height profiles. The inner lip and soil height are estimates. The slightly raised, sloping concrete is traversable. The plants and signs occupy the centre. A turn wheels around the bed on the same surface used for rendering. The double yellow lines fan out around the circles. Their ends follow the paint returns, checked against [Santa Clara County's 2025 orthoimagery](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer).

## Street observations

Visual reference comes from pixelpete's January 10, 2025 Mapillary panoramas. No imagery is distributed with the models.

* [College from the north](https://www.mapillary.com/app/?pKey=4000948420140828&focus=photo&x=.75&y=.387&zoom=.655) shows the branching rosette, the short square arrow marker, the rounded end of the last parking bay and the double yellow line curving away from the island. [The side view](https://www.mapillary.com/app/?pKey=611099141877934&focus=photo&x=.736&y=.427&zoom=.054) shows the river stones inside the kerb.
* [The south approach](https://www.mapillary.com/app/?pKey=1138210074489908&focus=photo&x=.781&y=.399&zoom=.592) shows the supplemental yellow plaque under STOP, the low hydrant, the red edge and the corner pad at 599. [The north sidewalk](https://www.mapillary.com/app/?pKey=1279481676596510&focus=photo&x=.991&y=.502&zoom=.129) has a wooden fence and two verge trees.
* [Cambridge from Yale](https://www.mapillary.com/app/?pKey=505054842593008&focus=photo&x=.752&y=.411&zoom=.442) shows lower planting, an unobstructed view along Yale, and no fourth road arm. [Cambridge stop](https://www.mapillary.com/app/?pKey=1309941140191414&focus=photo&x=.452&y=.53&zoom=.281) shows the cross-street blade and the hydrant. The planting species, fall colours, curb section, plaque lettering and sign sizes are inferred.

Check with `node test/calYaleCircles.mjs`. The test covers mesh intersections, all six ramps, 48 radial approaches to each bed, wheels travelling around each rim, and the through route along Yale. The adjacent buildings and drives are described in [College Avenue](calCollegeWest.md).
