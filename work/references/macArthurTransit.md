# Palo Alto Transit Center

The island, bus loop, return curb and three open shelters occupy the ground between Mitchell Lane and the west side of the railway. The model uses a recent service snapshot. Signs are there to identify the place, operators and principal routes. They offer no real-time information. The four parked vehicles are scenery with closed boarding positions.

## Site

The city footprints numbered 64434, 64435 and 64436 locate the shelters. I used local [USGS 3DEP returns](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) to check the roof runs, cross section of the vault, posts, driveway and locations of the palm trees. The vaults have five, four and five twenty-foot modules, with two open intervals at the palm clusters. I used the [county’s 2025 orthoimage](<https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer/exportImage?bbox=-13599644.472661188%2C4501027.1175855305%2C-13599393.833119648%2C4501266.955462235&bboxSR=3857&imageSR=3857&size=3383%2C3237&format=jpg&compressionQuality=94&f=image>) to follow both long sawtooth edges, the tight far end and the markings at the lower approach. I aligned the photo against the ground returns. Overhang and photo displacement around vehicles and trees limit precision to a few meters in places.

I checked the color, rib profiles and furniture against the [August 15, 2025 Palo Alto Weekly](<https://www.paloaltoonline.com/wp-content/uploads/2025/08/2025_08_15.paw_.section1.pdf#page=23>) and the [Bothman site development portfolio](<https://www.bothman.com/wp-content/uploads/2023/10/2020-Oct_Site_Dev_and_Heavy_Eng.pdf#page=7>). A photo in the [November 2015 Menlo Park council packet](<https://www.menlopark.gov/files/sharedassets/public/v/1/agendas-and-minutes/city-council/2015-meetings/agendas/20151117-cc-agenda-packet.pdf#page=53>) also shows the earlier layout. The paired steel supports, curved ties, hanging light fixtures, planting and sign boxes are original geometry. The exact hardware, seating, people, waiting positions, planting, lamp spacing and small paving details are interpretive. The old regional stop point falls in the center of the walkway. The ten numbered boarding positions replace its automatic single pole. The one automatic bicycle rack in the bus lane is moved to the adjacent sidewalk.

## Service and vehicles

* I used the [511 station map](https://511.org/media/533/show) for bay order, destinations and connections to the rail platforms, and the [VTA schedule feed](https://gtfs.vta.org/gtfs_vta.zip), revision 2026-12-22 covering October 26, 2026 to January 10, 2027, for stop identifiers and locations. The modeled poles sit on the island, inset from the curb to keep the doors and transverse paths clear. Bay 10 in particular has a VTA service coordinate near the end of the bus lane. Its modeled marker is north of the crossing.
* The east and west faces list selected services from the [SamTrans route directory](https://www.samtrans.com/schedulesmaps), including [281](https://www.samtrans.com/routes/281), [ECR](https://www.samtrans.com/route-ecr), [296 OWL](https://www.samtrans.com/routes/296-OWL) and [397](https://www.samtrans.com/routes/397). The shuttle markers draw from [Stanford’s S](https://transportation.stanford.edu/marguerite/s), [RP](https://transportation.stanford.edu/marguerite/rp) and [SE](https://transportation.stanford.edu/marguerite/se) information and the [Dumbarton Express stop list](https://dumbartonexpress.com/list-of-db-and-db1-stops/). Individual services can move bays or vary by direction and time. No invented route fills the central information marker.
* Coach proportions, articulation, colors, front glass, headlamps and lettering use the [VTA FY18 photo](<https://www.vta.org/sites/default/files/2019-08/cwc_comprehensive-annual-report_fy18_6.pdf#page=29>), [SamTrans articulated fleet photo](<https://www.samtrans.com/blog/2019/07/samtrans-receives-new-articulated-buses>), [Marguerite anniversary story](<https://transportation.stanford.edu/news/happy-50th-anniversary-marguerite-shuttle>) and [Stanford Transportation gallery](https://transportation.stanford.edu/getting-stanford/marguerite) as visual references. Bodies, interiors, wheels, bellows, lettering and display boards are original approximations. The model does not identify particular fleet numbers or claim that all four coach types wait here simultaneously. The X and P headsigns are also available for the University Circle vehicles. No images, operator maps or schedule files are embedded in these assets.

## Checks

From `work`, run `node test/macArthurTransit.mjs`. It exercises the connected island paths, both outer sidewalks, the turning loop, the parked coach door clearances and the walk from each bay toward three destinations. It checks seating, passengers, all six vehicle meshes in three detail tiers, axle coordinates, generated sign keys and the third-person camera through the open shelters and across the bus lanes.

| View | x | z | yaw | pitch |
| --- | ---: | ---: | ---: | ---: |
| Approach from depot | -252.007 | -126.940 | -1.541 | .078 |
| Southern vault | -250.774 | -156.120 | -1.407 | .158 |
| Rapid at Bay 10 | -243.517 | -140.571 | -1.512 | .017 |
| ECR | -248.063 | -162.318 | -1.137 | -.028 |
| Northern shuttle | -248.119 | -217.433 | -.182 | .076 |
| North end | -254.070 | -249.421 | 2.223 | .021 |
