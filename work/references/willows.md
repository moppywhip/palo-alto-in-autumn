# Middlefield north of San Francisquito Creek

From Palo Alto, cross the Middlefield Road bridge into Menlo Park. The Willows Market is at 60 Middlefield Road. Its main doors face the road behind the outdoor tables. You can also select it in the list of open shops.

## Shape of the block

See [the creek survey](creek.md) for the terrain, map and laser survey sources. World (814.065, −705.675) is the centre of the low canopy edge. The shop frame runs at 1.468 radians. Positive U follows the front toward Woodland, positive V points out toward Middlefield. In this frame the measured shop spans about 21 m. The low front canopy rises from 3.14 to 6.0 m. The curved roof covers the middle 17.6 m. Across this part a quadratic fit to 6,844 building returns gave the following local height in metres.

```
7.075 + 0.00464 U − 0.022356 U² − 0.02498 V
```

The delivery wing behind it has a separate flat roof. The low office at 90 Middlefield has a hipped screen around a flat roof well. [Menlo Park's 14 May 2018 planning packet](https://www.menlopark.gov/files/sharedassets/public/v/1/agendas-and-minutes/planning-commission/2018-meetings/20180514-planning-agenda-amend.pdf#page=147) shows the existing frontage of both buildings in a single street photograph. The model uses the observed roof and office, with the proposed development omitted. The two side rows of diagonal stalls, service apron, five umbrellas and separation between the driveways follow county aerial photography. The characters, occupied slots, individual cars and planting at ground level are scene dressing.

## At walking distance

- The vintage freestanding arrow, cream panel, arced lettering, green disc and street number are based on [the store's photographs](https://www.willowsmarket.com/). The wagon and cooking equipment follow [this view of the outdoor smoker](https://www.trybayarea.com/post/outdoor-smoker-bbq-brisket-tri-tip-and-chicken-available-every-day-at-willows-market-in-menlo-park).
- [The shop's own history](https://willowsmarket.wordpress.com/about/) and [beer notes](https://willowsmarket.wordpress.com/tag/bay-area/) informed the groceries, drinks and deli. The [shop photos](https://restaurantguru.com/Willows-Market-Palo-Alto) informed the curved cases, floor, paper notices, boxed goods, chips, price cards and flowers. Packages, menu lettering and window paper are drawn by the renderer. Stock changes, and the display does not claim to show current availability or prices.
- The interior layout, roof structure below the finished surface, doors, paint colours and lighting are interpretations. The rear store room and office are closed. Walking uses the aisle and equipment positions shared with the renderer. `node test/willows.mjs` checks collision against the model, seated and standing positions, routes in both directions, parked cars and access back to Middlefield.
