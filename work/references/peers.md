# From Southgate to California Avenue

The corridor includes Peers Park, the district offices side of Paly, Southgate, Evergreen Park and the east side of El Camino. The city road edges describe the asphalt and the narrow frontage road. The city building and tree surveys supply positions and outlines. Roof pitches, heights and additional crowns come from the same lidar used for the rest of the southern district. Ordinary houses still share construction details.

## Peers Park

The [city park page](https://www.paloalto.gov/Departments/Community-Services/Parks-Open-Space-Golf-Division/Neighborhood-Parks/Peers-Park) and the [field house photo](https://www.paloalto.gov/Departments/Community-Services/Facility-Rentals/Field-Houses/Peers-Park-Field-House) informed the low roof, long windows, outdoor posts and projecting corner. The play space follows [the site drawing in ordinance 4994](https://www.cityofpaloalto.org/files/assets/public/city-clerk/ordinances/ordinances-1909-to-present/ordinances-by-number/ord-4994.pdf#page=4). The sand, paired chutes, counting rollers, curved ladder and rope climbing area draw on [playground photographs](https://thepartypuzzleblog.wordpress.com/2015/06/17/peers-park-a-great-park-to-host-a-birthday-party-for-kids-all-ages/). The court split and bench locations use the [tennis site's photographs](https://paloaltotennis.com/peers).

The redwoods behind the courts recall the Challenger Memorial Grove. The trees follow measured crowns. The boulder, inscription, children’s artwork, individual seats and visitors are interpretations.

The [2018 plan](https://www.cityofpaloalto.org/files/assets/public/v/1/agendas-minutes-reports/reports/city-manager-reports-cmrs/year-archive/2018/id-8779-dog-leash.pdf#page=7) and [opening coverage](https://www.paloaltoonline.com/news/2018/06/13/long-awaited-dog-park-to-open-in-north-palo-alto/) distinguish the small and mixed-size enclosures. The path to the tennis enclosure, worn areas and grass edge follow the aerial. Gates stay open to allow walking. Each dog follows a closed route that yields to approaching players.

## El Camino

The [Caltrans project overview](https://www.paloalto.gov/Departments/Transportation/Transportation-Projects/Caltrans-El-Camino-Real-Pavement-Improvements-Project) describes the updated bicycle lanes and curb work. The aerial and city road survey determine the placement of markings, islands and curb openings. The four signal arms at each junction follow the game's two-phase cycle. Individual lamps and push buttons are modelled after California Avenue. The timing is for the simulation.

At [Sundance](https://www.sundancethesteakhouse.com/homepage/sundance-exterior/), the measured roof changes direction twice on the Leland side. [The sidewalk view](https://california.tortoisepath.com/place/sundance-the-steakhouse/) and [entry photos](https://cdn-ak.f.st-hatena.com/images/fotolife/n/novotabi/20250402/20250402011059.jpg) inform the three bow windows, green hoods, post caps, inset door and dimensional roadside sign. The woodwork, lettering, service fittings, patio and stall layout are approximations. This restaurant is an exterior.

## Park Avenue at Park Boulevard

The two approaches to the crossing meet at the rounded west curb.
The [county’s 2026 aerial survey](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2026/ImageServer)
shows the opening around the redwoods, the planted splitter, the south
crossing with three access covers and the turn markings. Earlier street
edges still carried a sidewalk through the middle of the trees and
produced two surplus intersections. The ground model now cuts the small
island out of the asphalt on both sides of its tile boundary. The
[city traffic calming program](https://www.cityofpaloalto.org/files/assets/public/v/2/transportation/traffic-safety-projects/2001_neighborhood-traffic-calming-program.pdf#page=49)
provides a historical view of the curved light. Dimensions of the posts,
planting, curb tapers and individual painted strokes are estimates.

`geo/parkcircle.py` runs after the street cutouts. Keep the surface
indices stable, including those on either side of a tile joint.
`test/parkCircle.mjs` checks both full walks across the curved corner,
the height of each step, and the position and orientation of the
paint at every detail level. `parkNorth` and `parkSouth` in
`test/neighborhoods.walk` exercise the same routes in the native app.

## Residential approaches

A building can sit at an angle to a straight road, or face the bend
of a traffic island. The street distance measured at the front door can
then put a driveway well into the road. At Park Boulevard this produced
a strip of concrete more than twelve metres past the curb.

`geo/approach_fit.py` intersects a line through each driveway and its
edges with the original road and sidewalk polygons. Where those
intersections are unambiguous, the fourth drive field stores curb
distance, near sidewalk edge, ramp depth and the safe end of the slab
if a curb cut would hit a tree or pole. All four are in metres. Paving,
parking and navigation share this reading. The fitter also shortens
fence ends on public paths and fits the ends of entrance walks. This
corrects how the inferred paths join the survey. It does not establish
the exact location of every garage or entry. The tests check the
resulting meshes against the road and sample the fence lines against
both the road and sidewalk.

## Walking the blocks

Nine continuous circuits follow the concrete around the Southgate and Evergreen Park blocks. The routes bend at the corners instead of taking shortcuts across the verge. The walkers, dogs, clothing and timing are invented. `node test/blockWalks.mjs` checks the sidewalks and the dogs on each bend. The native `neighborhoods` trips exercise the connections from Paly to Peers Park and to California Avenue Station with the walking crowd active.

## Rebuilding the models

Run the Blender command in [depotFixtures.md](depotFixtures.md) from `work`. Append `-- peersChair peersSlide peersCurve peersWave sundanceBoard` to limit the export. The sign uses the Mac’s supplemental Georgia Bold during authoring. Only finished letter geometry is exported. The editable files in `build/fixtures` contain the three detail levels. The runtime uses the adjacent JSON exports and needs no Blender installation.

Run `node test/peers.mjs`, `node test/sundance.mjs` and `node test/southTraffic.mjs` from `work` to exercise seats, gates, dogs, sidewalk clearances, the driveways, crossing grades and signal stops. Each accepts an optional path to a staged world file.
