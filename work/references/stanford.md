# Stanford at street level

## Campus circulation

The bike routes follow the shared paths along Palm Drive and the
counterclockwise circuit around the Oval. At the Quad the students on
bikes stay outside the colonnades. The walks through Memorial Court,
the palm islands and the church forecourt are separate. The smaller
roundabouts beside White Plaza have their own turning lines.

* [Stanford bike routes and maps](https://transportation.stanford.edu/getting-stanford/bike/bike-routes-and-maps) and the [campus bikeways map](https://med.stanford.edu/content/dam/sm/hip/documents/resources/maps/Bike_Map.pdf#page=1) informed the choice of through routes.
* [White Plaza access](https://transportation.stanford.edu/parking-stanford/where-park/parking-stanford-campus/white-plaza-access) and the [student activities map](https://tresidder.stanford.edu/white-plaza) informed the concentration of people by the Claw.
* The lines follow path alignments in OpenStreetMap, Santa Clara County’s 2025 aerial imagery and the final game surfaces. Many details differ between years. The crowds, timing and particular journeys are fictional.

The points in `geo/stanford/circuits.json` are horizontal metres in game
coordinates. Each lane has a signed population (negative reverses
the loop), a speed in metres per second and a lateral offset in metres.
The final vertex connects to the first. Riders use a wider turning
radius, decelerate into bends and lean with the curve.

`mac/circulation.mm` checks the clearances and grades of the rounded
curves directly against `campus.bin` and `grove.bin`. A broken circuit
fails the build. After building, run `node test/campusLife.mjs` from
`work` to exercise the motion through the loop seams at 30 Hz and the
passing behavior at 30, 60 and 120 Hz. For a separate asset directory,
set `AUTUMN_READY` to the directory containing `circulation.json`.

Contains data from the Stanford Open Campus Map and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

## Continuous trips

After building, run these trips from `work` to exercise the real map, movement, third-person camera and crowd simulation. A trip fails if it stalls, misses its destination, jumps between floors or comes within 54 cm of another person on the same level. The optional crowd test uses a fixed time of day to catch passing conflicts beside University and Emerson.

```sh
sh mac/compile test/stanfordWalk.mm -o build/stanfordWalk
AUTUMN_TRAVEL_PEOPLE=1 build/stanfordWalk <<'ROUTES'
theatre 1 60 32 36.22 -10.21
mallBack 1 30 0 -471.9218 -487.8522
books 1 30 39 -493.28 45.96
ROUTES
```
