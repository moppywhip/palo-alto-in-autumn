// 541 Ramona. Distances are relative to the shopfront axis, positive
// across toward the arched Dugout window and inward toward the kitchen.
import {pi} from './palette.js'
import {cardShop} from './cardinalPlan.js'
const entry=91.791,C=94.416,d=15.216,x=94.521
export const pro=cardShop('The Pro',x,C,pi/2,15.804,d,entry-C,1.223,1.192,[92.5,86,149,140,6,46],0x513323,-1,2.476)
export const proFrame=b=>pro.frame(b).sub(pro.door,0)
const {contains,offset}=pro
pro.contains=(X,Z)=>contains(X,Z)&&(Math.abs(Z-entry)>1.433||X-x>offset-.027)
pro.ceiling=5.554
const lamp=(u,D,...rest)=>pro.lamp(u+pro.door,D,...rest)
for(let u of [-4.312,-1.712,2.562])lamp(u,1.972,2.728,3.532,1.464,0xffe9c5)
for(let D of [4.242,7.674,11.106,14.372]){
 lamp(-4.386,D,2.752,4.017,2.28,0xffdfb4)
 lamp(-1.144,D,3.947,4.817,2.158,0xffe2c7)
 lamp(2.822,D,2.913,3.817,2.185,0xffe0ad)
 lamp(5.448,D,2.911,3.631,1.473,0xffefc7)
 lamp(9.024,D,2.837,4.974,2.294,0xffdcae)
}
lamp(7.963,1.705,3.134,4.392,1.617,0xffedc9)
lamp(.127,14.523,2.091,3.613,1.178,0xf4fcff)
lamp(4.022,6.992,1.75,3.551,1.771,0xffda92)
// Five two-tops in the bay, four leather booths and a run of
// freestanding tables against the long banquette. Angles face +Z.
export const bay541=[-4.021,-2.794,-1.609,2.136,3.825]
export const row541=[4.171,5.707,7.243,8.779,10.315,11.851,13.387]
export const box541=[5.38,7.194,9.008,10.822]
export const benchX=-1.411
export const high541=[4.418,7.617,10.816]
export const bar541=[5.172,6.056,6.94,7.824,8.708,9.592,10.476,11.36,12.244]
export const fronts541=[2.102,2.974,3.846]
export const outside541=[-3.136,2.951,6.819]
export const staff541=[[2.708,6.339,pi-.012,46,0x254635],[2.991,10.827,.487,50,0x322f29],[1.579,14.394,1.633,44,0xf8f0ec],[-.258,14.399,1.592,47,0xddd2bc]]
const club=[0x2c5c4e,0x773624,0xc2a566,0x395363,0x66413c,0x3d5055,0xb3a393,0x384246,0x864336,0x675d61]
const kit=[22,28,32,27,31,25,106,113,21,33,29,108,49,24,30,35,104,23]
export function proGuests(sit,stand){
 const f=proFrame(null)
 let n=0
 const place=(u,D,a,tall=false,zone=0)=>{
  const k=kit[n%kit.length],c=club[(3*n+zone)%club.length],s=n++%2?1:-1
  const support=tall?{raise:.285,foot:.343,lap:s,tabletop:1.071,edge:.428}:
   {raise:0,foot:0,lap:s,tabletop:.759,edge:.307}
  sit(f.sub(u,-D,a),k,c,support,tall)
 }
 for(let i of [1,2,4]){
  place(bay541[i],.469,pi)
  if(i!==2)place(bay541[i]+.02,1.812,0)
 }
 for(let i of [1,2,4,6]){
  place(-4.617,row541[i],-pi/2)
  if(i!==4)place(-3.425,row541[i],pi/2)
 }
 for(let j of [0,2,3]){
  const d=box541[j]
  for(let s of [-1,1]){
   place(benchX+.371,d+.601*s,s<0?pi:0)
   if(j===2||s===1&&j===0)place(benchX-.37,d+.601*s,s<0?pi:0)
  }
 }
 for(let i of [0,1,3,6,7])place(1.039,bar541[i],-pi/2,true,1)
 place(fronts541[1],3.638,pi,true,1)
 for(let i of [0,2]){
  for(let s of [-1,1])for(let u of (i?[8.481]:[7.738,8.481,9.224]))
   place(u,high541[i]+s*.919,s<0?pi:0,true,2)
 }
 for(let [u,D,a,k,c] of staff541)stand(f.sub(u,-D,a),k,c)
}
export function proWalls(g){
 const f=proFrame(null)
 const box=(u,D,w,h,p=.029)=>g.rect(f,u,-D,w,h,p)
 const strip=(a,b,c,d)=>box((a+b)*.5,(c+d)*.5,b-a,d-c)
 // Wall at the edge of the original surveyed outline. The open galley
 // runs across the back of the main room.
 g.poly([x+d,86.643,124.2,86.91,123.57,98.06,118.16,98.09,118.08,102.29,x+d,102.37],.081)
 strip(-5.297,-4.926,0,d)
 strip(10.199,10.58,0,d)
 for(let s of [-1,1]){
  const a=s<0?-5.281:1.422,b=s<0?-1.422:10.534
  strip(a,b,0,s<0?.237:.227)
  strip(s>0?.61:-1.43,s>0?1.43:-.61,1.118,1.34)
  box(s*1.163,.671,.541,1.229)
 }
 pro.entrance(null,0,g)
 strip(5.252,10.344,.018,.885)
 // Dining and Dugout have a connecting passage in front of the island.
 for(let u of bay541)box(u,1.106,1.024,2.106)
 strip(-4.893,-1.029,.076,.762)
 strip(1.037,4.91,.076,.762)
 strip(-4.919,-4.396,1.787,14.38)
 for(let z of row541)box(-3.871,z,1.558,1.079)
 strip(-2.238,-.596,3.694,11.791)
 strip(-2.551,5.817,13.434,d+.049)
 strip(-4.961,-2.551,14.151,d+.039)
 strip(5.787,10.377,13.212,d+.049)
 strip(1.423,5.428,4.033,12.536)
 for(let D of bar541)box(1.039,D,.577,.558)
 for(let u of fronts541)box(u,3.638,.558,.578)
 for(let D of high541)box(8.304,D,3.943,2.354)
 // The two tall ledges along the historic arched window, and the exit
 // recess at its right-hand end as seen from inside.
 strip(5.201,5.641,0,2.065)
 strip(8.815,10.298,.866,2.224)
 for(let u of [6.666,8.031])box(u,1.361,.561,.552)
 for(let u of outside541){
  box(u,-.832,.706,.711)
  for(let s of [-1,1])box(u+s*.652,-.832,.479,.479)
 }
 for(let u of [-4.922,4.766])box(u,-.416,.678,.678)
}
