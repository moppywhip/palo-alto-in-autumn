# 270 Grant and the south side of Sherman

The [Santa Clara County Superior Court](https://santaclara.courts.ca.gov/location/palo-alto-courthouse) and [Ravenswood Family Health Network](https://ravenswoodfhn.org/contact-us/) list separate public services at 270 Grant Avenue. From Sherman the building presents a four-storey wall, a glazed strip and a small clinic sign over a stair and a returning ramp. From Grant the curved drop-off canopy frames a different approach. Only the exterior and public streetscape are drawn.

## Geometry

I aligned the city building footprint to the [county’s 2025 aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) and compared the classified roof points in the [2020 USGS 3DEP survey](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json). Both main wings are set out at roughly 44.88 degrees to the California Avenue frame. The broad roof levels are about 17.4 and 18.8 metres above grade. The smaller upper box reaches 21.4 metres. The eastern connector and annex are much lower at 2.6 and 5.3 metres. The two canopies above the stair have separate roof heights around 3.6 and 5.2 metres.

[The clinic frontage](https://www.mapillary.com/app/?pKey=1142632934224217&focus=photo&x=0.521&y=0.398&zoom=0.151) and [the corner nearest Birch](https://www.mapillary.com/app/?pKey=1550159645675148&focus=photo&x=0.518&y=0.451) show the alternating concrete relief, narrow window bands and vertical dividers. The [March 2025 closer view](https://www.mapillary.com/app/?pKey=1142632934224217&focus=photo&x=0.557&y=0.494&zoom=0.327) guided the MayView panel, rails, doors and recessed planting. The small lettering and finish colours are interpretations.

[The blank end wall](https://www.mapillary.com/app/?pKey=459671007195457&focus=photo&x=0.002&y=0.431&zoom=0.132), [drop-off canopy](https://www.mapillary.com/app/?pKey=591371770172562&focus=photo&x=0.002&y=0.454&zoom=0.136), [approach from Grant](https://www.mapillary.com/app/?pKey=1295287891780838&focus=photo&x=0.441&y=0.378&zoom=0.093) and [eastern return](https://www.mapillary.com/app/?pKey=1641081220179876) are January 2025 views. A short flight reaches the raised public door under the canopies. The stair rises, rail spacing, glazing and curved fascia lettering were estimated from those views.

## Public walks and parking

The [Grant hedge and conifers](https://www.mapillary.com/app/?pKey=1131697811998867&focus=photo&x=0.372&y=0.471) and [east parking aisle](https://www.mapillary.com/app/?pKey=484688788001606&focus=photo&x=0.361&y=0.478) show permit signs, the red screen, painted access aisles and planted edges. Tree trunks already in the survey were kept. The ten additional points in `geo/calBirchTrees.json` represent likely stems inferred from overlapping crowns, pines visible from Birch, smaller trees by the Grant walk and planting in the lots. Heights, stem diameters and autumn colours are estimates.

The surface lots follow the aerial’s mixed angled, parallel and head-in rows. Occupancy, temporary signs and vehicle colours vary in real life. All five driveway cuts connect to the sidewalk. `test/calBirchGrant.mjs` checks walking in both directions, the clinic ramp, stair landings and doorway sight lines. It checks tire elevations and scans all three levels of detail for duplicate and coplanar triangles.
