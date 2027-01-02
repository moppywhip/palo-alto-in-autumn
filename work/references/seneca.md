# Guinda and Seneca

The walkable area extends east from Middlefield past Guinda and Seneca, from Lytton to the Boyce fork. The marked arrival is on the public sidewalk at Forest. The game uses Palo Alto's BuildingRoof and TC_ROAD layers, surveyed street and sidewalk edges, and the same lidar and city tree inventory as the California Avenue district. The [Crescent Park traffic study](https://www.cityofpaloalto.org/files/assets/public/v/1/agendas-minutes-reports/agendas-minutes/planning-and-transportation-commission/2023/ptc-6.14-traffic-calming_crescent-park.pdf#page=5) gives neighborhood context. Stop controls use OpenStreetMap. Check the two offset forks against [Santa Clara County imagery](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2026/ImageServer) before adjusting the bars. The street axes alone give misleading offsets there.

The extension adds 307 roof outlines including detached structures. Of these, 291 have a roof mesh from the elevation samples. The remaining roofs use simpler shapes. The 392 new public trees and 746 other crowns use local height and crown measurements. The garden pass fits 148 front paths. Most of the new homes share window, porch and finish details.

## Forest corner

Roof records 56775 and 56748 are the stucco house and its detached garage. The corner lot has its own model at three levels of detail. The [historical listing photo](https://www.redfin.com/CA/Palo-Alto/701-Seneca-St-94301/home/961864) and [building description](https://www.zillow.com/homedetails/701-Seneca-St-Palo-Alto-CA-94301/19467593_zpid/) informed the long low frontage, projecting wing, recessed entry, window groupings, shutters and construction. The current roof, separate garage, driveway and six plane trees on the verge follow survey and aerial evidence. The historic photo is small. Paint, trim, gate, door hardware, planting and the exact entry walk are interpretations. The images are reference material only.

## Sidewalk activity

Eight pedestrian circuits cover the blocks near Seneca. They include the tight turns at the two ends of the triangular block at Boyce. The people and their dogs are fictional. The footways continue beyond the eastern player boundary so people can recede naturally. `node test/blockWalks.mjs` checks the paths at intervals under 10 cm and follows the dogs through the sharpest turns. The native `neighborhoods` trips pass the porch, round the corner and test rides between the district and Addison.

## Rebuilding and testing

From `work`, with the map data and Python dependencies configured, run `python3 geo/senecascan.py` to cache and align the returns, then `python3 geo/seneca.py`. The latter reads the Southgate snapshot from Git by default. Use `--input` to supply an equivalent pre-Seneca world. It writes `build/seneca/world.json` unless given `--output`. To edit the porch lantern and gateposts, run `blender -b --factory-startup -P geo/fixtures/bake.py -- senecaLantern senecaPost`. The editable files are under `build/fixtures`. Only the baked meshes are needed by the game.

Run `node test/seneca.mjs` with an optional map file to walk the bend in the path, mount the two steps, check the plane trees and garage apron, traverse the curb ramps and test clearance on the six traffic lanes. The street search tests exercise the route in both directions with the JavaScript and native solvers. The baked lighting test in `test/probes.py` checks the porch light, open walk, southern coverage and the region seams.
