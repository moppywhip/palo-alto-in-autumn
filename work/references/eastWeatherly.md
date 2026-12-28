# The Weatherly at University Park, 315 Homer Avenue

City parcel 120-48 and the 30 unit records at this address match the four levels in the [Hugh Cornish listing](https://hughcornish.com/properties/315-homer-avenue-105-palo-alto/). The [August 2025 brochure, pages 2 and 4](https://hughcornish.com/wp-content/uploads/2025/08/cornishh108458bro_315-Homer-Ave_single-pages.pdf#page=2) shows the gate piers, stone path, garden, bridges and balustrades. The related [property sheet](https://hughcornish.com/wp-content/uploads/2025/08/cornishh108459fs_315-Homer-Ave-105_hi-res.pdf#page=2) identifies SummerHill Homes as the builder in 2004, describes a gated approach and confirms secure underground parking. In the game the two courtyard gates and the garage gate stay closed.

The city building outline reaches almost to the edge of the Homer sidewalk and includes parts of the garden aprons. I set the walls behind the projecting balconies. The USGS 3DEP points at about 3.2, 6.3 and 9.35 m and the [2025 county orthophoto](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) informed the rooflines, terraces, screened equipment recesses and projecting eaves. The tall gables rise to 13.5 m above site grade. The footprint now follows the rear wing to the north and stops at the gates on Homer. Only the visible ramp on the east side descends below grade.

## Public photographs

All of the following are street references by pixelpete, viewed on Mapillary.

* January 13, 2025. The [taller middle pair](https://www.mapillary.com/app/?pKey=1293545118543338&focus=photo), [three lights and projecting deck](https://www.mapillary.com/app/?pKey=1050324293877105&focus=photo), [west gate](https://www.mapillary.com/app/?pKey=588655407359783&focus=photo), [Bryant Street roofline](https://www.mapillary.com/app/?pKey=3861982487356640&focus=photo) and [hydrant, valve cluster, hedge and porch](https://www.mapillary.com/app/?pKey=606636248981184&focus=photo).
* January 14, 2025. The [west porch and trellis](https://www.mapillary.com/app/?pKey=4001616063449507&focus=photo), [eastern path, hedge and porch](https://www.mapillary.com/app/?pKey=966733438673989&focus=photo) and [drive descending to the dark garage opening](https://www.mapillary.com/app/?pKey=1731695400958725&focus=photo).
* January 15, 2025. The [Bryant seat and white pergola](https://www.mapillary.com/app/?pKey=1472684983691453&focus=photo) and [southwest corner](https://www.mapillary.com/app/?pKey=992127972732881&focus=photo).
* March 27, 2025. The [steps, ramp, raised beds and disc on the east gate](https://www.mapillary.com/app/?pKey=506793249169619&focus=photo).

I used these as visual guides. The code models the structure, plantings, lanterns and metalwork from geometry. The placement of the garden beds inside the gates, less visible windows and porches along the north side, roof returns, blue garage sign lettering, ramp slope and exact shutter positions are estimates. The game includes the public side of the building. No photographs are embedded.

`test/eastWeatherly.mjs` covers both sidewalks in both directions, the flight on either side of each center handrail, the sloped path to the east gate, both covered benches, the car apron, three paths on the descending ramp and third-person camera clearance. It checks the actual triangles along each route in addition to navigation barriers.
