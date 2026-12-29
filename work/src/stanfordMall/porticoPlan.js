// BB's south lease lines, west to east. This lane turns toward the
// sunlit corner by the department store. The last unit wraps the turn.
import {cos,sin} from '../palette.js'
import {range} from './axis.js'
import {east,south,SS,sA,eA,interior,TFK} from './gardenPlan.js'

const corner=12.869
const dx=cos(eA-sA),dz=sin(eA-sA)
const units=[
 ['Jenni Kayne',1190,0,7.119,12.613,3.582],
 ['gorjana',1180,7.119,12.818,13.416,2.822],
 ['Swarovski',1165,12.818,19.317,12.677,3.235],
 ['K. Minamoto',1160,19.317,25.863,10.579,2.736],
 ['Jones Road',1155,25.863,32.038,12.792,3.012],
 ['Mejuri',1150,32.038,SS,-corner*dz,3.891],
 ['rororiri',1145,corner,TFK,11.763,4.606]
]
export const bays=units.map(([name,n,u,v,d,door],index)=>{
 const w=v-u,f=b=>(index===6?east:south)(b).sub(u,0)
 const p=range(0,-d,w,0)
 if(index===5)p[1]=[w+dx*corner,dz*corner]
 const r=interior(name,'180 El Camino Real, Suite '+n,f(null),p,door,-1.322,index===6?2.045:2.506)
 return {name,n,w,d,p,f,r,door}
})
export const porticoRooms=bays.map(p=>p.r)
export const side=corner
