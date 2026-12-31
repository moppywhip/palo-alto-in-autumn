# Green Library

## Walk from the Quad

Both paths around the Class of 1934 fountain lead to the three great arches of the Bing Wing. Try the Crothers Way ramp at the north end of the loggia or follow the columns south to the covered walk toward Education. All six pairs of oak doors open. Beyond the desk the Grand Stair goes up to Peterson Gallery and the Munger Rotunda. Turn left at the large round table to enter Lane Reading Room.

The west courtyard has curved seating facing the water and straight benches behind the bicycle bays. On the upper floor the long oak tables, monitor desks and lounge seats share a seating plan with the readers. Free places use the usual sit action.

## Survey and architectural references

* The shell, roof, steel window sashes and site share the frame of [Stanford Open Campus Map 1.0](https://huggingface.co/datasets/Alexanderyue/stanford-open-campus-map/tree/436aedfdac84ad1a3b6ef06c12fac89e17221985). [Santa Clara County’s 2025 aerial imagery](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) and the [2020 lidar](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) helped register the fountain, path widths, grades, planting islands and stair foot. The edges of the new walks meet the game terrain.
* [SWA’s landscape study](https://swacdn.s3.amazonaws.com/1/98236475_stanfordgreenlibrary.pdf), the [Green Library and Meyer Green tree walk](https://trees.stanford.edu/treewalks/green-lib-meyer-green_2026-01-04.pdf) and Stanford’s [Bing Wing access guide](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=03-200) informed the curved walks, seat walls, planting and two end approaches. The [west elevation](https://commons.wikimedia.org/wiki/File:Stanford_University_Green_Library_Bing_Wing.jpg) and photographs of the [fountain](https://commons.wikimedia.org/wiki/File:Cecil_H._Green_Library%C2%B4s_Bing_Wing%2C_Stanford_University%2C_California_03.jpg) and [view toward the Quad](https://commons.wikimedia.org/wiki/File:Cecil_H._Green_Library%C2%B4s_Bing_Wing%2C_Stanford_University%2C_California_06.jpg) helped with stone colours, the fluted bowl, central pedestal and bronze details.
* The [Historic American Buildings Survey, CA-2613, pp. 7–12](https://tile.loc.gov/storage-services/master/pnp/habshaer/ca/ca2000/ca2000/data/ca2000data.pdf#page=9) records the paired columns, red scored paving with grey circles, glazed oak entrances, illuminated stair rails, stair galleries, tripartite arches and the octagonal lantern. Its description predates the restoration. The [self-guided tour](https://www.citineraries.com/wp-content/uploads/2019/11/Self_Guided_Tour.pdf#page=11), [Wendy Goldberg’s tour](https://web.stanford.edu/~wendyfay/tour.html) and [Map Center directions](https://library.stanford.edu/visiting-david-rumsey-map-center) helped establish the 33 steps, the central table and the route from the west entrance to Lane.
* Stanford’s [2025 Lane renovation account](https://library.stanford.edu/news/lane-reading-room-renovated) informed the laylight, fitted shelving, padded chairs, reading tables and monitor stations. Eleven tall arches follow the actual spacing of the north wall. Daylight changes to cool blue above the warm pendant and table lamps.
* The exhibition in the gallery and rotunda takes its theme from [A Vision of Paris, the Roxane Debuisson Collection](https://library.stanford.edu/news/debuisson), on view in autumn 2026. The maps, prints, botanical plates and niche ornaments in the game are original drawings and forms. The photographs and printed plans served as visual references.

Room heights below the exterior roof, furnishings, interpretation panels, service counters, planting details and people are approximate. The player can use the public route through the modeled rooms. Office doors, upper stacks and lifts are scenery. The game omits registration and access checks.

## Implementation and checks

The local origin, in metres, is on the centre line of the main entrance. Looking toward the library from the 1934 fountain, positive local x is to the right. Positive local z points back to the fountain. The foyer floor is at 6.77 m and Lane is at 11.72 m on the game datum. The survey is clipped at the entrances and octagonal opening. Real openings on the upper floor let the player look down the stair or out through the metal sash. Exact positions of the ground-floor arches, indoor seating and seat approaches are shared between the mesh and the crowd.

Run the geometry check from `work` using the Stanford Python environment with `STANFORD_SOURCE` set to the pinned model cache. The JavaScript check can also run independently.

```sh
"$PY" test/green_library_walk.py
node test/green_library_seats.mjs
```

The Python test loads the surveyed fabric and ground, checks the opened doors, walks the court, both side approaches and the stair in both directions, and checks the actual chair approaches and standing readers against solid geometry. It also checks for branches from the separate Crothers ground mesh at the north windows.

### Reference cameras

Positions and eye heights are in game metres. Yaw and pitch are radians. Field of view is in degrees.

| View | x | z | Yaw | Pitch | FOV | Eye y |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Court | -1842.79309 | 817.17424 | 1.16080 | 0.12440 | 57 | 7.890 |
| West entry | -1834.74103 | 835.51450 | 1.16390 | 0.21814 | 61 | 7.890 |
| Loggia | -1801.01277 | 846.16817 | 2.78463 | -0.01987 | 68 | 8.417 |
| Oak doors | -1824.15634 | 852.21300 | 1.53313 | 0.02918 | 64 | 8.408 |
| Desk | -1817.22666 | 863.52005 | -2.61026 | -0.02319 | 60 | 8.408 |
| Stair | -1820.20383 | 869.29314 | 1.13917 | 0.29959 | 61 | 8.408 |
| Rotunda entry | -1798.18929 | 890.67118 | 2.73736 | 0.28543 | 68 | 13.360 |
| Lantern | -1807.63805 | 892.79415 | 1.66159 | 0.78208 | 71 | 13.360 |
| Lane | -1785.70142 | 891.19138 | -1.98801 | 0.10079 | 59 | 13.360 |
| Reading tables | -1794.24694 | 872.08049 | 1.14771 | 0.05182 | 60 | 13.360 |
| North windows | -1790.45896 | 886.96773 | -0.03396 | 0.09319 | 66 | 13.360 |
