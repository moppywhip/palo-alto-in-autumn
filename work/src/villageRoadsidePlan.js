// Suite 65. Offsets on both arcades use the old lease corner as zero.
// The glass actually sits back under the arcade and the dining room
// continues around the chamfer toward Paper Source on Valley Way.
import {pi} from './palette.js'
import {redwoodWell,village,arcadeGrade} from './villagePlan.js'

const lo=62.65,hi=89.9
export const middle=(lo+hi)/2,face=81.465,back=69.748,entry=65.749
export const bend=56.66,join=36.59+(face-27.29)*26.06/56.54
export const endPaper=47.83
export const flank=x=>27.29+(x-36.59)*56.54/26.06
// A small triangular service closet closes the taper behind the back bar.
export const rearCorner=59.126,divider=68.034
export const leftLimit=z=>Math.max(rearCorner,join+(z-face)*26.06/56.54)
const plan=[]
export const gotts={
 name:'GOTT’S',building:2,wall:1,lo,hi,depth:face-back,offset:entry-middle,opening:1.879,recess:.572,
 setback:83.83-face,pieces:plan
}
export const screenLine=[rearCorner,flank(rearCorner),rearCorner,back,hi-.01,back,hi-.01,83.83]
// Indoor shoes rest on the pipe around the L-shaped counter. At the
// pickup window they rest on the stool's own square crosspiece.
export const counterRail={top:.268,z:.427,seat:.724,long:61.836,short:77.581}
export const sillRail={top:.2645,z:.168,seat:.698}
export function stoolSupport(x,z,scale){
 const outer=z>face
 const rail=outer?sillRail:counterRail
 const reach=outer?rail.z:z>78?z-rail.short-rail.z:x-rail.long-rail.z
 return {raise:rail.seat/scale-.445,foot:rail.top/scale,rail:reach/scale}
}
export const sitters=[],publicBar=[],dining=[]
function solid(name,x,z,w,d){plan.push([name,x-middle,z-face,w,d])}
function guest(x,z,a,key,s=.988,raise=0,pose=3,staff=true,c){
 sitters.push([x-middle,z-face,a,pose,key,s,c,staff,raise])
}

solid('order & pick up',69.408,70.833,13.544,2.213)
solid('condiments',divider,77.474,.761,3.993)
solid('menu',65.912,73.74,3.497,.426)
solid('bar',61.219,74.174,2.251,7.943)
solid('taps',59.603,73.295,1.008,5.733)
solid('bar return',60.54,77.101,1.382,1.703)
solid('orders',62.914,71.117,.718,2.786)
solid('pickup shelf',74.18,72.232,3.795,.741)
solid('drinks',89.36,76.055,1.027,6.803)
solid('return station',89.274,80.41,1.199,2.146)
solid('side window',62.937,81.062,2.507,.743)
// The redwood bed sits under the cut in the tiles. A separate round
// trunk collider is registered by the landscape pass.
solid('tree well',...redwoodWell,1.563,1.55)

const outfits=[25,20,22,27,32,31,26,24,35,28,33,29,23]
let step=0
function sit(x,z,yaw,taken,high=false,eating=false){
 const i=step++,k=outfits[(i*5+Math.floor(i/11))%outfits.length]
 const scale=.975+.038*((i*3)%7)/6
 if(taken)guest(x,z,yaw,k,scale,high?stoolSupport(x,z,scale).raise*scale:0,eating?9:3)
 return {x,z,yaw,taken,eating:taken&&eating}
}

// The EAT screen faces down the row of communal tables. Keep the gap
// on the kitchen side clear right through to the drink dispensers.
for(const [j,x]of [70.403,73.477,76.561,79.643,82.738,85.814].entries()){
 const z=77.298,chairs=[]
 for(let i=0;i<4;i++)for(let d of [-1,1]){
  const along=z+(i-1.5)*.745,taken=!!([0xcd,0x33,0x08,0xef,0x30,0x41][j]&(1<<(2*i+(d>0))))
  chairs.push(sit(x+d*.736,along,d===-1?0:pi,taken,0,j!==3&&i!==2))
 }
 dining.push({x,z,chairs})
 solid('community table',x,z,2.092,3.099)
}
export const booths=[]
for(let [i,x]of [77.46,79.874,82.288,84.702,87.116].entries()){
 const z=70.939,chairs=[]
 for(let d of [-1,1])for(let j of [-1,1]){
  const taken=!!([0xf,0x5,0x0,0xa,0x7][i]&(1<<((d>0?2:0)+(j>0?1:0))))
  chairs.push(sit(x+d*.717,z+j*.398,d===-1?0:pi,taken,0,(j<0&&i!==0)||i===3))
 }
 booths.push({x,z,chairs})
 solid('banquette',x,70.959,2.399,2.309)
}
solid('dishes',89.072,70.952,1.601,2.309)
export const windows=[],stools=[]
for(let j=0;j<22;j++){
 const x=69.836+.762*j
 windows.push(sit(x,80.497,pi/2,[1,2,5,8,9,13,14,15,20].includes(j),0,j%3===2))
}
solid('window rail',77.83,80.823,16.98,1.345)
for(let i=0;i<7;i++)stools.push(sit(62.586,72.027+.797*i,pi,[0,2,3,6].includes(i),true))
solid('high stools',62.625,74.39,.681,5.707)
for(let i=0;i<2;i++)stools.push(sit(60.543+i*.738,78.389,-pi/2,i===0,true))
solid('high stools',60.982,78.397,1.463,.62)
// The long outdoor counter follows the service window. Its patrons
// face into the room along the north side of the public walk.
for(let i=0;i<16;i++){
 const x=68.114+.813*i
 publicBar.push(sit(x,82.584,-pi/2,[1,2,6,10,12,13].includes(i),true))
}
solid('roadside counter',74.17,82.128,13.04,1.599)
solid('soft serve shelf',84.077,81.779,4.429,.663)

// Aprons, order queue and neighbours waiting at the takeout window.
for(const [x,z,a,k]of [[64.697,70.976,1.416,50],[68.352,70.931,1.67,48],[71.006,70.467,-1.744,29],
 [73.075,70.836,1.379,23],[75.016,70.872,1.867,31],[60.804,74.929,.111,33],[60.834,72.704,2.94,27]])
 guest(x,z,a,k,1,0,k===29||k===27?0:2,true,0x302a26)
for(const [x,z,a,k,j]of [[64.792,72.435,-1.676,24,2],[68.266,72.389,-1.5,20,0],[70.603,72.662,-1.653,26,1],
 [72.462,73.227,-1.364,21,1],[72.98,73.385,-2.176,31,2],[64.717,74.963,-1.332,27,1],[65.453,75.21,-1.889,29,1],
 [83.436,82.864,-1.3,25,1],[84.376,82.799,-1.712,30,2]])
 guest(x,z,a,k,1,0,j,false)


const surface=village(null,arcadeGrade+.012),box=surface.sub(73.287,face+.147)
export const beams=[60.76,64.368,67.951,71.576,75.204,78.834,82.467,86.105,89.72]
export const spots=[]
const lights=[]
const lamp=(x,y,z,r,k,c=0xffe3c1)=>lights.push([...surface.p(x,y,z),r,k,c])
for(const [i,x]of beams.entries()){
 if(i===beams.length-1)break
 for(let z of [71.32,74.26,77.186,80.08]){
  const h=z>79.9?2.361:2.547
  spots.push([x+.306,z,h]);lamp(x+.306,h-.02,z,3.134,z<72?.529:.435)
 }
}
for(let j=0;j<3;j++)lamp(64.794+j*1.118,1.319,73.904,1.871,.188,0xffeee1)
for(let s of [1,-1])lamp(divider+.647,1.761,77.368+s*1.129,2.087,.604,0xff4337)
for(let j=0;j<3;j++){
 lamp(59.916,1.93,72.05+j*1.703,2.433,.361,0xffd9a7)
 lamp(82.492+1.513*j,2.35,80.913,2.034,.313)
}
for(let j=0;j<6;j++)lamp(63.628+j*2.031,2.353,71.079,2.228,.318,0xffedc8)
export const grillLights={name:'Gott’s Roadside',x:box.x,z:box.z,y:surface.y,a:box.a,
 half:16.687,depth:face-back+.166,ceiling:4.736,lights}
