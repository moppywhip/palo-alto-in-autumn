# College Terrace west of Wellesley

## Street plan

The [city parking map](https://www.paloalto.gov/files/assets/public/v/1/transportation/parking/college-terrace-map.pdf)
gives street names and the order of the cross streets. The playable
extension follows Stanford Avenue out to Amherst and the blocks along
College and California. The ground beyond the walkable boundary gives
depth to the view down the side streets. It does not extend the route
network into the research park.

* Use `geo/cornellscan.py` to assemble the local tiles. The city road edges,
  sidewalk survey, parcels and building outlines use the same street
  coordinates as the earlier southern survey. The elevations come from the
  local USGS laser return cache. The 2026 county aerial resolves the
  ends of roads, pavement widths, court layout, approaches and canopy.
* Run `geo/cornell.py` with the project Python and survey dependencies. By
  default the input is the historical world recorded in the script. An
  explicit `--input` must be a world before this extension. Inspect the
  result in `build/collegeTerrace/world.json` before merging survey changes.
  Rebuild the adjoining Stanford ground, lighting grid and walk data together.
* The terrain join bends on Stanford Avenue. The cycle openings and posts
  at eight street ends are separate from the city road axes. Keep the
  geometry and collision coordinates in `src/collegeTerracePlan.js` together.
  Do not extend motor traffic along a path through the posts.
* A duplicated parcel on Cornell has a front home and a rear cottage.
  Only one exterior fence belongs there. The side path turns around the
  trees and leads to the rear porch. The porch position is an estimate.

## Dartmouth Street

The [neighborhood park guide](https://www.collegeterrace.org/about/parks/)
places the two breaks in Dartmouth on opposite sides of College Avenue.

* [Werry Park](https://www.paloalto.gov/Departments/Community-Services/Parks-Open-Space-Golf-Division/Neighborhood-Parks/Werry-Park)
  has a lawn and a small play area. The offset in the path and the picnic
  pad are traced separately. The [play equipment and plaque](https://julianalee.com/palo-alto/werry-park-palo-alto.htm)
  informed the timber structure and sign. Use the laser points for the
  location of the swing rail. The hardware and exact paint are inferred.
* [Weisshaar Park](https://www.paloalto.gov/Departments/Community-Services/Parks-Open-Space-Golf-Division/Neighborhood-Parks/Weisshaar-Park)
  has two courts that share an enclosure beside the walking path.
  [Palo Alto Tennis Club](https://paloaltotennis.com/weisshaar) lists a
  bench on court one. The path follows the trunks around the corner of
  the fence. The entrance gate stands open.

## Limits and checks

The survey adds 810 building outlines, including outbuildings. The
procedural walls, windows, garden details and inferred garage openings
still need individual comparison to street photographs. Check the two
church sites along Stanford Avenue in particular. See
[Checking a street](street-checks.md) before updating an elevation.

Run `node test/terraceWest.mjs` to walk the paths in both directions,
sample the approaches, verify the courts, seats and cycle openings, and
check curb parking against driveways. The `college-terrace` study in
`mac/view.py` includes both ends of the extension, the turn onto College
and the two parks. At the Stanford seam, compare the native ground
and JavaScript path heights before accepting a new export.
