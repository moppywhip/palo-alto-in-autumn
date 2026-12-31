# Old Union and Tresidder Memorial Union

From the Claw, take the broad steps or either side approach through the tiled arcade. The Old Union fountain stands between the Clubhouse and Nitery, with the main doors across the lawn. The diagonal path through the Clubhouse reaches the shopfronts at Tresidder. The second patio opens toward the Humanities Center, around the outdoor spiral stair.

## Sources and interpretation

* [Stanford Open Campus Map](https://huggingface.co/datasets/Alexanderyue/stanford-open-campus-map) provides all four buildings, the existing palms and other trees, the octagonal basin and both levels of the balconies at Tresidder. New paving follows the terrain triangles. The local origin is the centre of the White Memorial Fountain, 52.6 metres from the Old Union fountain. The two pools remain separate.
* [Old Union Complex](https://tresidder.stanford.edu/old-union-complex), [Stanford’s tree walk](https://trees.stanford.edu/treewalks/old-union_2026-01-07_draft.pdf) and [Robert Siegel’s photographs](https://web.stanford.edu/~siegelr/stanford/oldunion.html) guided the arrangement of the lawns, forecourt, beams, lamps, slatted benches and colourful movable chairs.
* [Roy Prasad’s photograph](https://www.flickr.com/photos/royprasad/5477582061/) and the [Old Union fountain at dusk](https://commons.wikimedia.org/wiki/File:Old_Union_Fountain.jpg) guided the coping, bed, bronze, patina and the fall of water around the rim. The water uses the campus pool and spill finishes.
* [Tresidder’s directory and patio photographs](https://tresidder.stanford.edu/tresidder-memorial-union) informed the red column wraps, flower bowls, white parasols, mesh chairs, cycle parking and two dining areas. The [building access guide](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=02-300) and [access map](https://maps.stanford.edu/ada/pdf/ADAMAP02-300.pdf) describe the approaches and upper level.
* [Santa Clara County 2025 aerial imagery](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) and [the building and surrounding places on OpenStreetMap](https://www.openstreetmap.org/way/26252222) helped align the courts, shop bays, paths and wells around trees. Includes data from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

The movable furniture represents an autumn day on campus. Its exact arrangement, the visitors, notices and menus are illustrative. The signs and illuminated shop windows use original lettering, geometric marks and drawings. No photographs, aerial tiles or trade logos are included. The project covers the exteriors, arcades, outside stairs and balcony. The windows do not open into playable shops.

## Integration

* In `geo/stanford/bake.py`, import `old_union`. Add the two overlays beside the other campus courts, each once.

```python
scene.overlay(None,old_union.walk(),'ground','Old Union paths')
scene.overlay(None,old_union.fittings(),'buildings','Old Union and Tresidder')
```

* Under the Green Library survey edit, trim the two overhanging stair landings and tag the shallow steps with the same walking rule as the library garden bridge.

```python
if name==old_union.hall:
    v,ix=old_union.retain(material.get('name'),v,ix,self.library)
    if not len(ix):
        continue
    mid=v['p'][ix].mean(axis=1)
```

* In `finish`, give `fountain spill` finish 49, include `fountain pool` with `ground_1f4915e7` at finish 178, and include `fountain bronze` with `ground_cf7f8282` and `ground_350bc592` at finish 180. Include `fountain spill` in the existing group with `inlay=-18` so the thin streams stay clear of the collision mesh.
* In `src/crowd.js`, import `oldUnionVisitors` from `./oldUnion.js` and call `oldUnionVisitors(this)` alongside the Anderson visitors. The baker and game read `geo/stanford/old_union_seats.json` together. Include it with the other campus inputs in `mac/build.py`.

## Checks

```sh
source work/env
cd work
"$PY" test/old_union_walk.py
node test/old_union_seats.mjs
```

Use the same `STANFORD_SOURCE` as the campus build. The geometry test follows the survey and added meshes in both directions, including the four stairs. It checks the standing approaches at each chair and bench. It excludes the instanced trees, visitors and moving traffic. The Node test checks the public Q interaction index, floor filtering and the visitor plan independently.
