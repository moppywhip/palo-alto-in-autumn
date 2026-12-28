# Hamilton on foot, Webster to Byron

The models share the project’s city building survey, [Santa Clara County aerial survey](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) and 2020 USGS 3DEP point cloud. The photographs below are visual references. The game ships original meshes, lettering and materials, without imagery from these street sequences.

## First United Methodist Church at 625 Hamilton

The [concrete restoration project](https://www.icri.org/wp-content/uploads/2023/12/Merit-First-Palo-Alto-2020.pdf) records 73 feet for the concrete panels and 1,500 colored inserts. The laser survey rises to 22.2 m, with a slight crown in the longitudinal section. Reflectance and height profiles distinguish tiled triangles from the folded window panels. Six bays on either side lean out further around the center. A fan closes the north end. There are 1,500 modeled recesses at near detail. Their precise arrangement and coloring are an interpretation.

The [church visitor page](https://firstpaloalto.com/getting-here/) identifies the two street approaches, patio and parking lot. Compare the [front screen](https://www.mapillary.com/app/?pKey=1127157901862250&focus=photo), [Webster folds and entrances](https://www.mapillary.com/app/?pKey=3842441076019080&focus=photo), [Hamilton colonnade](https://www.mapillary.com/app/?pKey=615612824302943&focus=photo), [Byron wall](https://www.mapillary.com/app/?pKey=1852555182214510&focus=photo) and [lot approach](https://www.mapillary.com/app/?pKey=1251907666107323&focus=photo) in the public Mapillary sequences. The patio is traversable. The sanctuary and classrooms are closed. Glimpses through the glass, changeable banner, planter and paving details are approximate. The planted court is modeled at path level, without the lower service wells visible in some laser returns.

Run `node test/firstMethodist.mjs` in `work` to check the three detail levels, ridge, light count, footprint, sidewalk, door approaches, patio, classroom aisle and third-person camera.

## The Hamilton, 555 Byron

The [city’s multifamily tour guide, page 2](https://www.paloalto.gov/files/assets/public/v/1/planning-amp-development-services/north-ventura-cap/20200108_multifamilyhousing_pa_tourguide%5B1%5D%5B1%5D.pdf#page=2) dates the 36-unit building to 1997. The four-storey wing steps down above Hamilton. A single-storey pavilion meets the corner. The two date palms follow the 2025 aerial. The older laser data also shows a third crown, now gone. The survey resolves the north drive dropping about 3.2 m between sidewalk and gate. A full-depth opening in the ground mesh lets the player follow that grade.

Public Mapillary views by pixelpete from January 2025 show the [north drive](https://www.mapillary.com/app/?pKey=953939513497952&focus=photo), [railings and dormer over the entrance](https://www.mapillary.com/app/?pKey=1251907666107323&focus=photo), [low pavilion](https://www.mapillary.com/app/?pKey=9534786853219109&focus=photo), [Byron corner](https://www.mapillary.com/app/?pKey=571313076055633&focus=photo), [path through the hedge](https://www.mapillary.com/app/?pKey=521734660273873&focus=photo), [paired loggias](https://www.mapillary.com/app/?pKey=1124750209384786&focus=photo) and [side seen over the lot on Middlefield](https://www.mapillary.com/app/?pKey=1138680834574336&focus=photo). The roof hips, parapets, wings, setbacks and window proportions use the street views together with the county and federal surveys. The lettering, lighting, shutter positions, obscured elevations and garden details are interpretations. The private garage and apartments are closed.

Run `node test/byron555.mjs` to check the street loop, ramp, three arches, path to the garden door, collision surfaces, tree count and all three mesh resolutions. The fixed-eye Metal rotation check is in `test/pan.mm`.


## 515–519 and 523 Webster

At 515–519, one building spans both records in the lot survey. Compare the [2018 city packet](https://www.cityofpaloalto.org/files/assets/public/agendas-minutes-reports/agendas-minutes/city-council-agendas-minutes/00-archive/2018/doc-letters-5-14-2018-set-2-of-2.pdf#page=125), [McNellis photographs of the completed project](https://mcnellis.com/selected-projects/webster/) and [views from Webster, above the roof and at the gates](https://www.websterstreethomes.com/515-webster-st). A projecting stack, open dining room and narrow upper balcony sit behind the deeper lower terrace. The garage entrance faces the southern part of the frontage. The original two-lot interpretation placed the driveway at the other end. The roof and parapet are roughly 10.8 and 11.9 m high. The small plaque reads ANNO 2019.

[From the drive](https://www.mapillary.com/app/?pKey=1432962521477609&focus=photo) and [from the church side](https://www.mapillary.com/app/?pKey=636870985347207&focus=photo), the white house at 523 has three windows beside a recessed porch, a chamfered bay with a diamond top light, a projecting front dormer and clipped shrubs. The main roof falls from 7.25 to about 3.8 m. Its north side continues in a shallower pitch over the three windows facing the lawn. The paved walk south of the yard continues past the back of the sanctuary.

The two entrances and curb ramps follow the visible parking and paving. Furniture behind glazing, the sides away from the street, the rear garage doors and parts of the planting are interpretations. Both buildings are exterior landmarks. Run `node test/websterHomes.mjs` to exercise the two driveways, garden path, sidewalk and church passage. The test checks measured heights and prevents a second shell from returning along the unit line.


## The east side of Webster south of Hamilton

Work from the Hamilton corner toward Forest. At sidewalk height, the white and cream dormers can be easy to confuse. The red roof with a front fanlight, the spacing between driveways and the backs of the roofs in the county image help connect each view to the correct building. These public Mapillary views were photographed by pixelpete in January 2025.

* [601 Webster](https://www.mapillary.com/app/?pKey=1346199216827891&focus=photo) has pairs of shutters, a low garden fence and a louvered dormer. [The Hamilton side](https://www.mapillary.com/app/?pKey=1321436725648272&focus=photo) and [the view across the street](https://www.mapillary.com/app/?pKey=1127157901862250&focus=photo) inform the bay, planted strip and driveway to the double garage. The two larger crowns and one smaller tree on this side follow the laser returns and street photos.
* [601 and 611](https://www.mapillary.com/app/?pKey=1624685118253228&focus=photo) and [611 and 621](https://www.mapillary.com/app/?pKey=487201754399088&focus=photo) show the stucco porch, blue door, cordyline at the curb and the change in setbacks. [621](https://www.mapillary.com/app/?pKey=1816243695872407&focus=photo) has two recessed entrances under one roof and a three-window dormer. A second walk runs off the driveway.
* [627](https://www.mapillary.com/app/?pKey=1764949710737718&focus=photo) has cedar shingles and diamond panes in the dormer and front windows. [The approach from the street](https://www.mapillary.com/app/?pKey=1664336397511744&focus=photo) curves around the hedge. The back half of the roof has a shallow slope parallel to the ridge, reconstructed from the laser heights.
* [637](https://www.mapillary.com/app/?pKey=391187120724051&focus=photo) has a red roof, white fence, fanlight and glazed corner. [Looking along the front](https://www.mapillary.com/app/?pKey=28064568773191633&focus=photo) gives the spacing of the window frames and posts. A tree partly covers [the gable at 643](https://www.mapillary.com/app/?pKey=574089395433811&focus=photo).

The planting, partly hidden entrance on Hamilton, vehicles, side windows, back doors and garage fronts are interpretations. The paths and stairs support walking up to each entrance. Stair heights are smoothed underfoot for the camera. The houses are closed.

Run `node test/websterSouth.mjs` to check all six houses and seven outbuildings, the traversable steps, seven approaches, four curb cuts, fences and paths beside the parked cars. Run `node test/eastVisits.mjs` for guided approaches, map keys and photo subjects, including the routes between this block, the church, Cowper Inn and Lincoln Avenue.


## South side of Hamilton, 620–644

The front of [620](https://www.mapillary.com/app/?pKey=907981928119496&focus=photo) has a shallow roof over a narrow upper storey, three window groups, dark leaders, a low court wall and dark upright plants. Compare [the side driveway](https://www.mapillary.com/app/?pKey=652296567132692&focus=photo) with [the neighboring white house and the canopy in front](https://www.mapillary.com/app/?pKey=615612824302943&focus=photo). The roof crests are about 7.6 m at 620 and 6.6 m at 626. The model keeps the step in the west hip at 626. The green tree beside the side wall of 620 uses an evergreen oak form as an estimate. The surveyed street trees are separate.

The laser survey shows the [636–642 group](https://www.zillow.com/b/640-hamilton-ave-palo-alto-ca-BPYD2V/) in section. The pavement drops to about 1 m below the neighboring lots. A second set of returns about 1.6 m above street grade continues horizontally under a flat roof about 4.4 m high. The drive continues past the cutout in the side of the building. The rear roof rises to about 5.6 m. The game removes part of the two ground tiles and lays new sloped surfaces in the opening. The front and side projections in the county image are modeled with projecting beams. The layout of the posts, lighting, parking, railings, stairs, numbering and window divisions is inferred.

[644](https://www.zillow.com/homedetails/644-Hamilton-Ave-Palo-Alto-CA-94301/300472443_zpid/) is a one-storey house with two joined hips, a side setback and a separate rear roof. The narrow low strip along the sidewalk has a gap near the front walk. Its pickets, plants, exterior finishes, windows and door are interpretations, as are the obscured sides, rear units and garage doors across this group. The playable areas include the sidewalk, drives, entries and court. The private interiors stay closed.

Run `node test/hamiltonHomes.mjs` in `work` to exercise the five curb cuts, grade changes, wall openings, vehicle heights, porch approaches and walk beneath the apartments. The test checks for older grass surfaces left behind at the two terrain cuts.
