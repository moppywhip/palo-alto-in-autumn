# Stanford at street level

See [Memorial Court](memorialCourt.md) for the walk from the Oval to the Main Quad, the four rose beds and the six Rodin bronzes.

## Campus circulation

The bike routes follow the shared paths along Palm Drive and the
two paths across the lawn of the Oval. At the Quad the students on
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

### University Circle

I traced both approaches to the El Camino bridge against [Santa Clara County’s 2025 aerial survey](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer). From the Stanford Theatre the guide takes the north sidewalk of the railway underpass and crosses the outbound shuttle lane. From Platform South it follows the curve of the bus loop and crosses University Avenue. Both routes follow the north parapet and cross the ramp by the gates. The stripes and the guide share the same coordinates.

A guided crossing gives a vehicle already past the limit line room to leave. Other drivers wait before entering the crossing. This is a game approximation of yielding. Signal timing and individual driver behavior are simulated.

`node test/palmJunction.mjs` checks both directions, interrupted trips, and the distance to the sides and ends of moving vehicles. The replay in `test/palmJunction.walk` starts with a full walk from the Theatre. This leaves a different shuttle queue for the next ride than a fresh start does.

```sh
AUTUMN_TRAVEL_PEOPLE=1 AUTUMN_CAMERA_MPS=19 build/stanfordWalk < test/palmJunction.walk
```

## White Plaza and 519 Lasuen Mall

The bookstore follows the configuration before the planned campus center renovation. [Stanford's visitor guide](https://visit.stanford.edu/explore-campus) shows the low stair, rails, arches, and white folding signs. The [access guide](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=02-010) places the elevator on the right, confirms the doors and lists the upstairs café. [The Stanford Daily in May 2026](https://stanforddaily.com/2026/05/18/whats-next-for-the-stanford-bookstore/) shows the split stair, glass mezzanine, and arrangement of clothing below and books above.

I used [the view down the staircase](https://businessyab.com/explore/united_states/california/santa_clara_county/stanford/lasuen_mall/519/stanford-bookstore-cardinal-technology-center-650-329-1217.html), [shopper photos](https://www.yelp.com/biz/stanford-bookstore-stanford), [the book aisles](https://maps.apple.com/place?place-id=I51F6E20F689D25FF), and [a view across to Cardinal Tech](https://medium.com/offlinepal/offlinepal-visits-the-internet-b3786fc4af51) to place the registers, stacks and departments in relation to the stairs. See also the [Cardinal Tech contact page](https://web.stanford.edu/group/bookstore/contact.html), [café photos](https://restaurantguru.com/Stanford-Bookstore-Cafe-Palo-Alto) and [store hours and address](https://www.bkstr.com/stanfordstore/store-hours).

The building outline, arcade and grade come from the Stanford Open Campus Map. I estimated shelf and counter positions, the floor heights, lighting, roof trusses, guest positions and seating using the available views. The two main selling floors are playable. The lift doors are architectural details. The basement, service areas, ordering, and shopping transactions are outside the modeled space. Some books are drawn from [student recommendations](https://stanfordmag.org/contents/what-to-read-this-summer-2026) and [Biblio File](https://stanfordmag.org/contents/biblio-file-what-to-read-now-summer-2026). The book selection and café offerings are illustrative. All dust jackets, graphics and screen images are drawn at build time. No reference photographs are included with this interior.

## White Plaza and the Claw

[Stanford Arts](https://arts.stanford.edu/artwork/the-claw-2/) and the [Stanford Report profile of Aris Demetrios](https://news.stanford.edu/stories/2022/01/sculptor-aristides-aris-demetrios-maker-memclaw-dies-89) identify the fountain, the metalwork and the scale. The [Stanford Career Education photograph](https://careered.stanford.edu/jobs-internships/interview-prep) helped locate the high trickles and heavier spray below. These images are for reference only.

The artwork, waterline and curved seats use the Stanford Open Campus Map geometry. The thirteen lower impact points come from the model's static arcs. Seven higher streams start at the sculpture. Jet heights, rates, wind, surface reflections, patina, sounds and the shallow wading depth are interpretations. The game keeps the water running.

After a Mac build, `sh mac/compile test/whitePlaza.mm -o build/whitePlaza && build/whitePlaza` tests both directions on all four sets of steps, the pool floor, 28 seating positions, and the splash sounds against the packaged data. Use `-rate 60 -frames 132` with `test/render.mm` to record two seconds after temporal history settles.

## Palm Drive

The 171 points compared here are candidates in the central two rows of the Stanford Open Campus Map. They exclude the city entrance and the bend around the Oval. At 28 points between neighbours I found no separate crown in either the [2020 laser survey](https://portal.opentopography.org/usgsDataset?dsid=CA_SantaClaraCounty_2020) or the [2025 county overhead imagery](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer). Those spaces stay open. The 143 remaining palms retain their survey positions and rotations.

`geo/palm_profiles.py` measures height above local bare earth and crown reach in 18 directions. It writes the centimetre measurements in `geo/stanford/palm_returns.py`. Growth since 2020, feather tips beyond the dense returns, pruning height and the crown under the taller tree are estimates. The ten narrower crowns are rendered as possible hybrids. Their identities and which trees bear fruit are uncertain.

[Stanford’s species account and July 2025 photographs](https://trees.stanford.edu/ENCYC/PHOca.htm) show the fuller arching canopy, the spiral ranks of cut leaf bases below it and the hanging dates. [UF/IFAS](https://ask.ifas.ufl.edu/publication/st439) describes the leaf and leaflet dimensions. The model adapts two campus palm meshes, adding ribs and folded blades to 148 fronds per normal crown. The same tips and penultimate arches survive in the distance, including in shadows. No photographs are included.

Run `python3 test/datePalms.py` with the campus build environment to check the stem list, bounds, triangle orientation, vertical clearance and frond correspondence. Regenerating the table also requires the lidar dependencies and network or the cached survey tiles.

The [2025 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) guides the painted islands, dashed bike lanes, stop bars and curb returns at Roth and Museum ways. [Blair Morris’s photograph](https://unsplash.com/photos/a-stop-sign-in-front-of-a-row-of-palm-trees-4vJ5ONWJLyI), [Milton Georges’s fall series](https://photos.miltongeorges.com/stanford-fall-2024/) and the [Stanford Directors’ Network](https://directorsnetwork.stanford.edu/) help with approach views, signal colours, roadside lettering and relative heights. The model uses newly drawn stencils. The placements of individual studs, tactile paving, sign fittings and gutter seams are estimates. Run `npm run check -- campus` to walk across the approaches in both directions.

## Parking at the Oval

The street ends in a one-way loop. [Santa Clara County's 2025 aerial survey](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) shows angled parking along both edges, several short gaps and a long break in the outside row for the Marguerite stop. The geometry uses these breaks and the angle of the stalls. Models, colors, exact spacing and occupancy are illustrative. The game ships without the aerial imagery.

`geo/stanford/oval.py` projects the stripe polygons onto the road triangles and writes `oval.json` with one record per occupied space. `mac/CampusParking.hh` fits each car at its four wheel contacts. The same shapes block the camera and player and go into the routing and circulation checks.

## Marguerite

[Line P](https://transportation.stanford.edu/marguerite/p) and Stanford Transportation's [GTFS feed](https://transportation-forms.stanford.edu/google/google_transit.zip) locate the termini and show the direction around the Oval. The road and stop area follow the 2025 Santa Clara County aerial and the Stanford Open Campus Map. The shape and layout of the Campus Oval shelter are an interpretation of the rectangular roof in the aerial and the steel and glass campus [shelter standards](https://www.yumpu.com/en/document/view/38886133/bus-shelter-1-stanford-university). The fascia, wind screen, bench, sign locations and map are estimates. The small stop timetables excerpt the morning departures in the feed. The coaches, seat positions, glass and destination displays are original game models. The [36 × 11 inch interior cards](https://transportation.stanford.edu/getting-stanford/marguerite/advertise-marguerite) are original illustrations of campus destinations. The number of other passengers, cabin notices, lighting, seat fabrics and interior arrangement are interpretations.

The game drives a closed circuit. The slower stops, signals, queues, cyclists and turns affect the length of a ride. Service frequency, traffic volume and acceleration are tuned for exploring on foot. Campus grades use both wheel tracks, with separate pitch and roll. Both the passenger and the window use the same coach pose. The route check sweeps the front and rear corners past the curbs and tests for solid obstructions. See `mac/coaches.mm`, `test/lineP.mjs` and `test/lineP.mm`.

## Stanford Stadium

The goals, individual seating spans, sloping entry to the playing surface, end boards, light towers, ticket office, locker wing and concrete planter rings are registered to the Stanford Open Campus Map. The [stadium gate map](https://static.gostanford.com/custompages/pdf/facilities/14-stanford-stadium-services-gates-roads.pdf) and the [exterior photographs of Gate 2 and the south tunnel](https://commons.wikimedia.org/wiki/Category:Exterior_of_Stanford_Stadium) informed the arcade, cast letters, concrete wall, light globes and tunnel trusses. [Stanford Athletics' 2026 field photograph and facilities notes](https://gostanford.com/news/2026/07/27/things-to-know-stanford-stadium-2026) show the field markings, lights and ribbon above the lower seating bowl. [This view and seating reference](https://www.rateyourseats.com/stanford-stadium/seating/seats-with-backs) distinguishes the individual chairs between the 20s from bench seating.

The field, end zones, video board graphics, plaques and painted equipment are drawn during the build. The welcome display and small guide signs are game designs. Individual seat spacing, gate proportions, the underground passage, sideline equipment, and the shortcut down the wooded bank behind the ticket office are estimates. The tunnel and playing field are open to exploration in the game. There is no implication of public access to those areas in real life.

## El Camino and Galvez

The campus paths continue across the ramps and islands at the Embarcadero Road intersection. Their ends and the road deck come from the Stanford Open Campus Map. [Santa Clara County's 2025 aerial survey](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) guided the medians, planting gaps, turning lanes and path curves between the railway underpass and Churchill Avenue. Only local measurements are used here. The county images are not part of the game.

[Stanford Transportation describes the separate outbound bypass at the Arboretum roundabout](https://transportation.stanford.edu/news/circles-life-roundabout-way-safer-intersections-stanford). Inbound drivers circulate around the island. The return lane skirts it. The ramps, small sign and signal details, traffic timing, tree heights and species are estimates. The lane offsets have been fitted to the game's existing curbs. Cars and walkers are simulated. The guide is for exploring the game.

## Grass and fallen leaves

The campus map supplies the tree positions, crown shapes and planting groups. The [Trees of Stanford account of coast live oak](https://trees.stanford.edu/ENCYC/QUEagr.htm) helped distinguish the evergreen canopy from the valley oaks. The autumn colors, depth of litter and individual leaf shapes are approximations. The same leaf textures appear under the trees in town and on campus. Two trees at the east end of Galvez have been moved to the verge to keep the path open.

The grass and the leaves share a map of nearby ground height and slope. Tree bases thin the grass. The grass stays clear of walks and the football field keeps its mowing stripes and paint. Each leaf comes from a particular tree and has a fixed starting place, even at the edge of the current view. Leaves move for nearby footsteps and tires. Displaced leaves return to their starting positions when you leave the area.

## Courtyards

Some of the university's planting records follow the slope above sunken paths. During a native build, `mac/rooted.mm` matches the lowest part of each woody stem to the terrain, paving or planter below it. It also checks the base of low flowering plants. Running this tool with only the resource folder checks that a second pass leaves the positions unchanged.

The garden by the Green Earth Sciences Building keeps the university model's stairs, switchback and bridge. I reduced five crowns to leave the bridge clear, using the gap between the crowns in the [county’s 2025 aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) as a guide. The tree widths, division of the beds and stone edging are estimates. Two flight levels can occupy the same place on the map. The previous footstep determines which one you are on.

At [Florence Moore Hall](https://rde.stanford.edu/studenthousing/florence-moore-hall), the patio and both sets of doors come from the university model. The [Santa Clara County 2025 aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) gives the grouping of the umbrellas. The slatted seats, table settings and fabric panels are modeled by hand, with [a photograph of the FloMo umbrellas](https://commons.wikimedia.org/wiki/File:Stanford_University_red_umbrellas.jpg) as a visual reference. The older photograph shows a different arrangement. The furniture, levels of the curved stair and route through the foyer are approximate. The doors are open for exploration in the game. This area does not model access to the residences.

### Frost Amphitheater

The roof, radiating trusses, outline of the service court and curved grass terraces are from the Stanford Open Campus Map. The 2020 lidar returns beneath the canopy give an approximate 1.41 m rise from the lawn to the timber stage. We fitted the leading edge to this break in level. The height of the terrace crosswalk varies by as much as 79 mm from the model to ease the step onto the upper bank.

The [CAW photographs](https://cawarchitects.com/projects/higher-education/frost-amphitheater/), [Fisher Dachs gallery](https://www.fisherdachs.com/portfolio/stanford-university-frost-amphitheater/) and [Olson Steel construction photographs](https://www.olsonsteel.com/project/stanford-frost-amphitheater/) informed the exposed structure, access walk, end stairs and relative placement of the speaker arrays. [Kirkegaard describes the shape of the rear wall](https://www.kirkegaard.com/stanford-university-laurence-frost-amphitheater/). The stone courses, mortar and surface relief are procedural. The side passages, stair dimensions, catwalk details and stage fixtures are estimates. The instruments, cables, cases, curtains and lighting depict an imagined soundcheck. There is no concert recording.

For the three new photo stops, the garden label describes its location beside Green Earth Sciences. The game treats the terrace and stage as walkable at any hour. Real access can vary.

## Cantor Arts Center

The [Cantor](https://museum.stanford.edu/about) stands at Museum Way and Lomita Drive. The model uses the dressed granite stair profile from the Stanford Open Campus Map and drops a second set of treads in the forecourt mesh. Measurements from the 2020 USGS cloud and Santa Clara County's 2025 orthophoto guided the pavement edge, clearings, plinth and marker. Stair geometry, tree positions and the placement of fittings remain approximate.

The 2025 orthophoto and [entrance photograph](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=07-100) guided Museum Way. The two sidewalks reach the path beside Palm Drive, with ramps at the parking aisles. Vehicles use the stall boundaries from the open map, with an invented mix of makes and colors. The curb profiles, lamp fittings, road markings and individual plant positions are estimates.

[The museum's page for Deborah Kass's *OY/YO*](https://museum.stanford.edu/exhibitions/deborah-kass-oyyo) gives the sculpture's dimensions. The Y, the ring, the enamel returns and the feet were modeled in this project. [Stanford's art walk](https://news.stanford.edu/stories/2026/08/campus-art-walks), [the access guide](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=07-100), the [granite marker photograph](https://commons.wikimedia.org/wiki/File:Cantor_Arts_Center_sign.JPG) and a [public tour photograph](https://events.stanford.edu/event/copy-of-public-tour-cantor-highlights-3-pm-6575) helped establish the view up the steps. The three illustrated banners are original designs based on the [fall 2025 exhibitions](https://museum.stanford.edu/exhibitions/past-exhibitions). Their subjects overlapped that autumn. Their exact arrangement and graphics are imagined.

The [Salviati Architectural Mosaic Database](https://salviatimosaics.blogspot.com/2014/06/leland-stanford-jr-museum.html) and the [2023 view from the lawn](https://commons.wikimedia.org/wiki/File:Stanford_University,_Cantor_Arts_Center,_May_28,_2023_-_80.jpg) helped identify the wall panels. From left to right they show Rome, Painting, Architecture, Egypt, Cyprus, Sculpture, Archeology and Progress and Civilisation. The game uses licensed photographs for Rome, Painting, Sculpture, Archeology and the three panels over the doors. See [the image credits and reuse terms](../CREDITS.md#stanford). The other four scenes are drawings made for the model from the available views. The center glass and paired side doors follow a [second 2023 photograph](https://commons.wikimedia.org/wiki/File:Stanford_University,_Cantor_Arts_Center,_May_28,_2023_-_81.jpg). The hardware, mahogany color and lettering are estimates.

## B. Gerald Cantor Rodin Sculpture Garden

[The museum's garden history](https://museum.stanford.edu/exhibitions/b-gerald-cantor-rodin-sculpture-garden), the [map at the garden](https://commons.wikimedia.org/wiki/File:Map_of_the_B._Gerald_Cantor_Sculpture_Garden_at_Stanford_University.JPG), [the cypress terrace](https://commons.wikimedia.org/wiki/File:B._Gerald_Cantor_Rodin_Sculpture_Garden_01.jpg) and [the steps in May 2023](https://commons.wikimedia.org/wiki/File:Stanford_University%2C_Rodin_Sculpture_Garden%2C_May_28%2C_2023_-_78.jpg) guided this part of the campus. The two gravel surfaces and the connecting path use local measurements in the frame of the Cantor Arts Center. The 2020 USGS cloud gave a center for the circular landing, the height difference of about 63 cm, seat positions and the line of cypresses. Tree widths, individual slab joints, plaster tones and the exact extent of the gravel are estimates.

The three bronzes on the circular landing have separate geometry. The central model uses matching details from four photographs of the actual doors. It combines stereo depth estimates on the relief, silhouettes of the group above the lintel and a separately modeled frame. The fine modeling and the parts in deep shadow are approximate. *Eve* combines intersecting profiles from four more photographs with shapes fitted to the folded arms and legs. The [Toledo cast](https://emuseum.toledomuseum.org/objects/54863/eve) gives a height check. The mesh of *Adam* uses a scan of a different casting, scaled using [the Musée Rodin measurements](https://www.musee-rodin.fr/en/musee/collections/oeuvres/adam). The plaques are new labels for the game. See the [model and photograph credits](../CREDITS.md#stanford) for sources, changes and reuse terms.

The [garden elevation](https://commons.wikimedia.org/wiki/File:B._Gerald_Cantor_Rodin_Sculpture_Garden_03.jpg) shows a flat wall with two rows of three windows behind the doors. These replace an extra portico and steps on the west face of the survey building. The gallery door and crossed ironwork on the octagon follow the [view along the upper terrace](https://commons.wikimedia.org/wiki/File:B._Gerald_Cantor_Rodin_Sculpture_Garden_01.jpg). The lettering, spacing of the muntins, rain heads and stone moldings are interpretations.

The outdoor casts along the two gravel paths use separate sets of photographs of the Stanford installation. The camera fits use the top and bottom edges of the pedestals, shared landmarks on the bronzes and published dimensions of related casts. For most of the bronzes, two to four intersecting profiles supply the outer envelope. Others use shapes sculpted by eye from several views. Hand-built shapes separate limbs and recover details hidden in the shadows of those photographs. Contrast in the images supplies a small amount of additional surface relief. The game computes a bronze finish at run time. These are interpretations, with considerable uncertainty on the undersides and on the surfaces that faced away from the cameras.

The groups at the entrance use [the Met's account of *The Three Shades*](https://www.metmuseum.org/art/collection/search/207500), [the enlarged cast in Raleigh](https://collection.ncartmuseum.org/objects/4747/the-three-shades), and [the Musée Rodin account of *Meditation*](https://www.musee-rodin.fr/en/musee/collections/oeuvres/meditation-or-inner-voice). The version with arms and the version without have individual profiles and different heights. The lower platform for [*The Martyr*](https://collections.musee-rodin.fr/en/document/la-martyre-grand-modele/6385d6b305c32181005b78ae) includes the thin supporting slab beneath the figure. [*The Prayer*](https://www.metmuseum.org/art/collection/search/207559) and [*Cybele*](https://www.musba-bordeaux.fr/cybele) stand on opposite sides of the upper terrace. Plinth dimensions, orientation and tablet text are estimates.

The French Sculpture Census records dimensions for Stanford's [*Meditation with Arms*](https://frenchsculpture.org/index.php/Detail/objects/33327/lang/en_US), [*Meditation without Arms*](https://frenchsculpture.org/index.php/Detail/objects/33326/lang/en_US), [*Cybele*](https://frenchsculpture.org/index.php/Detail/objects/33451/lang/en_US), [*Fallen Caryatid Carrying Her Stone*](https://frenchsculpture.org/index.php/Detail/objects/33321/lang/en_US), [*Fallen Caryatid Carrying an Urn*](https://frenchsculpture.org/index.php/Detail/objects/33322/lang/en_US), [*Orpheus*](https://frenchsculpture.org/index.php/Detail/objects/33361/lang/en_US), [*Spirit of Eternal Repose*](https://frenchsculpture.org/index.php/Detail/objects/33365/lang/en_US) and [*Jules Bastien-Lepage*](https://frenchsculpture.org/index.php/Detail/objects/33357/lang/en_US). I used the recorded heights of 61½, 57½, 63, 52½, 49¾, 56, 76 and 69 inches respectively. For the monumental heads of [*Jean d’Aire*](https://frenchsculpture.org/index.php/Detail/objects/33288/lang/en_US) and [*Pierre de Wissant*](https://frenchsculpture.org/index.php/Detail/objects/33298/lang/en_US) I used the heights in the census and estimated the other dimensions from photos. The [monument to Claude Lorrain](https://www.frenchsculpture.org/index.php/Detail/objects/25678) uses the height of another casting.

On the upper path, [*The Walking Man*](https://www.meudon.musee-rodin.fr/en/musee/collections/oeuvres/walking-man-large-model) and the [large torso](https://collections.musee-rodin.fr/fr/document/l-homme-qui-marche-grand-torse/6385d6b705c32181005bc227) use the Musée Rodin dimensions. The irregular breaks along the shoulders and waist are approximations. The path follows the cypresses past both portraits, turning around the planting strip at the far end. The three stone seats on the round landing use the point survey. The arched wooden benches and picnic table follow the garden photographs with estimated dimensions and locations.

## Hoover Tower

The centre walk from the fountain uses the light borders and aggregate panels visible in the [2025 county orthophotography](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer). The meeting with the cross path, the lighting piers and the apron are aligned to the Stanford Open Campus Map. Ground returns in the [USGS elevation survey](https://www.usgs.gov/3d-elevation-program) put the walk at about 4.34 m and the entry platform at 6.04 m in game coordinates. The two flights retain the survey mesh's plan, with thirteen equal rises between those levels. The paving joints and the precise tread heights are estimated. The [campus guide](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=03-100) distinguishes this stair on the mall from the side entry opposite Traitel.

The stone surrounds and bronze door divisions follow the [Hoover Institution’s view of the arch](https://hoover-s3-website.s3.us-west-2.amazonaws.com/s3fs-public/content/paragraph/banner-second-level/2022-04/hoover-tower-entrance.jpg). [Xingzhou Liu’s August 2026 photographs](https://acrosshomes.com/landmarks/hoover-tower) show the central handrail, paired columns, diamond-cut borders, address and stepped base. A [wider view in The Clio](https://storage.googleapis.com/clio-images/large_41949.107125.jpg) helps locate the two lamps. The stone sections, lantern profiles, weathering and brass hardware are estimates made to fit the surveyed opening. The paper notices are new artwork summarising the [visitor guide](https://www.hoover.org/visit-us-hoover-tower) and campus guide. No pixels from the reference photos are used.

### Inside the tower

The [visitor guide](https://www.hoover.org/visit-us-hoover-tower) and [Stanford accessibility map](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=03-100) establish the entrance, two galleries, elevator and fourteenth-floor observation deck. Photographs of the [Herbert Hoover Room](https://commons.wikimedia.org/wiki/Category:Herbert_Hoover_Room) inform the timber ceiling, glass showcases, benches, radio equipment and chronology. For the exhibit on the other side of the lobby, see [Choosing Freedom](https://www.hoover.org/library-archives/histories/choosing-freedom) and the [gallery photographs](https://www.hoover.org/about/reports/2026/broadening-hoovers-public-impact.html). These displays can change. The room widths, orientation of individual cases and layout around the doors are estimates.

The cases contain original labels based on [Hoover at 100](https://histories.hoover.org/hoover-100/) and the [institution timeline](https://www.hoover.org/about/hoover-story/timeline). The [print credits](../CREDITS.md#prints-in-hoover-tower) identify the historical material. The model of the elevator uses [the Otis car](https://www.youtube.com/watch?v=i2DFl52ZRY0) as a reference. Its dimensions, travel time and indicator are approximations for the game.

The [illustrated exhibition guide](https://histories.hoover.org/choosing-freedom/main/) identifies four Japanese-language newspaper issues and the four photographs from Manzanar. Follow the display to the right in the Lou Henry Hoover Room. The photographs, front pages and issue dates follow the catalog. The mounts, room labels, tablet lettering, caption cards and painted concrete are modeled for this walk. The Herbert Hoover Room banners show historical material from the Library of Congress. Their subjects and hanging order are an interpretation. The gallery may have a different show when you visit.

To repeat the checks at the doors and displays, run `npm run view -- cases --out build/views/cases` from `work`. The two room names should fit on the flat part of the plasterwork. Look for the reflection of the entrance moving across the stone slabs, clear glass over the newspapers and no foliage in either wing. The test in `test/datePalms.py` checks the two distance levels of the four courtyard trees against the gallery walls.

Views of the [observation deck](https://commons.wikimedia.org/wiki/Category:Hoover_Tower_-_Observation_deck) and [carillon](https://commons.wikimedia.org/wiki/Category:Hoover_Tower_Carillon) guided the eight arches, safety screen, central room, keyboard and hanging bells. See the [history of the carillon](https://www.hoover.org/events/history-hoover-carillon) and [TowerBells inventory](https://www.towerbells.org/data/CASTANFO.HTM). The game models the ring and decay of one low C in `mac/BronzeStrike.hh`. Stepping out on the deck cues the sound so a visitor can hear it during a short walk. The actual performance schedule varies.


## Bing Concert Hall

[Stanford Live](https://live.stanford.edu/your-visit/venues/bing-concert-hall/) and the [campus access guide](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=08-650) describe the hall, the ticket entrance and the public spaces. The [architect’s photographs and drawings](https://ennead.com/work/bing/) locate the inset glass doors, sloping light wells, acoustic locks, choral terrace, stepped aisles and suspended sound reflectors. The [landscape contractor](https://mcguireandhester.com/bing-concert-hall/) describes the stone mulch and bamboo. The row of London planes is fitted to the opening between the trees in the 2020 airborne survey. The individual stems and branches are estimates.

The 842 places in the main chamber are a playable interpretation of the [seating plans](https://res.cloudinary.com/dopulypdj/image/upload/v1708636220/Bing_SeatingMaps_Trio.jpg) and the [Nagata Acoustics section](https://www.nagata.co.jp/wp-nagata-corp/wp-content/uploads/2024/07/Stanford-BCH_REV.pdf). The game chooses one stage configuration, with the lifts stepped behind a single grand piano. The geometry of the chair shells, individual row counts, stair heights, timber ribs and plaster reliefs is estimated. The signs and program artwork are made for this model. Service counters and loose furniture are arranged to suggest a reception before a recital. The backstage wing, studio level and elevator interior are outside the walk.

From `work`, run `npm run view -- bing --out build/views/bing` to compare the approach and the stage. Run `npm run check -- campus recital` to walk both aisles from the actual map stop. The contact checks also follow the routes to the side entrance and around the perimeter of the lobby. The tests use both the entrance bearing and the separate axis of the seating bowl.

The concert grand is an original model in this stage setting. Its tuning runs from A0 to C8. The virtual instrument generates a tone for each key from a bank of damped oscillators and a hammer transient. The stage reverb and individual string parameters are estimates. The hall has no recorded performance. Keys, the sustain pedal and the player's wrists are animated. The figure positions its hands over groups of notes, with a reach limit on wide intervals. The individual fingers have a fixed curl. An offline render through [AVAudioSourceNode](https://developer.apple.com/documentation/avfaudio/avaudiosourcenode) checks the device-independent output with no speaker playback.


## Computing and Data Science

At 389 Jane Stanford Way, the game follows the south walk down to CoDa’s garden court, through the Hive and out to Shivakumar Courtyard on the way to the Sapp Center. The two wings, the glazed link and the seven outdoor steps come from the Stanford Open Campus Map. The upper tread ended above the adjoining paving in the survey. The new landing joins it to the higher walk. The [county’s 2025 aerial survey](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer), [CMG’s landscape plan](https://www.cmgsite.com/places/stanford-computing-and-data-science-building/) and [Stanford’s description of the north court](https://datasciencemajor.stanford.edu/events/matcha-mingle-october-16th) helped place the paths. Grades between the surveyed surfaces, tree adjustments, bamboo beds and bicycle parking are estimates.

[LMN Architects](https://lmnarchitects.com/project/computing-and-data-science-building-stanford-university) and [Stanford’s opening photographs](https://news.stanford.edu/stories/2025/02/coda-marks-new-era-for-computing-and-data-science-at-stanford) show the crossing flights, transparent walls, study areas and red perforated screens. The game opens both pairs of doors and connects the first floor to three upper galleries. The basement and private rooms are outside the walk. The landings and tread dimensions are fitted to the surveyed window bays. The red screens carry an original binary pattern. Five pieces of suspended glass mark [Camille Utterback’s *Fathom*](https://arts.stanford.edu/for-visitors/public-art/fathom/). The model omits the painted images and interactive projections.

The [architects’ café photographs](https://world-architects.com/es/lmn-architects-seattle/project/computing-and-data-science-coda-stanford-university), [Marlowe study booths](https://marlowe-research.stanford.edu/), and [Stanford Engineering’s garden court rendering](https://engineering.stanford.edu/get-involved/support-engineering/funding-initiatives/computing-and-data-science-coda) guided the counter, timber ceiling, high backs and outdoor colors. [Voyager Craft Coffee](https://voyagercraftcoffee.com/locations) lists its CoDa café and publishes a [menu](https://voyagercraftcoffee.com/food-menu). The service area is scenery. The signs, study notes and arrangement of loose furniture are interpretations. The game uses original geometry and lettering throughout these additions. No reference photographs are embedded.

From `work`, run `"$PY" test/coda_walk.py` in the Stanford environment with `STANFORD_SOURCE` pointing to the local map. It builds only the building and its ground layers in a temporary folder. Run `"$PY" test/coda_walk.py build/ready` to check the shipped survey with its trees and parked cars. Both runs use the game’s native movement and camera tests. Use `python3 mac/view.py coda-courts --jpeg` to check the two approaches, glazing, gallery, register and tables. The register is aligned to the seven taps in the service animation. The café is a public sitting area and has no ordering menu.

The chair approaches come from `node test/coda_seats.mjs --points`, which reads the same table layout as the model.

## North Service Road and the Gates walk

The [Bass Biology access guide](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=07-440) directs visitors from Campus Drive between Bass and Gates to North-South Axis. Stanford’s [July 2019 site plan](https://maps.stanford.edu/ada/pdf/ADAMAP07-440.pdf) locates North Service Road, the turn toward Bass and the stair opening beside the walk. [Gayner Engineers](https://www.gaynerengineers.com/bass) describes the below-grade loading dock beneath the landscaped plaza and café. The walk continues across the axis past [Annette’s Café](https://humsci.stanford.edu/feature/blend-annettes-cafe-open-stanford) toward Sapp and CoDa.

The [2020 USGS Santa Clara County point cloud](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) gives two distinct profiles. Near the east end, the Gates walk stands about 5.6 m above the delivery lane. Ground returns on the north bank descend with the drive. Returns on the southern parapet outline its broad cap. The approach, landings and overlapping flights at the east end follow the cloud and the [2025 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer). The treads and rails are fitted to the measured opening. The paving joints, drain, door details and planting positions are estimates. Both service entrances are closed in the game. The underground dock interior is outside the playable area. These additions use original geometry.

From `work`, run `"$PY" test/north_service_walk.py` in the Stanford environment for an isolated check of the two grades, wall and camera clearance, switchback stairs and connections to CoDa and the Science and Engineering Quad. After baking the survey, trees and paths, run `"$PY" test/north_service_walk.py build/ready` to check the complete district. With `paths.bin` present, the test asks the native planner for directions from Campus Drive to North-South Axis, Bass and CoDa, then walks those routes in both directions to check the chosen grade and clearance.

## Jen-Hsun Huang Engineering Center

The [Stanford access plan for 04-080](https://maps.stanford.edu/ada/pdf/ADAMAP04-080.pdf) shows the terrace east of the octagonal rotunda, its two stair runs and the public route between the wings. The game keeps the Stanford Open Campus Map shell, reopens the upper way through the end arches and restores the lower court. The [campus access guide](https://maps.stanford.edu/ada/building-ada.cfm?facil_id=04-080) describes an indoor elevator as the only step-free route down to the terrace. The game keeps the upper walks connected. Both outdoor descents use stairs. The rotunda doors, elevator and NVIDIA Auditorium interior remain closed.

The [2020 USGS elevation returns](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) and [2025 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) place ten grass terraces between two banks of five deeper tree beds. The court sits about 4.6 m below the east landing in the game. The treads, upper passage and thresholds are fitted to the existing building. [Stanford’s garden tour photograph](https://lbre-sites-prod.stanford.edu/Story_Map/Garden_Virtual_Tour/Photos/SEQGuidePic-6.jpg) and the [School of Engineering stair photograph](https://engineering.stanford.edu/prospective-graduate-programs) informed the stone seats, recessed lights, handrails and planting.

Three umbrella tables near the northern windows follow [Tim Griffith’s photographs for RMA Studio](https://rma.studio/huang). A fourth by the southern arches follows the [Institute for Computational and Mathematical Engineering courtyard photograph](https://icme.stanford.edu/get-involved/visit). The layout combines those views. Furniture positions, the glazed bays, rail sections, plant roots and paving pattern are estimates. The additions use original geometry and a generated paving texture. No reference photographs are embedded.

From `work`, run `"$PY" test/huang_walk.py` in the Stanford environment or `"$PY" test/huang_walk.py build/ready` for the complete campus. The test checks clearance at the map arrival, both upper routes, every riser, the lawn landings and every open seat approach returned by `node test/huang_seats.mjs --points`. When `paths.bin` is present it also follows fourteen routes from the native planner.

## Shriram Center and the west entrance to the Science and Engineering Quad

In a build from this source, press **M**, then **Tab**. Type **Shriram** and press **Space**. Take the stairs to the garden and walk to a free bench by the trees. Press **Q** to sit down. The route beside the benches runs under the stairs. The doors around the garden stay closed.

The [Stanford access guide](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=04-060) and [entrance plan](https://maps.stanford.edu/ada/pdf/ADAMAP04-060.pdf) locate the public approaches to 443 Via Ortega, opposite the Yang and Yamazaki Environment and Energy Building. The game keeps a level route between the two galleries and a separate walk around the sunken garden. The gallery openings and thresholds fit the existing Stanford Open Campus Map buildings. The doors stay closed. The lower garden is accessible by the outdoor stair.

[Trees of Stanford](https://trees.stanford.edu/ENCYC/WASro.htm) identifies the 24 Mexican fan palms at the west gateway. The [2020 USGS elevation returns](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) and [2025 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) informed the two rows of palms, the six garden trees and the roughly 5.6 m drop to the terrace. The two flights of 22 and 15 risers are a fit to that profile. The path beneath the landing stays at garden level.

Views from the [Helix Group](https://helix.stanford.edu/) and [Bryant Lab](https://bryantlab.stanford.edu/contact) informed the stone palm beds, arched portico, sign and wooden benches around the lamp. The [ExHILP photograph](https://web.stanford.edu/group/pulse_institute/exhilp/img/shriram.jpg) and [Tarpeh Lab event photograph](https://waste.stanford.edu/events/winter-2022-trash-talk-series-conversation-tarpeh-lab-person) informed the stair rails, glazing, hedge and slatted sitting edge below. The rail sections, paving pattern, smaller plantings, seat spacing and parked bicycles are interpretations. These additions use original geometry and a generated paving texture. No reference photographs are embedded.

From `work`, run `"$PY" test/shriram_walk.py` in the Stanford environment. Pass `build/ready` to include the rest of campus and follow 22 trips from the native planner. The test checks the bike approach, nine doorways, each riser in both directions, the walk beneath the stair, the guardrails and camera clearance. It reads the seven player approaches and three visitor positions from `node test/shriram_seats.mjs --points`.

## Spilker Engineering and the east oak amphitheater

Press **M**, then **Tab**, type **Spilker** and press **Space**. From the main entrance, follow the covered walk downhill to the east lawn. The stair on the Huang side of the oak leads to the lowest of five stone rings. Press **Q** by a free seat to sit down. The two small trees west of the entrance have wooden benches around them.

The [Stanford access guide](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=04-040) places the main doors of 348 Via Pueblo opposite Huang. The [access plan](https://maps.stanford.edu/ada/pdf/ADAMAP04-040.pdf) shows how the public walks meet the gallery. The [2020 USGS elevation returns](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) and [2025 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) informed the 4.6 m extension of the Stanford Open Campus Map gallery into the plaza. The arcade descends about 1.3 m from west to east. Visitors can cross the arcade and reach the paired doors. The building stays closed.

The [Stanford Engineering centennial](https://engineering100.stanford.edu/stories/designing-for-the-future), [OFFICE 52](https://www.office-52.com/work/spilker-engineering-and-applied-sciences-building/) and [Stanford Student Services](https://studentservices.stanford.edu/my-finances/understand-your-student-bill-payment-system/your-financial-account-details) photographs informed the lettering, red bronze frames, tree wells, lamp, planted bed and back-to-back slatted benches. The bench spacing, light fixture, parked bicycles and autumn planting are interpretations. The game uses original geometry and generated textures for these details. No reference photographs are embedded.

[Stanford’s garden tour](https://visit.stanford.edu/sites/g/files/sbiybj35161/files/media/file/self-guided_tour_of_stanford_gardens.pdf#page=11) describes the two coast live oaks with amphitheaters in this quad. The eastern stair follows the ten existing 15 cm risers. Its edges and handrails move out by 13 cm on each side to keep a route open on the game’s navigation grid. Four player seats on the low inner edge and twelve on the wood benches share the same layout as the six seated visitors.

From `work`, run `"$PY" test/spilker_walk.py` in the Stanford environment to check the 17 arches, gallery grade, approaches to the doors, oak stair, seat heights, camera clearance and the continuous walk along the east lawn to Huang. Pass `build/ready` to include the trees and 56 native planner trips, including return journeys to Huang, Shriram, CoDa and the Main Quad. The test reads the visitor and seat positions from `node test/spilker_seats.mjs --points`.

### Oak branches

In the near models, the bark on some tight bends of the coast live oaks and valley oaks folded through itself. The importer now rounds the bends while keeping the original shoot and fork attachment points inside the branch, then carries the bark around the bend without twisting it. Leaf geometry, smaller shoots and the number of triangles stay the same. In the same environment run `"$PY" test/oak_geometry.py` to check the bark seams, attachment points, normals and triangle orientation against the ten source models. Use `"$PY" mac/view.py spilker` for views from both levels of the amphitheater.

## Varian courtyard and the Physics walks

Press **M**, then **Tab**, type **Varian** and press **Space**. The tables sit against the laboratory under three red umbrellas. Press **Q** by a free chair to sit. Follow the aisle toward the Main Quad to find the wide steps down to Lomita Mall. Turn left before the steps for the ramp to Via Pueblo. The palm walk on the other side of Physics leads west to the Science and Engineering Quad.

The Stanford guides for [Varian](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=04-520) and [Physics and Astrophysics](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=04-470) and the [access plan](https://maps.stanford.edu/ada/pdf/ADAMAP04-520.pdf) place the stairs at the main Varian entrance and the ramp at the northeast corner. The ramp serves the raised courtyard shared by both buildings. The [county architectural study, p. 80](https://stgenpln.blob.core.windows.net/document/SU_2018GUP_App_Vol4_pt2.pdf#page=80) dates the south addition to 2005 and the ramp to 2008. The game covers the outdoor walks. The [card access doors](https://physics.stanford.edu/resources/varian-building-management) stay closed.

The [2020 USGS elevation survey](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) and [2025 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) informed adjustments to the Stanford Open Campus Map walls, the setback of the low connector and the location of the three shades. The Via Pueblo threshold sits about 1.36 m below the patio. The ramp rises about 1.5 m with a level landing midway. South of the courtyard a smaller stair climbs nearly a meter between the hedges to the east entrance of Physics.

Stanford Physics photographs from the [2024 alumni reception](https://physics.stanford.edu/events/photos-2024-physics-alumni-reception) and [2025 reunion](https://physics.stanford.edu/photos-alumni-reunion-2025) informed the courtyard seating, umbrellas and finishes. Riser counts, railings, door hardware, lettering, furniture and planting details are approximations. All added geometry and lettering were made for the game. No reference photographs are embedded.

From `work`, run `"$PY" test/varian_walk.py` in the Stanford environment to check the ramp, four stairways, five pairs of doors, paths, seat heights and camera clearance. Pass `build/ready` to include trees, 40 local planner trips and eight trips to and from CoDa, Spilker, Huang and the Main Quad. The test reads the nine open chairs and three visitors from `node test/varian_seats.mjs --points`.
