# Ramona at Addison and Lane D West

The [City of Palo Alto’s Professorville design guidelines, Appendix B](https://www.paloalto.gov/files/assets/public/v/1/planning-amp-development-services/current-planning/final-professorville-design-guidelines-11-3-2016.pdf#page=153) place both buildings on parcel 120-29-028. The Craftsman bungalow at 1000 Ramona is city building 50566. The two flats at 1004 and 1006 share the smaller, taller building 50565 at the lane. The [National Register nomination, continuation sheet entries 61 and 63](https://www.cityofpaloalto.org/files/assets/public/v/1/planning-amp-development-services/historic-preservation/professorville-historic-district-nr-nomination.pdf#page=6) describes the bungalow’s shingles, carved beam ends and altered porch, and the simple two-storey clapboard building behind it. Construction dates vary between the nomination, the city inventory and [PAST’s index](https://www.pastheritage.com/HousePixLists/PixListR.html). This model depicts recent exteriors.

## Photos and street access

[Action Properties’ exterior photos of 1006 Ramona, listed in 2025](https://www.zumper.com/address/1006-ramona-st-palo-alto-ca-94301-usa) show both entrances facing the inner brick court. Photos 1 and 10 guide the pale lap siding, corner windows, top lights, short roof and posts at 1004, raised brick bed, exposed conduit, the recessed six-panel studio door with vertical numerals and letter box, and planters at the step. The [1004 rental information](https://www.apartments.com/1004-ramona-st-palo-alto-ca/wny0z9l/) identifies the upstairs flat. Photo 11 shows the garden path from Ramona, the two numbers on a tilted stake, a picket screen around three carts, low ground cover, trunks and a glimpse of the bungalow’s south elevation. The original photographs remain with their publishers. Only authored geometry and materials appear in the game.

A narrow path passes the projecting room at 1006 and continues to the lane. The open concrete apron occupies the west edge of the parcel from z 724.60 to 733.46. The [property listing for 1000 Ramona](https://www.trulia.com/home/1000-ramona-st-palo-alto-ca-94301-19495608) mentions a garage. The scan shows a flat approach, a short vehicle-height cluster and a projecting upper eave. I could not verify the garage elevation from a street-level photograph. The paired sectional doors, recess depth, glazing, side equipment and downpipes are interpretations. The hidden window spacing, bungalow porch details, exact colors, planting and parts of the return fences also remain approximate.

## Survey and checks

The [2025 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer/exportImage?bbox=-13598498.37358933%2C4500624.844984914%2C-13598202.420379402%2C4500941.605428765&bboxSR=3857&imageSR=3857&size=3050%2C3265&format=jpg&compressionQuality=94&f=image) and [USGS Santa Clara County 3DEP survey](https://portal.opentopography.org/usgsDataset?dsid=CA_SantaClaraCounty_2020) locate the roof intersections, changes in eave level, front dormer, minor sheds, tall crowns and the garden border along Addison. The model separates the two high canopy peaks over the back garden. The path bends around the existing maple near the court.

| Building | Surveyed roof samples | Median absolute height difference | 80th percentile |
| --- | ---: | ---: | ---: |
| 1000 Ramona | 3,568 | 0.032 m | 0.071 m |
| 1004–1006 Ramona | 1,205 | 0.045 m | 0.114 m |

These figures compare the highest roof triangle at each class 6 return with that return’s normalized height. They use the same observations as the roof fit. Errors can be larger near overlapped eaves and under foliage. The comparison measures the main roof surfaces and includes the modeled dormer and smaller porch roofs. It does not establish the accuracy of the doors or windows.

Run `node test/ramonaCorner.mjs` to check both houses at three detail levels, the separate entries, apron, sidewalk and path around the studio. The test checks the surface underfoot against the rendered paving and probes the offset between the garage doors and the wall above.
