// In 2018 the gallery at 220 Hamilton had a high, two-bay showroom
// and a lower strip between the two-bay room and the office lobby.
// Keep its three wide connections and the original cutout for the door.
import {pi} from './palette.js'
import {Frame} from './mesh.js'
import {swingPair} from './doors.js'

export const sill=152.711,base=.162,high=4.119,low=3.166
export const sides=[-1,1],left=28.889,right=40.454,wall=36.637,aisle=37.246
export const doorW=1.821,doorH=2.421
export const frontEye=b=>new Frame(b,38.842,sill,pi,base)
export const insideEye=b=>new Frame(b,0,sill,0,base)
export const eyePortals=[[.953,3.992],[7.047,10.031],[12.004,14.013]]
export const eyeRoom={
 name:'Palo Alto Eyes Optometry',x:34.661,z:sill,y:base,a:pi,half:5.818,depth:12.454,
 grid:[28.092,149.831,104,132,86,5],ceiling:base+high,
 contains:(x,z)=>x>left&&x<right&&z>sill&&z<sill+12.391,lights:[]
}
// Retain the two front counters on the lower side from the as-built
// plan. The return at the second counter is now the pickup area.
export const stations=[6.049,8.578,11.132]
export const eyePiers=[
 [28.881,29.113,.497],[32.087,33.224,.553],[36.091,37.351,.564],[40.341,40.543,.438]
]
export const fittings=[[31.026,4.361],[34.552,4.921]]
export const eyeWindow=[30.595,34.6595]
export function eyeSeats(b,seat){
 const f=insideEye(b)
 for(let [i,[x,z]]of fittings.entries())for(let s of sides){
  seat(f.sub(x+.021,z+s*.769,s<0?.121*i:pi-.055*i),i?0:s<0?32:51,false)
 }
 for(let i=0;i<3;i++)seat(f.sub(30.109+i*.827,9.911,pi),i===0?26:0,true)
}
export function eyeGuests(at){
 const f=insideEye(null)
 eyeSeats(null,(q,k)=>{if(k)at(q,0,0,pi/2,0,k,.982)})
 at(f,39.637,5.344,1.934,2,50,.975)
 at(f,39.294,6.957,-1.162,2,38,.989)
 at(f,30.029,7.122,3.017,4,23,.984)
 at(f,35.116,1.688,-.262,3,33,.977)
 at(f,34.742,7.57,3.011,3,30,.983)
}
export function eyeWalls(g){
 const q=insideEye(null)
 function fill(x,X,z,Z,r=.026){g.rect(q,(x+X)/2,(z+Z)/2,X-x,Z-z,r)}
 for(let [u,U,d]of eyePiers)fill(u,U,-.516,d)
 // Retail stock and treatment rooms at the back remain private.
 fill(left,wall,10.449,12.635)
 fill(aisle,right,11.484,12.644)
 let start=0
 for(let [a,b]of eyePortals){
  fill(wall,aisle,start,a>11?12.642:a)
  start=b
 }
 for(let x of eyeWindow){
  fill(x-1.53,x+1.53,-.028,.064)
  fill(x-1.123,x+1.123,.081,.886)
 }
 swingPair(frontEye(),0,g,doorW,doorH,0)
 for(let s of sides)fill(s<0?37.264:39.756,s<0?37.93:right,-.027,.086)
 fill(left,29.434,.461,10.245)
 fill(36.158,wall,4.077,6.929)
 fill(right-.143,right,0,11.487)
 fill(right-.472,right,1.161,3.917)
 for(let z of stations)fill(38.667,right,z-.352,z+.352)
 fill(right-.574,right,5.942,11.261)
 fill(38.467,38.837,5.769,6.304)
 fill(29.438,32.275,10.252,10.479)
 fill(32.838,36.132,10.319,10.522)
 for(let [x,z]of fittings)fill(x-.762,x+.762,z-.468,z+.468)
 fill(32.711,33.912,7.076,8.034)
 fill(33.565,35.419,9.711,10.361)
 eyeSeats(null,(p,k,soft)=>g.rect(p,0,soft?.032:.047,soft?.752:.59,soft?.741:.645,.022))
 eyeGuests((p,u,v,a,m)=>{if(m>=2)g.post(p,u,v,.262)})
}
function lamp(x,z,h,r,p,c=0xfff4e3){
 eyeRoom.lights.push([x,h+base,z+sill,r,p,c])
}
for(let [u,x]of [[.965,30.355],[.987,34.468],[2.998,29.682],[6.351,29.786],[8.341,29.697],
 [2.462,36.165],[5.158,35.896],[8.26,36.097],[7.604,33.476],[9.49,31.214],[9.598,34.084]]){
 lamp(x,u,2.155,2.195,.418,u<1?0xffe6c2:0xfff4e3)
}
for(let x of [30.737,34.291])for(let z of [2.636,6.058,9.618])lamp(x,z,3.557,3.674,.307)
for(let [x,z]of fittings)lamp(x,z,2.491,2.466,.651)
for(let z of [1.396,3.676,6.114,8.49,10.807])lamp(38.838,z,2.518,2.769,.543)
for(let z of stations.slice(0,2))lamp(39.83,z-.32,1.733,1.876,.368)
