// The original room opens on the clipped corner. The 806 dining room
// extends along Emerson. Coordinates (u,d) count north and inward.
import {Frame,inside} from './mesh.js'
import {pi} from './palette.js'
import {swingPair} from './doors.js'
const x=-9.11,z=441.045,y=.162,a=-pi/2
export const tavernaFloor=b=>new Frame(b,x,z,a,y)
export const tavCorner=b=>new Frame(b,-10.275,433.115,-2.395996467651452,y)
export const tavSketch=[-20.467,432.044,-11.45,432.03,-9.1,434.2,-9.202,449.89,-20.467,449.89]
export const entranceBlue=0x3180a9
export function tavDoor(b,l,g,panels){
 const q=tavCorner(b).sub(0,-.057)
 swingPair(q,l,g,1.662,2.359,entranceBlue,0x534235,panels)
}
const grid=[-24,429.625,142,166,123,13]
export const tavPlan={name:'Taverna',x,y,z,a,half:9.018,depth:11.357,grid,
 contains:(u,v)=>inside(u,v,tavSketch),ceiling:3.696,lights:[]}
const front=tavCorner(null).sub(0,1.074)
export const tavVisit=[front.x,front.z,front.a-pi/2+2*pi]
export const tavPartition=-1.132
// Width of each two-top and distance to the center of a seat.
export const pairPitch=.751,seat=.633
// u, depth, joined tables, angle in room, first seated couple if occupied
export const dining800=[
 [.507,.992,2,0,27],[2.858,1.171,2,0,0],[5.169,1.032,1,0,32],
 [7.925,4.758,2,pi/2,27],[7.921,6.937,2,pi/2,0],[7.913,8.978,2,pi/2,31],
 [2.496,4.718,2,0,30],[4.833,4.717,2,0,0],[.039,5.451,1,0,0],
 [-2.309,1.267,2,0,24],[-4.627,1.269,2,0,0],[-7.243,1.331,3,0,0],
 [-7.519,4.447,3,0,35],[-7.498,6.491,1,0,0],[-4.332,5.828,4,0,0],
 [-2.306,5.573,1,0,0],[-2.311,6.695,1,0,0]
]
export const lamps800=[
 [2.472,4.67,1],[4.884,4.645,0],[2.981,1.22,0],[7.739,6.618,1],[1.916,7.84,0],
 [-4.264,5.352,1],[-7.416,3.797,0],[-7.477,7.311,0],[-2.545,6.224,0],[-4.523,1.61,0]
]
export const counter800=[[2.619,8.632,5.539],[-4.217,9.136,4.908]]
const lamp=(u,d,h,r,k,c)=>tavPlan.lights.push([...tavernaFloor(null).p(u,h,-d),r,k,c])
for(let [u,d,b] of lamps800)lamp(u,d,2.165,b?3.997:3.624,b?1.077:.909,0xffdfb3)
for(let [u,d,w] of counter800)for(let t of [-1,0,1]){
 lamp(u+t*w*.304,d,2.696,3.538,.843,0xffefcf)
 lamp(u+t*w*.318,10.638,2.079,1.706,.49,0xffd290)
}
for(let u of [-7.413,-4.356,-1.994,1.104,4.43,7.77])for(let d of [2.419,6.779])lamp(u,d,3.106,3.845,.47,0xfff4e1)

export function tables800(q,table){
 for(let [x,d,n,a,k] of dining800)table(q.sub(x,-d,a),n,k)
}
export function guests800(dine,stand){
 const f=tavernaFloor(null)
 tables800(f,(p,n,k)=>{
  if(!k)return
  for(let s of [-1,1])dine(p.sub(seat*s,(n-1)*pairPitch*.5,s*pi/2),k+(s===1?2:0))
 })
 stand(f.sub(.397,-2.299,1.292),49)
}
export function tavernFoot(g){
 const v=tavernaFloor(null),q=tavCorner(null)
 // Preserve the laundry and kitchen volumes around the two dining rooms.
 g.poly([-26.28,466.41,-9.26,466.41,-9.2,449.83,-20.428,449.83,-20.428,432.045,-23.6,432.05,-23.56,457.53,-26.37,457.66])
 g.wall(-9.1,434.193,-9.205,449.94,.111)
 g.wall(-11.446,432.03,-20.561,432.045,.129)
 for(let s of [-1,1])g.rect(q,1.206*s,-.008,.793,.29,.034)
 tavDoor(null,0,g)
 const rect=(x,d,w,r)=>g.rect(v,x,-d,w,r,.034)
 rect(tavPartition,1.115,.263,2.239)
 rect(tavPartition,7.767,.247,7.21)
 rect(-.478,2.101,1.049,.678)
 rect(.824,7.746,2.219,.989)
 rect(2.572,9.97,5.884,2.92)
 rect(-4.208,10.025,4.963,2.841)
 rect(7.221,11.056,3.544,.482)
 rect(-7.396,11.161,2.897,.433)
 rect(8.703,3.039,.562,1.447)
 for(let [x,d,w]of counter800)rect(x,d-.21,w,1.436)
 tables800(v,(p,n)=>g.rect(p,0,0,1.812,pairPitch*n+.053,.037))
}
