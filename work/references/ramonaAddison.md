# Ramona Street on the east side of Lane D West

These four parcels lie between Addison and Lincoln. A walker looking from the lane sees the rear of each house between or above the outbuildings. From Ramona the fronts sit behind a pair of maples and a line of ginkgos. The tree locations and species come from [Palo Alto Open GIS](https://opengis.cityofpaloalto.org/OpenGisData/). The same city survey supplies the building IDs. The [2025 Santa Clara County aerial](https://maps.santaclaracounty.gov/image/rest/services/Imagery/OrthoImagery2025/ImageServer) shows roof intersections, panels, hedges and gaps in the canopy. Roofs in this view project toward Addison, so the wall lines follow the local footprint and roof measurements.

The [Professorville National Register nomination, entries 64, 66 and 69](https://www.cityofpaloalto.org/files/assets/public/v/1/planning-amp-development-services/historic-preservation/professorville-historic-district-nr-nomination.pdf#page=6) distinguishes the three early Craftsman houses. The [city design guidelines, p. 154](https://www.paloalto.gov/files/assets/public/v/1/planning-amp-development-services/current-planning/final-professorville-design-guidelines-11-3-2016.pdf#page=154) identify the replacement on the fourth lot.

| Ramona Street | City outline | Evidence for the exterior |
| --- | --- | --- |
| 1020 | 50564 | Clapboard walls and the broad upper room. The [Palo Alto Stanford Heritage account](https://www.pastheritage.org/houses/rHouses/Ramona1020.html) describes a change from the steeper original roof to the shallow pitch over the enlarged second floor. |
| 1024 | 50562 | Shingles and a high cross gable. The [city's inventory form](https://www.cityofpaloalto.org/files/assets/public/v/1/planning-amp-development-services/historic-preservation/historic-inventory/dpr-forms_n-s.pdf#page=56) draws attention to the long dormer, horizontal trim and ground-floor windows. [Palo Alto Stanford Heritage](https://www.pastheritage.org/inv/invR/Ramona1024.html) dates this bungalow to 1914. |
| 1030–1032 | 67373 | The midcentury ranch in the earlier nomination is gone. The [heritage index](https://www.pastheritage.org/HousePixLists/PixListR.html) records the replacement around 2011. The city dates it to 2012 and identifies its design as neotraditional. |
| 1040 | 50537 | Wide eaves over the shingled walls, with a band below the upper windows. A [2015 heritage newsletter photograph](https://www.pastheritage.org/Images/News/2015%20news/2015SpringWeb.pdf#page=2) shows the small front porch and its triangular roof. |

## Views from Ramona

The street references are from pixelpete's public Mapillary photographs. The [January 2025 view of 1020](https://www.mapillary.com/app/?pKey=615905110993062&focus=photo&x=0.41&y=0.485&zoom=0.59) shows both gable slopes. The original steeper pair of rakes still projects in front of the newer upper room. The [oblique view](https://www.mapillary.com/app/?pKey=615905110993062&focus=photo&x=0.451&y=0.43&zoom=0.52) shows the divided panes, a lower bank of windows with a shallow hood, and pale brackets against the blue-grey clapboard.

The [August 2024 view of 1024](https://www.mapillary.com/app/?pKey=3293176520812901&focus=photo&x=0.841&y=0.543&zoom=0.62) shows dark shingles, bright casings, three broad panes above the recessed porch and a hedge on each side of the stairs. The [higher view](https://www.mapillary.com/app/?pKey=3293176520812901&focus=photo&x=0.843&y=0.435&zoom=0.68) shows the open rafter ends. The two photovoltaic arrays use the more recent aerial.

Looking south from the same position shows [the gallery above the porch at 1030](https://www.mapillary.com/app/?pKey=3293176520812901&focus=photo&x=0.707&y=0.431&zoom=0.91). The [lower view](https://www.mapillary.com/app/?pKey=3293176520812901&focus=photo&x=0.67&y=0.501&zoom=0.84) locates the pickets, iron gate, pale columns and dark red foliage at the curb. In the game the gate stands open for the walk to the front door.

The [shingled frontage at 1040](https://www.mapillary.com/app/?pKey=1598300537389355&focus=photo&x=0.755&y=0.436&zoom=0.76) has a smaller high middle window above the porch, bracketed outer window shelves and a long painted sill band. The [brick steps](https://www.mapillary.com/app/?pKey=1598300537389355&focus=photo&x=0.779&y=0.498&zoom=0.72) lead to [two brick strips on the far side of the sidewalk](https://www.mapillary.com/app/?pKey=1598300537389355&focus=photo&x=0.62726&y=0.49856&zoom=0).

The available street photos cover Ramona and leave the lane itself unpictured. Roof pitches, wall lines, chimney positions, the large rear shed dormer and the split rear wings follow the survey. Window and door arrangements facing the lane, the sheltered landings, garden and utility details behind fences, porch depths and paint colours are interpretations. All four homes are exterior models. The game includes original geometry and no photographic copies of these references.

## Roof fit and walking checks

The [2020 Santa Clara County lidar survey](https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/ept.json) supplied heights above local ground. The 56 planar sections in `src/ramonaAddisonRoofs.js` include both horizontal and near-vertical returns. For each wing the limiting pitches determine its top. The highest of the overlapping wings gives the final roof. At 1020 and 1024 the ground-level polygon steps back into the porch while a separate profile spans the opening above it.

The table gives absolute vertical differences from building-class returns above 2.06 m inside each roof outline. These same points informed the fit. The largest differences occur along eaves, dormer ends and vertical walls.

| Ramona Street | Returns | Median | 80th percentile | 95th percentile |
| --- | ---: | ---: | ---: | ---: |
| 1020 | 4,108 | 56 mm | 139 mm | 2,170 mm |
| 1024 | 3,692 | 36 mm | 87 mm | 1,163 mm |
| 1030–1032 | 2,896 | 47 mm | 155 mm | 1,411 mm |
| 1040 | 3,649 | 34 mm | 83 mm | 310 mm |
| All four roofs | 14,345 | 42 mm | 113 mm | 1,130 mm |

Run `node test/ramonaAddison.mjs` to check roof seams and slopes, all three levels of detail, the eight approaches to the doors, the sidewalk, and the short brick walks between the ginkgos.
