# A table for lunch

The Mac game has seven selectable seats at Local Union 271 and five at Wildseed. From the map, choose **Q** for Local Union or **Z** for Wildseed. Press **Space** to go to the door, or **Return** to walk there. Enter and press **Q** when the seat prompt appears.

The menus are small selections for the game. Availability, timing, portions and garnishes vary in the real restaurants. All orders and photos stay on the Mac. Nothing in the ordering interaction contacts a restaurant or charges the player.

## Local Union 271

The [City’s historic building report](https://www.cityofpaloalto.org/files/assets/public/v/1/agendas-minutes-reports/agendas-minutes/historic-resources-board/2024/hrb-4.11-271-university.pdf#page=22) and [Hayes Group drawings, sheets A2.01, A2.03 and A4.01](https://www.paloalto.gov/files/assets/public/v/1/planning-amp-development-services/new-development-projects/271-university/c1_271-university_plans-drawing-set.pdf#page=3) establish the 25-by-100-foot shell, four arch lines, skylights and outward swing of the entrance door. The structural bays help set the scale of the interior. The curved counter on the plan differs from the straight bar seen in the [restaurant’s video](https://www.localunion271.com/) and [guest photos](https://www.restaurantji.com/ca/palo-alto/local-union-271-/photos/). The game follows the photographs for the bar and furniture.

From University the host podium, menu cart and planted wall are on the right. The framed chalkboards and metal star are on the left. The low tables give way to a refrigerated station with yellow flowers, a dark counter with round stools, and a wood-framed mirror across the aisle. Beyond the high-tops you can see the tiled pass, the arrow over it and the corridor on its left. Look back at the folding doors for a second illuminated arrow and the five tall windows.

The [historic report, figures 4 and 5](https://www.cityofpaloalto.org/files/assets/public/v/1/agendas-minutes-reports/agendas-minutes/historic-resources-board/2024/hrb-4.11-271-university.pdf#page=23) shows the storefront both closed and open. A sidewalk photograph from April 2023 on [the place listing](https://www.google.com/maps/search/?api=1&query=Local+Union+271+University+Avenue+Palo+Alto+CA) looks along the projecting sign. The model carries the lower-case metal lettering, horizontal joint between two boards and dark mounting arm. Six pale table tops, red and pale blue chairs, a basket of rolled napkins and red pavers frame the approach. These outdoor tables have background guests. Sit at any of the seven marked indoor places for service.

The photographs show several seating arrangements. This model uses the crosswise high-tops, with seven usable seats in the central aisle. Table spacing, chalk lettering, colors, flowers, dish presentation and the partly hidden kitchen are interpretations. The game keeps the corridor and service side of the counter for staff.

* The [food menu](https://www.localunion271.com/palo-alto-local-union-271-food-menu) describes the 271 burger with beef, Gruyère, greens, aioli and bread-and-butter pickles. The game pairs it with crisp potatoes.
* The brunch plate draws on the [berry French toast photograph](https://www.localunion271.com/). It uses griddled brioche, strawberries, blueberries, powdered sugar and a small cup of syrup. It represents a brunch variation.

## Wildseed

The [design studio’s photographs](https://www.thisisroy.com/projects/wildseed), [design coverage](https://rddmag.com/design/3960-a-vegan-restaurant-designed-to-feel-restorative-inside-and-out) and [Palo Alto dining photos](https://www.restaurantji.com/ca/palo-alto/wildseed-/photos/) informed the timber ceiling, plantings, striped upholstery, mural, table settings and pizza stand.

The [entrance and reverse views in the design feature](https://rddmag.com/design/3960-a-vegan-restaurant-designed-to-feel-restorative-inside-and-out) and the front photograph on [the Palo Alto listing](https://www.google.com/maps/search/?api=1&query=Wildseed+855+El+Camino+Real+Palo+Alto+California) show the offset transom, the small glazed return and the service cabinet at the end of the planter. The approach now comes through the right leaf of the teal doors, with the open shelves on your left. The aisle beside the windows and the passage to the bar remain connected. Cabinet widths and aisle clearances are estimates from the photographs.

The [Palo Alto menu](https://www.wildseedsf.com/palo-alto-menus/) was used for both selections. The bao enclose crisp maitake, cucumber and sesame slaw under a folded steamed bun. The Green Forest pizza has an uneven blistered edge around the mushroom and broccolini filling, finished with arugula, lemon and coconut parmesan.

## Model and tests

All four dishes are original 3D meshes. The table layout supplies the chair, eye height, plate position and clear spot to stand up. A server approaches from the open side of each table, lowers the plate and steps away. At the patio tables the server reaches around the chair. Uniforms, service paths and gestures are interpretations. The camera can follow the plate, turn to the room or switch to a third-person view with **E**. A photo focused on a served dish records its name in the journal without adding text to the image.

Run `node test/restaurantOrders.mjs` in the work directory to check the two entrances, twelve seats, all twenty-four combinations of dish and seat, and the tableware models at three viewing distances. Run `node test/tableService.mjs` to check the server’s grip, reach, clearance around the glass and distance to seated diners. The Mac self-test also enters both restaurants, orders by keyboard and mouse, stands, returns, switches view, and checks the saved pictures.
