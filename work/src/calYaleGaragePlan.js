// Two corner stairs and two central ramps connect 475 Cambridge's
// decks. Use one horizontal upper plane in the game. The 3DEP survey
// shows a few decimetres of crossfall along its length.
import {bounds} from './mesh.js'
import {pi} from './palette.js'
import {ash,atAsh} from './calAshPlan.js'
import {ring,square} from './willowApproachCraft.js'
import {plan as galleries} from './stanfordMall/index.js'

export const west=-141.81,east=-63.258,north=-92.132,south=-58.11
export const slab=.149,upper=3.647
const f=ash(null),width=1.537
// Each stair runs due north or south in the local grid. The 2016
// aerial before the roof was built shows the opposite open corners.
export const stairs=[
 {x:-140.625,start:-90.588,end:-85.007,width,n:20},
 {x:-64.433,start:-59.622,end:-65.464,width,n:21}
]
export const rise=-111.842,fall=-89.442,lip=-95.389
export const split=-75.04,bank=4.198
const outline=ring(f,square((west+east)/2,(north+south)/2,east-west,south-north))
const [x,z,X,Z]=bounds(outline)
const room={outline,contains(x,z){
 const [u,v]=atAsh(x,z)
 return u>=west&&u<=east&&v>=north&&v<=south
}}
export const flights=stairs.map(({x,start,end,width})=>({
 q:f.sub(x,(start+end)*.5,end>start?pi:0),width,run:Math.abs(end-start),
 from:0,to:1,foot:1.104,head:1.48
}))
for(let s of [-1,1]){
 flights.push({q:f.sub((rise+fall)/2,split+s*bank*.5,-pi/2),
  width:bank,run:fall-rise,from:0,to:1,foot:1.172,head:1.647})
}
export const cambridgeHall={x,z,X,Z,room,upper:room,heights:[slab,upper],flights}
export function registerCambridge(){
 if(!galleries.halls.includes(cambridgeHall))galleries.halls.push(cambridgeHall)
}
// Most of the level forecourt does not need additional floor probes.
const gates=flights.map(({q,width,run})=>bounds(ring(q,square(0,0,width+.28,run+1.13))))
export function cambridgeApproach(x,z){
 if(x<cambridgeHall.x||x>cambridgeHall.X||z<cambridgeHall.z||z>cambridgeHall.Z)return false
 return gates.some(([l,t,r,b])=>x>=l&&x<=r&&z>=t&&z<=b)
}
