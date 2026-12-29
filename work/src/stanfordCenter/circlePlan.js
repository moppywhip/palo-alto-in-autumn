// Inner Circle, the open court behind the two west-facing shops. Keep
// the two doors at 650A on opposite sides of the same sales floor.
// Register the three leases by the service bay behind Urban Outfitters
// and the opening through the roof, rather than the campus axes.
import {boutique} from './leases.js'

export const jill=boutique('J.Jill','607',[
 [-59.626,-85.537],[-59.626,-66.412],[-54.037,-66.412],[-54.037,-68.041],
 [-37.274,-68.041],[-37.274,-79.821],
 [-44.372,-79.821],[-44.372,-85.537]
],10.083,2.612,3.511)

export const luggage=boutique('Going In Style Luggage & Gifts','608',[
 [-59.626,-107.032],[-59.626,-92.076],[-44.372,-92.076],[-44.372,-105.418],
 [-50.067,-105.418],[-50.067,-107.032],[-54.812,-107.032],[-54.812,-105.784],
 [-57.637,-105.784],[-57.637,-107.032]
],11.641,1.856,3.427)

export const travel=boutique('Going In Style Travel Accessories','609',[
 [-44.372,-92.076],[-37.274,-92.076],[-37.274,-105.418],[-44.372,-105.418]
],5.069,1.897,3.113)
export const exchange=boutique('Currency Exchange International','606',[
 [-37.274,-85.537],[-44.372,-85.537],[-44.372,-79.821],[-37.274,-79.821]
],3.175,1.689,3.085)
export const glasses=boutique('Prospectacles','605',[
 [-31.276,-83.174],[-37.274,-85.537],[-37.274,-74.932],[-31.276,-74.932]
],2.978,1.788,3.111)
export const lobby=[
 [-37.274,-92.076],[-31.276,-94.284],[-31.276,-107.032],[-37.274,-107.032]
]

export const blue=boutique('Blue Bottle Coffee','650B',[
 [.827,-100.614],[.827,-107.032],[-19.359,-107.032],[-19.359,-100.614]
],4.393,1.658,3.143,-2.443)
export const peak=boutique('Backcountry','650A',[
 [2.219,-68.039],[2.219,-98.672],[.827,-98.672],[.827,-100.614],[-19.359,-100.614],
 [-19.359,-107.032],[-31.276,-107.032],[-31.276,-94.284],[-25.323,-92.431],
 [-25.893,-84.211],[-31.276,-83.174],[-31.276,-74.932],[-37.274,-74.932],[-37.274,-68.039]
],14.369,2.586,3.241,-2.259)
export const courtDoor={entry:5.042,width:2.082}

export const circleShops=[jill,luggage,travel,exchange,glasses,peak,blue]
