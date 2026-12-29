// Emerson, between Hamilton and Forest. The address points are on the
// west-facing facades. d increases eastward, u toward Forest. A single
// parcel wraps around the shared courtyard and the two dining rooms.
import {Frame} from './mesh.js'
import {pi,abs} from './palette.js'
import {swingPair} from './doors.js'

function restaurant(name,x,z,half,depth,door,recess,opening,trim,grid,ceiling){
 const a=pi/2,y=.162
 const frame=b=>new Frame(b,x,z,a,y),lights=[]
 const lamp=(u,d,h,r,k,c)=>lights.push([...frame(null).p(u,h,-d),r,k,c])
 const contains=(X,Z)=>X>x+.005&&X<x+depth&&abs(Z-z)<half
 const entrance=(b,l,g,panel)=>swingPair(frame(b).sub(door,-recess),l,g,opening,2.394,trim,0xb3a381,panel)
 return {name,x,z,y,a,half,depth,door,opening,grid,ceiling,frame,lights,lamp,contains,entrance}
}
export const bucaPlan=restaurant('Buca di Beppo',9.293,236.879,5.947,17.7,-1.498,.09,1.634,0x302e2d,[7,230.5,166,104,6,39],3.836)
export const pizzaPlan=restaurant('Pizzeria Delfina',9.118,254.974,3.346,18.199,0,.218,1.842,0xebc11d,[7,251.375,166,58,6,29],3.813)
export const forestRooms=[bucaPlan,pizzaPlan]
export const courtFrame=b=>new Frame(b,9.237,247.249,pi/2)
export const courtBread={x:23.233,z:250.23,y:.162,a:pi/2,half:1.345,depth:4.047,ceiling:3.88,lights:[]}
for(let z of [249.5,250.94])courtBread.lights.push([24.778,2.559,z,2.81,.772,0xffecce])

// The two-top spacing varies, with the tables pushed together in threes
// and fours. A free bay at the rear lets staff cross the end of the bar.
export const banquette=[2.338,3.163,4.291,5.116,6.238,7.064,8.186,9.011,9.836,10.661,11.824,12.649,13.474]
export const piatti=[0,25,0,0,28,0,0,22,30,0,0,0,35]
export const stools=[2.995,3.789,4.583,5.377,6.171,6.965,7.759,8.553,9.347,10.141,10.935,11.729,12.523,13.317]
export const whitePendents=[2.309,4.201,6.093,7.985,9.877,11.769,13.661]
export const wallPendents=[2.855,5.279,7.709,10.133,12.555]
export const pizzaWindows=[1.558,3.966,6.39,8.812,11.239,13.412]
export const mirrors651=[2.973,5.497,8.021]
export const ovenLight=0xffd493
for(let d of whitePendents)pizzaPlan.lamp(.693,d,2.107,2.788,.757,0xffe1b4)
for(let d of wallPendents)pizzaPlan.lamp(-2.137,d,2.051,2.758,.543,0xffdeab)
for(let d of mirrors651)pizzaPlan.lamp(2.309,d,2.215,2.302,.697,0xffeecb)
for(let i=0;i<6;i++)pizzaPlan.lamp(2.175,1.393+i*2.818,3.044,3.145,.514,0xfff1d7)
for(let u of [-1.70,.426])for(let d of [1.021,15.851])pizzaPlan.lamp(u,d,2.583,3.721,.74,0xfff3d8)
pizzaPlan.lamp(2.143,13.387,1.579,2.833,.837,ovenLight)
pizzaPlan.lamp(-2.844,15.259,2.355,2.403,.733,0xfff0d1)

// Loose furniture is relative to each room. The right salon is narrower
// than the one off the vestibule. Both aisles meet by the arch at the back.
export const partyWall=.441,bucaFront=4.324,bucaBack=14.171
export const bucaAisles=[-2.621,3.145]
export const banquet=(f,fn)=>{
 for(let i=0;i<2;i++)for(let s of [-1,1]){
  const x=bucaAisles[i]+s*(i?(s===1?1.473:1.599):(s===-1?1.717:1.853))
  for(let j=0;j<4;j++){
   const d=5.77+j*2.259,k=(i*8+(s+1)*2+j)
   fn(f.sub(x,-d),k,[26,0,0,35,0,0,22,0,0,29,0,0,26,0,0,0][k],s)
  }
 }
}
export const front643=[[-4.473,2.136,24],[4.583,1.674,0]]
for(let side of [-1,1])for(let d of [2.1,5.857,8.33,10.858,13.002,16.124]){
 const x=bucaAisles[side>0?1:0]
 bucaPlan.lamp(x,d,2.641,3.614,.754,0xffd9a4)
 for(let s of [-1,1])bucaPlan.lamp(x+s*(side>0?1.99:2.427),d,2.148,2.769,.572,s>0?0xffcb89:0xffdfae)
}
bucaPlan.lamp(-.691,1.238,2.184,3.103,.842,0xffedbf)
bucaPlan.lamp(.426,16.746,2.282,2.885,.947,0xffce8e)

export function forestGuests(dine,stand){
 const v=pizzaPlan.frame(null),q=bucaPlan.frame(null)
 banquette.forEach((d,k)=>{
  const n=piatti[k]
  if(n){
   dine(v.sub(-2.844,-d,-pi/2),n)
   dine(v.sub(-1.609,-d,pi/2),n+3)
  }
 })
 stand(v.sub(1.805,-10.426,-pi*.491),47,0xefe4d5)
 stand(v.sub(1.747,-3.953,-pi*.5),44,0x2a3432)
 stand(v.sub(1.801,-13.16,pi*.53),37,0xeae6d8)
 const group=(p,n)=>{
  if(!n)return
  for(let v of [-1,1]){
   dine(p.sub(-.292,.737*v,v>0?pi:0),n+(v===1?2:0))
   if(n%2===0)dine(p.sub(.292,.731*v,v>0?pi:0),n+(v===1?1:4))
  }
 }
 banquet(q,(p,k,n)=>group(p,n))
 for(let [x,d,n] of front643)group(q.sub(x,-d),n)
 stand(q.sub(.119,-2.813,pi*.231),46)
}

export const bucaWalls=(f,fn)=>{
 for(const [i,x] of bucaAisles.entries())for(let s of [-1,1]){
  const end=s<0?(i?partyWall:-5.92):(i?5.92:partyWall)
  for(let d of [bucaFront,bucaBack]){
   const u=x+.925*s
   fn(f.sub((u+end)/2,-d),abs(u-end),.191)
  }
 }
 fn(f.sub(partyWall,-(bucaBack+bucaFront)/2,pi/2),bucaBack-bucaFront+.154,.216)
}
export function forestFoot(g,r){
 const p=r[4],q=bucaPlan.frame(null),v=pizzaPlan.frame(null)
 // The rest of the assessor's polygon, including the jog beside the
 // glazed kitchen return in the garden, is still closed.
 const end=bucaPlan.x+bucaPlan.depth,rear=pizzaPlan.x+pizzaPlan.depth
 g.poly([end,242.81,...p.slice(2,14),rear,251.61,rear,258.107,9.331,258.107,...p.slice(16,-4),end,230.83])
 g.wall(q.x,230.936,end,230.936,.142)
 g.wall(q.x,242.806,end,242.806,.141)
 g.wall(v.x,251.571,rear,251.571,.166)
 g.wall(v.x,258.11,rear,258.11,.119)
 for(let shop of forestRooms){
  const {frame,half,door,opening}=shop
  for(let s of [-1,1]){
   const edge=door+s*opening*.5
   g.rect(frame(null),(edge+half*s)/2,-.008,abs(half*s-edge),.431,.034)
  }
  shop.entrance(null,0,g)
 }
 const rect=(p,u,d,w,r)=>g.rect(p,u,-d,w,r,.038)
 // Delfina, the banquette screen, bar, takeout and serving counters.
 rect(v,-2.251,7.873,2.096,12.563)
 rect(v,.798,8.102,.994,12.225)
 rect(v,.142,8.156,.56,10.984)
 rect(v,2.855,9.11,.942,18.1)
 rect(v,1.622,1.885,1.697,.749)
 rect(v,-2.747,1.018,1.117,.625)
 rect(v,1.502,15.579,1.858,.806)
 rect(v,1.818,16.794,1.312,1.723)
 rect(v,-1.199,17.623,4.227,1.113)
 rect(v,-2.105,16.625,1.772,1.426)
 // Buca's front parlor, host and twin dining rooms.
 bucaWalls(q,(p,w,r)=>rect(p,0,0,w,r))
 for(let s of [-1,1]){
  rect(q,s*5.57,9.056,.775,9.714)
  for(let d of [bucaFront,bucaBack])rect(q,bucaAisles[1]+s*.997,d,.236,.932)
 }
 rect(q,.121,2.104,1.509,.776)
 rect(q,0,16.846,4.313,1.642)
 rect(q,-5.408,15.981,.914,3.416)
 rect(q,5.454,15.993,.918,3.436)
 rect(q,-3.216,17.367,2.353,.559)
 rect(q,3.216,17.367,2.353,.559)
 const suite=p=>rect(p,0,0,1.469,2.023)
 banquet(q,suite)
 for(let [x,d]of front643)suite(q.sub(x,-d))
}
