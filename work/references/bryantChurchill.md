# Bryant Street below Churchill

I used the [Palo Alto building outlines, curb lines and tree inventory](https://opengis.cityofpaloalto.org/OpenGisData/) with the [2020 county lidar](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) and [2026 county aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2026/ImageServer). The numbered rows below are city building IDs. The street photographs are by **pixelpete** on Mapillary, from January 15 and 17 and April 4, 2025. Only the modeled exteriors are in the game.

## Street elevations

| City ID | What the photographs and survey show |
| --- | --- |
| 50945 | The [view on Bryant](https://www.mapillary.com/app/?pKey=1322974018846256&focus=photo&x=0.992&y=0.485&zoom=0.56) and [view across the drive](https://www.mapillary.com/app/?pKey=1328034418304950&focus=photo) show a long gray clapboard front, brick steps, a white balustrade and a little pediment over the door. [Churchill](https://www.mapillary.com/app/?pKey=1588251112574936&focus=photo&x=0.456&y=0.495&zoom=0.29) and the [return view](https://www.mapillary.com/app/?pKey=1327540838383589&focus=photo&x=0.45&y=0.491&zoom=0.36) establish the other driveway, iron gate and garage. The large tree inside the side fence follows the lidar crown and an estimated trunk position. |
| 50946 | [From the south](https://www.mapillary.com/app/?pKey=2879243808911051&focus=photo&x=0.014&y=0.485&zoom=0.823) the upper floor has two windows and the smaller gate is visible beyond the house. [From the north](https://www.mapillary.com/app/?pKey=1322974018846256&focus=photo&x=0.013&y=0.493&zoom=0.34) the shallow arches continue over two pale garage doors and another gate. The [closer view](https://www.mapillary.com/app/?pKey=9959885470701976&focus=photo&x=0.47&y=0.508&zoom=1.25) shows the dark parapet, tiled roof and deep entry. The three date palms follow separate groups of low returns in the grass verge. The driveway bends around the northern trunk and has a separate cut from the next house. |
| 50950 | The [straight view](https://www.mapillary.com/app/?pKey=9959885470701976&focus=photo&x=0.042&y=0.485&zoom=0.712) shows a long dormer with three windows, four ground-floor windows, three panes in the door, red steps and clipped shrubs. In the [view across the drive](https://www.mapillary.com/app/?pKey=538994475900033&focus=photo&x=0.97&y=0.493&zoom=0.34) the dormer stops short of the sloping shoulders. Returns at the front eave are about 3.2 m above ground, rising to 5.6 m immediately behind it and 7.45 m at the ridge. The earlier roof fit ran straight through that break. |

Window dimensions, ornament, colors, plant varieties and the exact edges of the paving are estimates. These are street exteriors. Private rooms and garage interiors are outside the model.

## Rechecking the block

From `work`, run `node test/bryantChurchill.mjs` to check the sidewalk, separate curb cuts, front steps, recessed porch floors and the geometry of all three levels of detail. Run `python3 mac/view.py --front 50945 50946 50950` to compare the same approaches at street and sidewalk height. Add `--plan-only` for measured plan and elevation drawings without the GPU.
