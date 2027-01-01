// Detached car park at 2600 El Camino Real. Fit to the 2020 roof returns
// and the county's 2025 stall lines. The two ramps stack, rising east.
// One walking height per storey absorbs the small drainage falls.
import {bounds} from './mesh.js'
import {pi} from './palette.js'
import {ash,atAsh} from './calAshPlan.js'
import {ring,square} from './willowApproachCraft.js'
import {plan as galleries} from './stanfordMall/index.js'

export const west=-289.634,east=-262.566,north=147.358,south=194.052
export const levels=[.148,3.352,6.551]
export const split=170.722,bank=3.731,heel=-283.944,crown=-267.641
export const stairX=east+1.567,pitch=.722,leg=2.709,rest=1.442,landing=1.493
export const stairs=[{z:156.266,s:-1},{z:185.364,s:1}]
const f=ash(null),roomEdge=stairX+1.56
const outline=ring(f,square((west+roomEdge)/2,(north+south)/2,roomEdge-west,south-north))
const [x,z,X,Z]=bounds(outline)
const room={outline,contains(x,z){
 const [u,v]=atAsh(x,z)
 if(u<west||u>roomEdge||v<north||v>south)return false
 return u<=east||stairs.some(a=>(v-a.z)*a.s>=-landing&&(v-a.z)*a.s<=leg+rest+.05)
}}
export const flights=[]
for(let i=0;i<2;i++){
 for(const {s,z}of stairs)flights.push({
  q:f.sub(stairX,z,s*pi/2),fold:{leg,pitch,depth:rest},
  width:2*pitch,run:leg*2+pi*pitch,from:i,to:i+1,foot:.794,head:.794
 })
 for(const s of [-1,1])flights.push({
  q:f.sub((heel+crown)/2,split+s*bank/2,pi/2),
  width:bank,run:crown-heel,from:i,to:i+1,foot:1.683,head:1.706
 })
}
export const grantHall={x,z,X,Z,room,upper:room,heights:levels,flights}
export function registerGrantDeck(){
 if(!galleries.halls.includes(grantHall))galleries.halls.push(grantHall)
}
const gates=flights.slice(0,4).map(({q,width,run,fold})=>bounds(ring(q,
 fold?square((leg+rest)/2,0,leg+rest+.418,4*pitch+.142):
 square(0,0,width+.19,run+.67))))
export function grantDeckApproach(x,z){
 if(x<grantHall.x||x>grantHall.X||z<grantHall.z||z>grantHall.Z)return false
 return gates.some(([l,t,r,b])=>x>=l&&x<=r&&z>=t&&z<=b)
}
