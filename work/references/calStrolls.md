# Walking California Avenue

The [El Camino block](calAsh.md), [Birch block](calBirch.md) and [Park Boulevard survey](calPark.md) locate the available walking space. The game follows their street frame, shop entrances, curb ramps and seating. At Mayfield the walk meets the [route to the station](caltrain.md). The weekend crowd is an original scene. The number of visitors, arrival times, conversations and walking speeds are illustrative.

## How the three walks work

* Eighteen people walk the car-free block between El Camino and Ash. Twelve more walk the block between Ash and Birch. Ten pairs among these thirty visitors turn to each other as they talk. Each person has an individual stride and a separate path around bends. The pairs stay away from the access gates.
* Fifteen shoppers follow both sidewalks between Mini Cat Town and Mayfield. They cross by the Fine Arts storefront and use the ramps at Ash, Birch and Mayfield. They pass the shop windows and stay outside the buildings.
* At a narrow approach, the two members of a pair choose together whether to pass on one side or separate briefly. Pedestrians farther away keep the same route clock and gait. Animation samples there follow the distance walked. Everyone within 23 metres uses the full rig on every frame.

## Checks

Run `node test/calStrolls.mjs` with an optional city JSON path. All maps exercise the three loops, the paired paths and the animation transition. The expanded map adds ground and seat clearance checks, three encounters with a pair near the dining tent and guided cycling in both directions. The test uses the player's ground sampling and the normal passing code. Use `node test/caltrainStrolls.mjs` with the same map to check the station side of the connection.
