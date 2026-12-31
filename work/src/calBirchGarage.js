import {bounds,inside} from './mesh.js'
import {cal} from './calBirchPlan.js'
import {site} from './calBirchJoinery.js'
import {registerSherman,decks,slab} from './calBirchGaragePlan.js'
import {deckWalls,drawDecks,plaza} from './calBirchGarageDecks.js'
import {drawGarageParking,garageParkingWalls,addGarageCars} from './calBirchGaragePark.js'
import {kioskWalls,garageEdges} from './calBirchGarageEdges.js'
import {sunshades,solarRoof} from './calBirchGarageCladding.js'

import {shermanCourts} from './calBirchGarageCourts.js'

const base=plaza(cal(null)),extent=bounds(base)
function draw(b,r,l){
 const f=cal(b)
 drawDecks(f,l)
 drawGarageParking(f,l)
 garageEdges(f,l)
 solarRoof(f,l)
 sunshades(f,l)
 shermanCourts(f,l)
}
function walls(g,f){
 registerSherman()
 for(let i=0;i<decks.length;i++){
  const h=g.above(i)
  deckWalls(h,f,i)
  garageParkingWalls(h,i)
 }
 kioskWalls(g,f)
 shermanCourts(f,0,g)
}
const grade=(x,z)=>inside(x,z,base)?slab:null
export const sherman={...site(66560,draw,walls,grade,extent),extra:addGarageCars}
