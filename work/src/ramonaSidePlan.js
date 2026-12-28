// Behind the projecting gable, the bakery entrance faces back towards
// the stair. The two arches along Ramona are the side windows.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {swing} from './doors.js'

export const marvel={
 x:96.904,z:53.575,y:.162,door:.154,recess:.245,opening:1.138,
 grid:[94.125,50.625,48,83,21,2]
}
export const cakes=b=>new Frame(b,marvel.x,marvel.z,pi,marvel.y)
export function inMarvel(x,z){
 return x>=94.778&&x<=99.282&&z>=53.81&&z<=60.176
}
// The window tables face one another in pairs. Outside there are two
// little metal café tables with two cane chairs each, under the hood.
export function seating(f,table,seat){
 for(let [j,d] of [1.321,3.372,5.429].entries()){
  const v=f.sub(1.604,-d)
  table(v,j)
  for(let s of [-1,1])seat(v.sub(.035*s,-s*.559,s<0?pi+.046:-.092),j,s)
 }
 for(let s of [-1,1]){
  const x=s<0?-1.364:1.642
  const v=f.sub(x,.968,0,.119-marvel.y),j=s<0?3:4
  table(v,j)
  for(let k of [-1,1])seat(v.sub(k*.526,.119+k*.061,k*(pi/2+.212)),j,k)
 }
}
export function sideGuests(at,patio=false){
 const f=cakes(null)
 seating(f,()=>{},(q,j,s)=>{
  if((j>=3)!==patio)return
  if((j===1||j===3)&&s===-1||j===2&&s===1||j===4)at(q,0,0,pi/2,0,24+j*2+s,j===2?.958:.98)
 })
 if(patio)return
 for(let p of [
  [-.243,-4.541,2.951,2,26,.967],
  [-1.838,-4.676,.29,1,30,.964],
  [-1.934,-2.372,3.336,3,25,.968]
 ])at(f,...p)
 // Positions match the swivel chairs in the two front salon rooms.
 const salon=new Frame(null,94.873,21.932,pi/2,.162)
 for(let [x,z,a]of [[-3.65,-2.028,-.3],[3.508,-2.218,.932],[7.189,-5.095,1.041]]){
  const v=salon.sub(x,z,a)
  for(let s of [-1,1])at(v,0,.697*s,-s*pi/2,0,s>0?24:32,.948)
 }
 at(salon,.137,-2.166,3.125,1,22,.968)
 at(salon,-1.032,-3.997,1.266,1,27)
 const gallery=new Frame(null,100.643,39.475,pi/2,.153)
 at(gallery,.524,-1.688,1.846,2,34,.971)
 at(gallery,-1.829,-1.956,-.883,3,30)
 at(gallery,.634,-4.959,-1.917,3,32,.956)
 const bank=new Frame(null,94.52,60.307,pi/2,.164)
 at(bank,2.027,-3.274,-.838,3,32,.966)
 at(bank,2.693,-4.182,2.083,1,38)
 at(bank,8.62,-2.118,-1.157,3,26)
}
export function plazaBankWalls(g){
 const f=cakes(null),{door,recess,opening}=marvel
 // Trace the arcade's south wall, its two setbacks and the notch
 // for the pastry shop. Keep the recessed ATM accessible from Ramona.
 g.poly([100.625,46.71,100.625,49.803,99.288,49.803,99.288,53.575,
   96.904-door+opening/2,53.575,96.904-door+opening/2,53.933,
   97.358,53.933,97.358,60.147,94.764,60.147,94.764,53.885,
   96.904-door-opening/2,53.885,96.904-door-opening/2,53.575,
   94.52,53.575,94.52,63.799,95.023,63.799,95.023,66.983,94.52,66.983,
   94.52,71.59,125.06,71.59,125.06,51.66,121.94,51.66,117.55,46.71],.055)
 g.wall(125.14,64.697,125.14,66.781,.097)
 swing(f.sub(door,-recess),0,g,opening,0,0,0,1)
 // Bar ends, window chairs, clipped box trees and the customer
 // reading the cake tags. The remaining people are behind the cases.
 g.rect(f,-.982,-3.396,.961,6.25,.046)
 g.rect(f,.044,-6.485,3.873,.232,.053)
 g.post(f,-.243,-4.541,.213)
 for(let s of [-1,1])g.post(f,1.911*s,.291,.235)
 seating(f,q=>g.post(q,0,0,.358),q=>g.post(q,0,0,.267))
}
