# Scott Park

Scott Park runs from Channing Avenue to Scott Street and has a long, narrow
extension behind the houses to the east. The game keeps this L shape so
the houses retain their own names and gardens along Channing.

## What guided the model

The [city park page](https://www.paloalto.gov/Departments/Community-Services/Parks-Open-Space-Golf-Division/Neighborhood-Parks/Scott-Park)
and the photos in the [city access survey](https://www.paloalto.gov/files/assets/public/public-works/engineering-services/webpages/pf-93009-ada-transition-plan/ada-transition-plan-reports/ada-transition-plan-scott-park.pdf)
show the approach sign, perimeter walks, fieldstone bed and book exchange,
drinking fountain, swing frame, seats, hedge around the half court and the
benches by the bocce court. The visible park furnishings are modeled,
including the separate wear pads below the bucket seats.
The [2020 county lidar](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json)
and [2025 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer)
helped place the paths, half court, poles, three picnic tables, spectator
benches and the hedge. One tree point appears in the concrete through
path. The elevated returns cluster at the fence, so the privet now grows
on that side and shades the path.

Colors, text on the tiny books, wood joints, the animal rocker,
court wear, game pieces and the autumn planting are interpretations.
The play equipment is scenery. The picnic benches and metal park seats
use the same sit action as the rest of town.

## Check the paths and seats

Run `node test/scottPark.mjs`. The test covers both Channing entrances,
the approach to the book exchange, both sides of the lawn, the path to
Scott Street, the play area, the half court and the bocce extension.
It tries each of the 20 seats from its actual approach, including
returning to the same spot on standing up.
