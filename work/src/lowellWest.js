import {pi} from './palette.js'
import {paint,specs} from './motors.js'
import {ring} from './willowApproachCraft.js'
import {houseRoof,house} from './lowellWestRoof.js'
import {porch} from './lowellWestEntry.js'
import {windows} from './lowellWestWindows.js'
import {frontEdge} from './lowellWestWalk.js'
import {home,site,frontWalk} from './lowellWestPlan.js'
export {lowellWestGarage} from './lowellWestGarage.js'

const cars=[
 [16.301,-2.754,.5*pi+.001,2,17,.151],
 [-.2,-10.72,-.00222,9,15,.003]
]
function add(w){
 for(const [x,z,a,k,c,y] of cars){
  const body=home(null).sub(x,z,a)
  w.lotCars.push([body.x,body.z,a,k,paint[c],y])
 }
}
function property(f,l,g){
 if(g){
  g.poly(ring(f,house),.043)
  for(const [x,z,a,k] of cars)g.rect(f.sub(x,z,a),0,0,specs[k][0]-.14,specs[k][1]-.076,.092)
 }else houseRoof(f,l)
 windows(f,l,g)
 porch(f,l,g)
 frontEdge(f,l,g)
}
const extent=[775.674,1688.175,798.534,1725.94]
export const lowellWest={...site(49092,frontWalk,extent,property),extra:add}
