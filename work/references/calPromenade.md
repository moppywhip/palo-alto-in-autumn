# California Avenue streetscape

[The city's car-free streets page](https://www.paloalto.gov/Departments/Transportation/Transportation-Projects/Car-Free-Streets-Cal-Ave.-Ramona-Street) describes the pedestrian area from El Camino Real to Birch. The block east of Birch keeps moving traffic and parked cars. Access from the Caltrain plaza leads uphill through this block. The model represents the treatment installed in 2025. Subsequent design studies are excluded.

## Crossings and entrances

Dimensions and counts follow [pages 14–15 of the February 2025 project description](https://www.paloalto.gov/files/assets/public/v/1/city-manager/car-free-streets/car-free-ca-and-ramona-eir-addendum-02-2025.pdf#page=14) and the [August installation photograph](https://www.paloaltoonline.com/wp-content/uploads/2025/08/2025_08_15.paw_.section1.pdf#page=6). Positions use metres along California Avenue, with the intersection of Ash and California at zero. The city road edges give the local bearing and curb returns.

| Entrance | Treatment |
| --- | --- |
| El Camino | 25 ft of red paving, two 5 ft green lanes and three retractable bollards. Five 72 × 72 × 36 in planters alternate with five 30 in cubes. |
| Ash | The stamped red area extends 20 ft with a one-foot white margin. Four pairs of 40 × 20 in and 60 × 40 in round planters flank the crossing. Two bollards stand 5.5 ft apart with two 5 ft wheel stops. |
| Birch | The red area extends 18 ft behind the crossing. Two 5.5 × 26 ft green lanes pass the island. Four large and seven small round planters sit beside two retractable and two removable bollards. |

The [west entrance](https://www.mapillary.com/app/?pKey=1214760257141957&focus=photo), [view down the avenue](https://www.mapillary.com/app/?pKey=2312696932497349&focus=photo) and [view from El Camino](https://www.mapillary.com/app/?pKey=4078935229034220&focus=photo) anchor the sign, stacked stone courses, tapered boxes, plant masses, striping and narrow island. Plant species and small chips in the masonry are inferred. The taper of the traffic lanes, crossings at Cambridge and College and the dedicated cycle lanes follow the [Caltrans drawing](https://www.paloalto.gov/files/assets/public/v/1/transportation/projects/el-camino-real-improvements/4j89u-bikeway-cco-pd-plan-11-18-24.pdf#page=46) and [bus stop frontage](https://www.mapillary.com/app/?pKey=1143315453991775&focus=photo).

The 2025 [county aerial survey](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) gives the stagger between the two rows of diagonal and parallel parking, the crossings at Grant, the turn arrows and the clearance around planting beds. Vehicle models and occupied stalls represent a single day. They can differ from the survey. The topology of the sidewalks and the newer concrete extensions is baked in `geo/southstreets.py`.

## From the parking block to Park Boulevard

Mapillary views of [the Mayfield corner](https://www.mapillary.com/app/?pKey=1288489528967739&focus=photo), [the banner by Park](https://www.mapillary.com/app/?pKey=4082734028715943&focus=photo), [the train arrow](https://www.mapillary.com/app/?pKey=3946340068975440&focus=photo) and [Sherman](https://www.mapillary.com/app/?pKey=3842758199273712&focus=photo) guided the positions, proportions and sign layouts. The smaller lettering, bracket hardware and dimensions are estimates. The banners and [printed screen along Park](https://www.mapillary.com/app/?pKey=2089082128171604&focus=photo) have original illustrations inspired by the colors in those views. No street photos are distributed with the game.

## Reproducing the checks

Run `node --test test/calPromenade.mjs test/calStrolls.mjs test/calStreetParking.mjs` from the work directory. These checks walk the crossings, test obstructions and the positions of the gate planters, then follow pedestrians and inspect parking clearances.
