# Emerson between Embarcadero and Melville

The outlines are in the city's street frame. The models use the [county’s 2025 aerial imagery](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) for the street edge and canopy positions, along with the ground-relative USGS returns used for the city roof survey. Only original geometry ships with the game. The positions of small garden objects and parked vehicles are interpretations. The light, leaf fall and growing season differ from those in the reference photographs.

## The shingled house opposite the bungalow

At 1215, [the city’s survey of the front in 1998 and 2023, pages 1–2](https://www.cityofpaloalto.org/files/assets/public/v/1/planning-amp-development-services/historic-preservation/historic-inventory/emersonstreet_1215.pdf) shows a low entry roof against a two-storey shingled wall. The rail of upper windows spans three different setbacks. The ground floor steps back between the front posts and the house extends farther to the right of the door. The table, cycles and gravel parking area follow the more recent image. The [January 2025 street view through the oaks](https://www.mapillary.com/app/?pKey=501538482951253&focus=photo&x=0.989&y=0.502&zoom=0.659) helps locate the pedestrian approach. The gravel and planted edges are approximate under the canopy. The car has its own footprint and shares its pose with the rendered model.

## The blue house and the Melville corner

[The view from the street](https://www.mapillary.com/app/?pKey=1789896848432200&focus=photo&x=0.496&y=0.484&zoom=0.558) and [the approach past the drive](https://www.mapillary.com/app/?pKey=949326216811419&focus=photo&x=0.53&y=0.482&zoom=0.74) show the oval light, two sizes of shuttered windows, white columns, curved entry and pickets. The small roof over the columns is independent of the main pitch. The gate leaves are swung inward in the game. The brick color, planting and exact pane divisions are estimates.

The [front of the corner house](https://www.mapillary.com/app/?pKey=1194869725138457&focus=photo&x=0.481&y=0.451&zoom=0.558) has two dormers, a projecting arched entrance and a brick stack between the left dormer and the door. Two peaks in the scan sit roughly 7.8 metres apart. The gables rise out of a single continuous front slope, with an opening over the fanlight. The [fence and the garden on the return](https://www.mapillary.com/app/?pKey=1301504047848757&focus=photo&x=0.524&y=0.442&zoom=0.558) include a palm behind the fence, separate from the oak on the public verge. The rear palm is an interpretation of the radial crown in the orthophoto.

## Rechecking the models

Run `node test/emersonMelville.mjs` with the baked world in place. At all three distances the tests cast rays through the porch openings and onto the glass, dormers and stairs. They also check the garden obstacles, the parked vehicle, the two public footways and the clearance between the palm and the side fence.
