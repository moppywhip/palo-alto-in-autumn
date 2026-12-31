# Emerson Street near Addison

Two city outlines contain four separate homes. The [2009 property description](https://www.redfin.com/CA/Palo-Alto/944-EMERSON-St-94301/home/23116365) lists all four addresses. In the [Palo Alto Stanford Heritage photographs](https://www.pastheritage.org/HousePixLists/PixListE.html) the two houses facing Emerson have different roof directions. The shared driveway widens into a court between the two rear cottages.

## Walking into the court

| City outline | House | Features visible from the walk |
| --- | --- | --- |
| 67633 | [934](https://www.pastheritage.org/Images/HousesByStreet/Emerson/934Emerson2652w.jpg) | A broad grey-green gable and a smaller gable over the porch, painted corner brackets, three upper lights in the door, three striped chairs, a yellow cushion and a white picket gate. The [oblique view](https://www.pastheritage.org/Images/HousesByStreet/Emerson/934EmersonRear2676w.jpg) shows the windows along the drive and the clipped bushes at the front steps. |
| 51617 | [944](https://www.pastheritage.org/Images/HousesByStreet/Emerson/944Emerson2677w.jpg) | Pale yellow siding, low eave facing the street, a curved hood above the door, timber landing, folding chairs and table. The side gable, utility fittings, short return walk and burgundy shrub face the drive. |
| 67633 | [936](https://www.pastheritage.org/Images/HousesByStreet/Emerson/936Emerson2655w.jpg) | A scalloped edge high in the gable, a short roof over the landing, vertical numbers, a wooden chair, a small iron screen, concrete steps and a drainpipe. |
| 51617 | [938](https://www.pastheritage.org/Images/HousesByStreet/Emerson/938Emerson2654w.jpg) | A recessed door, a short row of pots, an open parking bay and two carts. Pale grasses line the steps. The timber post and vines mark the far end of the court. |

The white gates stand open so a walker can reach all four sets of steps. Planting, furniture, exposed utilities, gate positions, the extent of the parking recesses and openings on the hidden walls are interpretations. Paint and garden details may have changed since the photographs. The homes are exteriors. No reference images are distributed with the game.

## Roof sections and site layout

The [2020 USGS Santa Clara County lidar survey](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) supplies roof elevations. The [2025 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) and the oblique photographs help locate the garden and drive boundaries. The drive has a lowered curb at Emerson. Its paving follows the two branches to the gates, the planting beds, the garage openings and the narrow gap between the rear houses.

The geometry in `geo/emersonWalk.py` preserves 19 roof faces, including the two lean-tos and the step above the north parking bay. Heights are relative to a local ground estimate. The following absolute vertical differences compare the fitted planes with building returns above 2.1 m in each roof outline.

| House | Returns | Median | 80th percentile | 95th percentile |
| --- | ---: | ---: | ---: | ---: |
| 934 | 1,741 | 22 mm | 51 mm | 132 mm |
| 944 | 1,679 | 27 mm | 56 mm | 91 mm |
| 936 | 2,297 | 26 mm | 63 mm | 153 mm |
| 938 | 2,307 | 32 mm | 68 mm | 126 mm |

The same returns helped choose the planes. These numbers measure their fit to that scan. They do not establish true elevations, exact wall setbacks or porch details. The porch roofs and entry steps follow the photographs where the survey has too few points.

Run `node test/emersonWalk.mjs` to check roof edges and slopes, the curb opening, walking clearance, floor height, addresses, entrances and steps at all three detail levels. The two homes farther along the walk at 1027 and 1035 are described in [the Lincoln notes](lincoln.md#1027-and-1035-emerson).

## The drive at 945

The [2023 city survey](https://www.paloalto.gov/files/assets/public/v/1/agendas-minutes-reports/agendas-minutes/historic-resources-board/2023/2023-12-14_hrb-nomination-package-vol2.pdf#page=95) describes a cottage dating to about 1906 and a grocery added in 1924. The [view down the drive](https://www.pastheritage.org/Images/HousesByStreet/Emerson/945Emerson2660w.jpg) shows a garage with a white paneled door, a lower covered passage, red boards with a small address plate and a round lamp over the gate. The high windows and vertical gray siding on the left belong to 941. The utility boxes, carts and pots on the right sit against the side of the former grocery at [949](emerson.md). Its sign dates from the Village Cobbler photographs.

The garage sits in the gap between the city building outlines. Its five roof planes were fitted to 474 building returns from the same lidar survey as the court. Median, 80th and 95th percentile absolute vertical differences were 28, 66 and 150 mm. The cottage uses the city outline behind the gate, with a chimney inferred from the group of high returns. The photograph gives little information on the hidden porch, windows, garden and passage behind the gate. These are approximate. The drive remains open up to the garage and gate.

## The corner garden at 948

The [parcel diagram](https://www.pastheritage.org/Images/HousesByStreet/Addison/181AddisonParcel2w.jpg) places 948 and [181 Addison](addison.md#emerson-to-ramona) on the same corner property. The [2019 city survey, figures 6–12](https://www.cityofpaloalto.org/files/assets/public/v/1/agendas-minutes-reports/reports/city-manager-reports-cmrs/year-archive/2021/id-12227.pdf#page=20) describes the raised deck, detached garage, separate tall carport, fenced garden and memorial arbor. The Emerson gate enters from the asphalt parking area. A narrow concrete walk on the garden side leads to the steps at the east end of the deck. The detached garage opens toward the Addison drive.

The [Emerson photograph](https://www.pastheritage.org/Images/HousesByStreet/Emerson/948Emerson2675w.jpg) shows dark metal numbers, a letterbox with a brass pull, a tap just below it and a green umbrella with a scalloped fringe. The small wheels and red frame partly visible behind the gate are modeled as a folding walker. The [later deck view](https://www.pastheritage.org/Images/HousesByStreet/Addison/181AddisonRE8w.jpg) shows the closed umbrella and the dark paneled door. The model shows the umbrella open. The garage and carport follow the city roof geometry. The open area beneath the carport, the separate pedestrian path and the drive connect back to Addison.

The house, garage and tall shelter correspond to city records 51631, 51609 and 67636. The block wall along the High Street offices follows the boundary described in the survey. The other edges have wood fences. The game follows the buildings visible in the 2025 aerial and draws details from earlier photographs. A planning proposal in the 2021 packet does not establish which features remain today. The garden figure, furnishings, hardware, vegetation and gate positions are interpretations. The roof images and photographs remain external references.

Run `node test/emersonWalkGates.mjs` to check both sides of Emerson, the two garage doors, the mailbox and gate, the side steps, the carport and the link between the gardens. `node test/addison.mjs` checks the turn from Addison to the porch and the projections of its front door, stair and bay.
