# 2600 El Camino Real

The late-2025 reference date includes BMO at street level and the WilmerHale name above it. The office is city roof 65650. Its detached three-level garage is 67573. All coordinates below are metres in the California Avenue frame in `src/calAshPlan.js`.

## Evidence

- [Chang Architecture, 2600 El Camino](https://www.changarchitecture.com/projects/2600-el-camino) has the as-built set by the design team. The frontal photograph numbered 52 resolves the column bays and changes of depth. Views 04, 11 and 55 show both ends of the white frame, projecting beams, dark shades and bright orange pots. Details 19, 26 and 45 cover the south return, terrace corners and rear walk between the office and garage.
- [DCI Engineers](https://www.dci-engineers.com/work/2600-el-camino-real) confirms the four floors, reused underground parking and separate three-level, 92-space structure. [South Bay Construction](https://www.sbci.com/projects/2600-el-camino-real/) provides another record of the finished project.
- The [2015 architectural review packet](https://www.cityofpaloalto.org/files/assets/public/v/1/agendas-minutes-reports/agendas-minutes/architectural-review-board/archive-table-layout-2011-and-newer/2015/id-6072.pdf) explains the two driveways, buried parking and position of the replacement deck over the older ramps. The proposed single deck in that document was superseded. The built form follows the engineer's count and the surveyed upper deck.
- [BMO branch listing](https://usbranches.bmo.com/ca/palo-alto/bmo121/) and [WilmerHale Palo Alto](https://www.wilmerhale.com/contact-us/palo-alto) identify the tenants. The public street photographs establish the visible signs and the location of the ATMs.
- Mapillary, zerow_org, 18 October 2025. [North driveway, ATM and cafe side](https://www.mapillary.com/app/?pKey=821857200494730&focus=photo&x=0.336&y=0.527&zoom=0.021), [bank frontage](https://www.mapillary.com/app/?pKey=784062314440930&focus=photo&x=0.356&y=0.467&zoom=0.029), [2600 entrance](https://www.mapillary.com/app/?pKey=1120121653633774&focus=photo&x=0.286&y=0.474&zoom=0.022), [south planter and lamp](https://www.mapillary.com/app/?pKey=829985942901756&focus=photo&x=0.499&y=0.476&zoom=0.04), [hydrant and two-way drive](https://www.mapillary.com/app/?pKey=665254656390269&focus=photo&x=0.369&y=0.512&zoom=0.033).
- Mapillary, pixelpete, [11 January](https://www.mapillary.com/app/?pKey=885362887138957&focus=photo&x=0.509&y=0.463&zoom=0.088) and [9 February 2025](https://www.mapillary.com/app/?pKey=810720127902422&focus=photo&x=0.002&y=0.462&zoom=0.157). The winter views through the bare trees show how the bank fascia, office name and lanterns line up.

The geometry and materials are drawn in code. These images were inspected for shapes and placement only.

## The deck and the visible part of the basement

The 2020 USGS 3DEP returns place the garage edges near u −289.63 and −262.57, v 147.36 and 194.05. Roof returns of 6.32 to 6.56 m include a small drainage fall. A constant 6.551 m top and 3.352 m middle keep wheels and footsteps on a common plane. The upper ramp rises eastward in the point cloud. The 2025 Santa Clara County orthophoto shows the two opposing ramp arrows in the central rectangular opening, angled stalls, perimeter bays, mast shadows and east stair projections. Returns near 9.53 m resolve the lift tower beside the southern switchback. The two stairs use 20 treads per level. They share the same turn and do not represent a measured tread survey.

The upper parking follows the visible paint. Two more parking layouts use the same structural grid, adjusted for the drive entrance and two accessible bays. The 28, 32 and 32 painted spaces total 92. The distribution on the covered floors, structural details, lift doors, lights and vehicle occupancy are estimates. There is insufficient evidence for a complete underground plan. The private lower approach shares the ramp footprint, with an inferred secured gate and visible space beyond it. Both open decks, stairs and car ramps can be walked.

`test/calYaleGrant.mjs` traverses both stairs and both climbing lanes over two elevations, checks the route planner's way back out, goes down to both sides of the secured gate, checks the wheels and collision of every parked vehicle and inspects all three mesh levels for clear headroom and overlapping faces.
