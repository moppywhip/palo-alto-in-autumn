// 2103–2127 El Camino Real, southeast corner of Oxford. The roof
// follows the city ring, with an open inset under the Odori transom.
import {M} from './palette.js'
import {site,ash,apron,outline,bollard} from './calAshPlan.js'
import {shopRow,odoriFloor,seatWall,barWall,backWall,divider,doorZ} from './calOxfordOdoriPlan.js'
import {fascia,corner} from './calOxfordShopsFront.js'
import {roofline,returns} from './calOxfordShopsRoof.js'
import {businesses} from './calOxfordShopsDisplays.js'
import {streetSlabs,street,parked} from './calOxfordShopsLot.js'
import {restaurant} from './calOxfordOdoriFront.js'
import {seating} from './calOxfordOdoriTables.js'
import {diningRoom} from './calOxfordOdoriRoom.js'

const p=apron(),base=shopRow(ash(null))
streetSlabs(p,base)
p.put(base,[seatWall,doorZ,divider,doorZ,divider,.024,barWall,.024,barWall,-backWall-.071,
 seatWall,-backWall-.071],odoriFloor,0xa6704f,M.STRIP_OAK)
p.put(base,[4.718,.127,9.196,.127,9.196,-.906,4.718,-.906],.153,0x9e6247,M.BRICKWALK)
p.put(base,[13.68,.143,22.87,.143,22.87,-1.647,13.68,-1.647],.151,0xb69e84,M.AGGREGATE)
function draw(f,l,g){
 const q=shopRow(f)
 if(g){
  outline(g,q,[4.787,.053,.089,.055,-3.856,-14.722,19.56,-14.687,17.118,-23.852,
   25.116,-23.898,31.612,.093,21.571,.041,19.754,-1.093,18.158,-1.076,
   18.112,.082,16.623,.084,16.38,-1.407,15.263,-1.414,15.036,.082,13.686,.083,
   13.686,-10.53,4.787,-10.53])
  bollard(g,q,18.533,-.032,.226)
  g.rect(q,18.391,1.922,.581,.574,.026)
  g.rect(q,.081,1.422,.257,.289,.022)
 }else{
  roofline(q,l)
  returns(q,l)
  fascia(q,l)
  corner(q,l)
  businesses(q,l)
 }
 restaurant(q,l,g)
 diningRoom(q,l,g)
 seating(q,l,g)
 street(f,q,l,g)
}
export const rowShops={...site(44450,draw,(f,g)=>draw(f,0,g),p),extra:parked}
