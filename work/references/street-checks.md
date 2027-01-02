# Checking a street

The roof survey, a drawing for a particular lot and a street photo answer
different questions. A roof fixes the silhouette. It does not tell us the
color of a shutter or where a gate opens. A walkable approach can still
lead to the wrong building.

## Find the block

From `work`, with the project environment loaded, try

```sh
node mac/frontageReview.mjs --street 'Escobita Avenue'
node mac/frontageReview.mjs --near 67008 --radius 42 --out build/nearby.json
"$PY" mac/view.py --front 67008 --neighbors 42 --plan-only --out build/views/block
```

The first command lists city building records facing the named street.
The second includes every frontage in a circle, even across side streets.
The third draws plans and elevations for both sides of the selected street.
Omit `--plan-only` to also render the generated camera positions on the Mac.
Use the numeric ID from the survey. A road inferred from the front edge
helps line up the camera. It can be wrong near corners, curved roads,
detached garages and rear cottages. Check the parcel before assigning an
address. The city records do not enumerate every building in the separate
campus or shopping center models.

## Compare what someone can see

1. Check the date, parcel edges and adjacent buildings. Look for rebuilds
   between the roof survey, aerial and street view. Use the current roof
   where there is a dated conflict. Keep an older view clearly labeled.
2. Compare the building from the road, then from each end of the sidewalk.
   Check the roof silhouette, story count, setbacks, garage opening, door,
   grouping of windows, material changes, chimney and eaves. Compare garden
   walls, the gap at each gate, trees, driveway and planting with the
   neighboring lots in the same frame.
3. Record the source and its limits in the block notes. Add the reviewed
   front to `references/frontages.mjs` using the ID, edge midpoint in world
   metres and angle in radians from the underlying city outline. Keep
   personal context and reference photos out of the game. A supplied view
   is credited in the notes and has a null URL.
4. Use `front` for a clear front comparison, `partial` for a fragment,
   `screened` when the current exterior is hidden or under construction and
   `historical` for an older building or appearance. Record both what was
   seen and what still needs checking. These describe the evidence available,
   not a score for the model. Unlogged entries include older work awaiting
   review. Do not copy evidence from the next house.
5. Walk from the street to each public-facing entrance in both directions.
   Check the collision and paving against the same drawing, including gates,
   fire hydrants and parked vehicles. Inspect all three mesh levels and the
   near view in daylight. Recheck across the block after changing a shared
   fence, approach or shade tree.

Run `node test/frontageReview.mjs` after a survey change. A missing record,
a moved edge or a rotated front prompts a new comparison. Verify the
geometry before updating a stored midpoint or direction. When a replacement
building moves the street wall, keep the original city edge in `face` and
record the new edge in `modeledFace`. Verify both with the raw survey and
a prepared `World` so an old wall cannot pass a new comparison.

## Follow a driveway back to the door

From `work`, run

```sh
node mac/garageReview.mjs --near 65454 --radius 65 --out build/garage-court.json
node mac/garageReview.mjs --street 'Castilleja Avenue' --level 2
node mac/garageReview.mjs --max-curb 14 --out build/garage-fronts.json
```

This looks for garage doors in the residential meshes that report their
openings. Include a new one by calling `q.b.observeGarage?.(q,width)` on the
frame centered on its sill and facing out. The review checks the surface
under both wheel tracks at three distances up to 2.05 m from that wall.
It includes the neighboring tiles even when another house draws the entire
driveway. Use level 1 for a quick survey or 2 for the close view.

A bare approach is a lead for a street check. Some small structures have
a door assigned by footprint size alone. First confirm a vehicle entrance
exists and which way it points. Check both sides of the plot and the
visible break in the curb before changing a yard. A missing garage in the
model cannot show up here. Partial coverage can also be a curve or a
different paving material. The nearest aligned driveway end and approximate
curb distance help prioritize the review. Neither identifies ownership.

Use `node test/garageReview.mjs` to reproduce the missing strip between two
lots and `node test/miramonte.mjs` to check the full approaches through the
paired gates. Test the sidewalk, barriers and car placements separately.
