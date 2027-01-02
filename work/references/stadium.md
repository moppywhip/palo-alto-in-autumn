# Earl Hansen Viking Stadium

The lawn at Tower Drive and the stadium are two separate map stops. **M → V → Return** follows a route past the tall entrance and out to the longship. **M → V → Space** starts by the west-side drop-off.

## Reference views

- The [alumni photo of the iron entry](https://www.palyalumni.net/000/6/3/3/34336/userfiles/image/IMG_0250.jpeg) shows the longship crest, open leaves, lamps, paired central piers, brick apron, bike hoops, benches and low dividers under the trees.
- The [Class of 1961 view of the second entry](https://www.paly61.com/000/0/3/1/17130/userfiles/image/IMG_0253.jpeg) shows the tile cap, eaves, square window and the name split across a stucco opening. These are four actual openings in the mesh. The raised letters were generated from the bundled Fraunces face under the [SIL Open Font License](../vendor/press/fraunces/LICENSE).
- [Paly Athletics](https://www.palyathletics.com/) supplies a [facilities map](https://sportshub2-uploads.vnn-prod.zone/files/sites/782/2021/09/22210538/Facility-Map.jpeg) and a [field-level photograph](https://5starassets.blob.core.windows.net/photogallery/2635290/fe70345e-e193-4939-9ec6-f1cdc619040c_1920x1080.jpg) of the aluminum stands and press box. [Facilitron’s field page](https://facilities.facilitron.com/5dddbd1ebf19a10037d10d05) shows the stripe pattern, letters, end zones and jump areas.
- The school district’s [facilities archive](https://facilities-archive-2018.pausd.org/high-school/palo-alto-high-school.html) and [annual facilities report](https://nusd.org/wp-content/uploads/2021/05/PAUSD-2018-2019-Annual-Report.pdf#page=10) describe concessions, ticket sales, restrooms, picnic areas and both sets of bleachers.
- A [Churchill-side photograph](https://hoodline.com/2023/12/false-alarm-at-palo-alto-high-school-gunman-turns-out-to-be-man-with-cell-phone-police-confirm-no-threat/) shows the rounded brown Howard C. “Hod” Ray Athletic Field panel and trees against the chain-link fence.

## Registration and limits

The campus base uses the city footprints, 2020 USGS 3DEP elevations and Santa Clara County aerial imagery. The pitched tower is building 63585. Building 63584 has two roof axes and a low shelter next to the queue. The athletic field has a slight rotation relative to the surrounding buildings. The two goalpost bases, four lighting towers, end of the home bleachers, scoreboard and roof returns informed placement. The track uses a 400 m inner measuring line 30 cm out from the curb. The lane spacing, stair counts and curvature are fitted for this model.

The number and colors of shutters, exact field sign location, shape of small lettering, fence breaks and placement of loose equipment are estimates. The scoreboard is unlit. The open gates, nine runners, practice pace, spectators and their clothing are fictional. The model makes no representation about actual campus access or hours.

## Reproduction

Run `node test/athletics.mjs`, `node test/stadium.mjs` and `node test/practice.mjs` in `work` to exercise the lanes, stair runs, both archways, walking routes and runner motion. The native self-test checks the V shortcut and arrival camera. The usual build uses the checked-in ground surfaces and letters. Editing their source definitions calls for rebuilding with `python3 geo/paly.py` (Shapely) and `node geo/typeset.mjs` respectively.

## Churchill entrance and stadium drive

From Churchill, take the drive between the playing fields. The two-way cycle path runs along the stadium fence, with a narrow painted buffer and posts between it and the cars. The path by the tracks meets the curb return at the southern end. The double yellow line and two parking entrances follow the bend toward Hansen. The entrance apron slopes down to Churchill.

[Santa Clara County’s 2026 aerial imagery](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2026/ImageServer) guided the widths, tree locations, walking paths and parking geometry. [Paly’s arrival information](https://www.paly.net/campus-life/getting-to-school) describes the school approaches. The game keeps this route open. The curb grades, post spacing, pavement wear and parked cars are interpretations.

From `work`, run `"$PY" geo/stadium_drive.py` with Shapely after updating `quad.js`. This regenerates the small overlay in `geo/stadiumDrive.js` and checks that it is still cutting the intended source polygons. Run `node test/stadium.mjs` for drive, cycle track, curb return and gate checks. Run `"$PY" mac/view.py churchill-gate` for the rider's view and the joining paths.
