# 400 Mitchell Lane and the existing trail

The east face of the former American Red Cross office is visible across Mitchell Lane from the transit island. The model follows the city photograph under the canopy of wires in the [January 9, 2025 Palo Alto Online report](<https://www.paloaltoonline.com/stanford-university/2025/01/09/red-cross-building-eyed-for-green-school/>) and [January 17 print edition, page 11](<https://www.paloaltoonline.com/wp-content/uploads/2025/01/2025_01_17.paw_.section1.pdf#page=11>). These show a low, pale single-story office. The glazed wall has twelve lights on each side of the entry, horizontal dividers, white jambs and a modest extension of the eave over the recessed doors. The dry lawn, planting strip, pale poles at the walk, front path and roadside posts follow the same view.

The [July 30, 2025 planning commission coverage](https://paloaltocivic.com/news/planning-transportation-commission-july-30-2025-596e326479776a50643451) describes proposed reuse by Stanford. It does not establish the exact current signs or an opening date. The model identifies the address with its street number. The entrance is closed. No old or proposed tenant name is on the facade.

I checked the city footprint 51476 against [local 3DEP data](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) and the [county’s 2025 aerial](<https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer/exportImage?bbox=-13599644.472661188%2C4501027.1175855305%2C-13599393.833119648%2C4501266.955462235&bboxSR=3857&imageSR=3857&size=3383%2C3237&format=jpg&compressionQuality=94&f=image>). Returns at the eaves cluster just above three meters. The central opening in the roof contains two trees, a short deeper wing projects at the northwest and an equipment screen stands above that wing. The county view also shows an offset pedestrian walk, a driveway and a small splayed parking row behind the building. The former western projection in the footprint has no corresponding roof in the scan. The side and rear glazing, glazing finishes and shade positions, service doors, hardware, exact roof equipment, wire catenaries, pavement markings, parking signs and cars are approximations.

The [March 2024 parks commission packet, page 6](https://www.cityofpaloalto.org/files/assets/public/v/1/agendas-minutes-reports/agendas-minutes/parks-and-recreation-commission/agendas-minutes/2024-agendas-and-minutes/03/quarry-road-transit-center-project-staff-report-to-prc-03.26.24.pdf#page=6) maps the existing connections. I followed the dark paving in the ground returns through the trees to the west-side path at Quarry Road. It meets the existing El Camino Real sidewalk beside the park. The sidewalk line and ground survey diverge around the bends. I tapered the asphalt onto the existing game walk, moved one bench and a few inferred tree trunks off the paving and placed the poles clear of the travel line. The [proposed bus extension](https://www.paloalto.gov/Departments/Transportation/Transportation-Projects/Quarry-Road-Transit-Connection-at-El-Camino-Park) is outside this layout.

Run `node test/macArthurMitchell.mjs` from `work`. It checks surface outlines, the building profile, stalls and parked vehicle footprints, the front and rear approaches, the transfer aisle into the path, guide routes, three levels of detail and the third-person camera in both directions.

| View | x | z | yaw | pitch |
| --- | ---: | ---: | ---: | ---: |
| Window band across Mitchell Lane | -267.006 | -156.728 | -3.121 | .069 |
| Office entry | -280.311 | -156.356 | -3.122 | .014 |
| Sidewalk | -278.752 | -139.892 | -1.864 | -.126 |
| Rear parking | -302.874 | -191.329 | 1.236 | .021 |
| South end of trail | -274.953 | -211.690 | -2.579 | .029 |
| Toward the park | -319.422 | -285.718 | -1.299 | -.106 |
