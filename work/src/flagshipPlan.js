// 270 University. The office door and lift bay take the easternmost
// 4.25 m. Depth is measured from the face of the projecting glass box,
// not the recessed doors. 2020 leasing plan with the later fit-out.
import {cardShop} from './cardinalPlan.js'
import {pi} from './palette.js'
const west=128.24,office=138.821,X=(west+office)/2
const W=office-west
export const reveal270=1.741,elbow270=X-131.64,return270=11.362
export const glasses=cardShop('LensCrafters',X,11.47,pi,W,14.364,X-129.971,reveal270,2.023,[127.875,9.75,94,137,17,4],0x6c6762,0,2.591)
const {half,door,opening,offset,contains}=glasses
glasses.ceiling=3.994
glasses.contains=(x,z)=>contains(x,z)&&(x>=131.64||z>11.47+offset-.026&&z<11.47+return270)
export const desk270={x:-1.342,start:2.289,stop:8.285,w:1.132}
export const officeChairs=[]
for(let s of [-1,1])for(let j=0;j<4;j++){
 const u=desk270.x+s*1.041,d=3.036+1.474*j
 // The first two chairs are turned out toward the glazing.
 const a=s*pi/2+s*(j===0?.253:j===1?.135:j===3?-.091:0)
 officeChairs.push([u,d,a])
}
export const service270={x:-1.773,d:11.614,w:3.041}
const lamps=glasses.lamp
for(let d of [2.121,5.843,9.591,12.373])for(let u of [-3.066,.356])
 lamps(u,d,3.589,4.647,2.211,0xfff4e2)
for(let d of [3.963,6.975,9.659])lamps(3.632,d,3.272,3.985,1.687,0xffecda)
lamps(-2.052,12.118,2.279,3.539,1.474,0xfff9ec)
lamps(-3.893,6.896,1.913,2.488,.754,0xfff0d9)
lamps(4.776,5.195,1.879,2.642,.815,0xffebcb)

const standing270=[[-2.478,12.626,1.446,51,0x303037],[-.377,10.656,-1.923,107,0x854637],[3.971,5.781,.157,30,0x803f28]]
export function opticsGuests(sit,stand){
 const f=glasses.frame(null)
 for(let [j,k,c] of [[1,50,0x373439],[5,109,0x367277],[3,106,0x5c5363]]){
  const [x,d,a]=officeChairs[j]
  sit(f.sub(x,-d,a),k,c,{lap:j===1?1:-1,tabletop:.79,edge:.437,raise:.01,foot:0})
 }
 for(let [x,d,a,k,c] of standing270)stand(f.sub(x,-d,a),k,c)
}
export function opticsWalls(g){
 const f=glasses.frame(null)
 const r=(x,d,w,v)=>g.rect(f,x,-d,w,v,.031)
 const strip=(a,b,c,d)=>r((a+b)/2,(c+d)/2,b-a,d-c)
 // Solid offices, closed exam wing, staff space and window returns.
 strip(-9.539,-half+.065,0,30.04)
 strip(-half,half,glasses.depth-.093,30.04)
 strip(elbow270,half,return270-.063,glasses.depth+.103)
 strip(-half,elbow270+.067,0,.149)
 strip(elbow270-.033,elbow270+.071,0,offset)
 strip(elbow270,door-opening/2,offset-.048,offset+.067)
 strip(door+opening/2,half,offset-.048,offset+.067)
 strip(half-.114,half,0,return270)
 glasses.entrance(null,0,g)
 // Aligned with the narrow fins and the display in the front window.
 r(1.061,1.124,1.519,.243)
 strip(-half,-4.637,.093,13.889)
 strip(4.786,half,3.193,10.383)
 strip(1.842,half,10.283,return270)
 strip(1.347,2.066,11.201,glasses.depth)
 const d=desk270
 r(d.x,(d.start+d.stop)*.5,d.w+.036,d.stop-d.start+.061)
 for(let [u,z] of officeChairs)r(u,z,.68,.847)
 const m=service270
 r(m.x,m.d,m.w,.824)
 r(-2.349,14.146,3.649,.492)
 for(let [u,d] of standing270)r(u,d,.509,.435)
}
