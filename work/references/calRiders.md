# Cycling on Park Boulevard

Three local riders take the short jog along California Avenue between the two legs of Park Boulevard. They follow the white shared-lane arrows, slow before each brick walk and put one shoe down behind the stop bar. They can wait longer for a pedestrian to pass. The average time between riders in each direction is about 100 seconds.

The [Park Boulevard survey and 2025 county aerials](calPark.md) locate the parking rows, curb lines and turns. The city's [Bicycle and Pedestrian Transportation Plan](https://www.cityofpaloalto.org/files/assets/public/v/1/transportation/bicycling-walking/bike-resources/bicycle-pedestrian-transportation-plan_adopted-july-2012.pdf#page=60) describes the Park bicycle connection and the narrow undercrossing at California Avenue. The tunnel approaches in the game ask visitors to walk their bikes. The three riders stay outside the plaza, the tunnel and the station ramps. On the other side of the tracks another visitor stands beside a bicycle at the [Jerry Bowden Park racks](bowden.md).

The people, timings, passing behaviour and turns at the outer ends of Park are illustrative. Each bicycle follows a continuous path, with the rolling distance driving both wheels and cranks. The extended map gives these four visitors a separate sequence of identities and clothing choices.

Run `node test/calRiders.mjs` with an optional path to a staged city JSON. Every map exercises the route compiler, four stops, waiting and restarting, foot placement and the bicycle at the rack. The expanded map also checks the paved route and its full width, a lap with the normal pedestrian crowd, and eight guided walks and rides through the tightest turns. The last group uses the player's usual passing code and checks clearances at both axles.
