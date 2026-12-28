# Walking Bryant Street near the creek

The game uses Palo Alto’s footprint and street surveys, normalized 2020 Santa Clara County USGS 3DEP elevations and the 2025 county orthophoto for placement. The individual models also use the City’s [historic inventory, A through F](https://www.paloalto.gov/files/assets/public/v/1/planning-amp-development-services/historic-preservation/historic-inventory/dpr-forms_a-f.pdf). Public street panoramas by pixelpete on Mapillary were visual references. No street images, point clouds, parcel histories or names of residents are packaged.

## Front gardens across the map

The script `geo/streetside.py` measures returns in a narrow band on both sides of each candidate front boundary. It compares ground coverage with the height and continuity of the nearest row of low returns. A sharply defined rail, a diffuse hedge, a low wall and a clear verge give different profiles. The scan can miss fine pickets, or catch the bottom of a tree canopy. Existing interpretations remain where evidence is ambiguous. A specific site model takes priority, including the pickets at 119.

The generated file `geo/gardenEdges.js` stores only the interpreted boundary type and height on each segment. The geometry and walking barriers use the same decisions. Rebuilding this small data file locally requires the caches prepared by `geo/scan.py` and `geo/northscan.py`, then `python geo/streetside.py --extract`. The native game needs none of these development caches.

## 119, 177 and 185 Bryant

* [119](https://www.pastheritage.org/inv/invB/Bryant/119bryant.html) is a Colonial Revival house. The [September 2024 street view](https://www.mapillary.com/app/?pKey=2705925086258518&focus=photo&x=.468&y=.506&zoom=.428) shows the porch and pickets under a very broad canopy. The two levels step back at different distances. The short porch roof is a separate set of hips.
* [177](https://www.mapillary.com/app/?pKey=1987103711729522&focus=photo&x=.993&y=.515&zoom=.39) has a low continuous eave, a brick planter course, an entrance on the right and an open lawn. The slopes intersect a long raised cross gable. Much of the upper storey is obscured by foliage in the reference.
* [185](https://www.mapillary.com/app/?pKey=1284671199172262&focus=photo&x=.987&y=.514&zoom=.395) has a lower gable over the front, a latticed vent and a clipped hedge, open at the path and the side drive.

## 215 and 221 Bryant

The City’s [form for 215](https://www.paloalto.gov/files/assets/public/v/1/planning-amp-development-services/historic-preservation/historic-inventory/dpr-forms_a-f.pdf#page=33) and [February 2025 panorama](https://www.mapillary.com/app/?pKey=2406128413077322&focus=photo&x=.439&y=.564&zoom=.22) show a flat-roofed house with a setback garage, squared glass blocks, a recessed upper balcony and steel corner sash. The main drive and the [narrow strip beside the house](https://www.mapillary.com/app/?pKey=2406128413077322&focus=photo&x=.507&y=.571&zoom=.284) have separate openings at the curb.

[221](https://www.mapillary.com/app/?pKey=1849250225831745&focus=photo&x=.511&y=.447&zoom=.293) has yellow siding, a high stair between white rails, a small hipped dormer, a separate front gable and a much larger upper storey set farther back. [The side view](https://www.mapillary.com/app/?pKey=2406128413077322&focus=photo&x=.543&y=.555&zoom=.414) helps distinguish the three roof lines.

`geo/bryantNorth.py` builds the pitched roofs from local planes. The median absolute height residuals for the fitted sections at 119, 177, 185 and 221 are approximately 21, 12, 17 and 14 cm respectively over the filtered returns in the extended local scans. Residuals are larger near the stepped walls and changes of roof level. These are measures of roof fit only. Colours, ornament, plants, vehicles, sheltered areas, back elevations and some window positions are artistic interpretations.


## Porch positions beyond this block

After extracting the local sample cache above, run `python geo/entrances.py` to rebuild `geo/recess.js`. This optional second pass compares the roof profiles across short strips starting at each front edge with the first few metres of the garden. A low roof with a sharp rise to a second floor can indicate a porch already included in the plan. Low returns and visible ground just behind the edge help distinguish a recessed wall from a shallow landing in front. Where the observations are sparse or ambiguous, the house retains its initial design. A low room or garage can produce a similar profile, so these are estimates. The individual street models take precedence.

The lower wall of each inset is cut away at all three viewing distances. The returns, ceiling, deck, recessed door and side windows are separate surfaces. The slope and clearance above the entrance determine whether a short landing can have a bracketed hood. `test/recess.mjs` casts rays through each opening to check the door position. `test/gardens.mjs` checks the approaches against the game's walking barriers.


## Opposite front gardens at 203, 216 and 222

The [view north from 215](https://www.mapillary.com/app/?pKey=2406128413077322&focus=photo&x=.353&y=.454&zoom=.39) shows the short garden wall, small tiles, scrolled stucco shoulders, steel-framed windows and paired lights of 203. The door and steps at the side are an estimate. The main opening between the walls carries the walk. A generated tree in the forecourt has been removed, preserving the street plane tree.

On the other side, [the view across Bryant](https://www.mapillary.com/app/?pKey=2406128413077322&focus=photo&x=.96&y=.534&zoom=.321) distinguishes two adjoining roofs. At 216 the entrance is below a low hipped roof in standing-seam metal. A second hip rises to the long ridge. The window bands and square masonry screen sit behind the planted verge. The [adjoining gables](https://www.mapillary.com/app/?pKey=1849250225831745&focus=photo&x=.02&y=.482&zoom=.73) at 222 shelter bay windows over the garage and beside the door. The [strip of pale pebbles](https://www.mapillary.com/app/?pKey=1849250225831745&focus=photo&x=.105&y=.567&zoom=.078) is interrupted by the drive and street tree.

Median absolute residuals over filtered roof returns at 203, 216 and 222 are respectively 13, 5 and 11 cm. The sampled coverage is particularly uneven at the rear of 222. Materials, the grille pattern and secondary entrance details are interpretations. The scan and orthophoto predate the most recent street imagery.
