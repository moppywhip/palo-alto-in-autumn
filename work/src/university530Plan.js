// 530 and University Court. Ground floor outlines and corridor widths
// follow the existing-area diagrams M3.2 & M3.3 and boundary survey.
import {Frame} from './mesh.js'
import {pi,clamp} from './palette.js'
import {tassoGrade,bayWalls} from './universityCurb.js'
import {swingPair} from './doors.js'

const x=574.682,z=11.519,y=.162
export const at530=b=>new Frame(b,x,z,pi,y)
export const salonDoor=b=>at530(b).sub(0,-.527)
export const salonW=1.914,salonH=2.326
export const salon={
 name:'Le Salon Doré',x:573.178,z,a:pi,y,half:6.143,depth:12.787,ceiling:3.602,
 grid:[566.807,9.623,106,121,63,3],
 contains:(X,Z)=>X>567.221&&X<579.108&&Z>z+(Math.abs(X-x)<1.39?.526:.123)&&Z<z+12.682,
 lights:[]
}
export const stations=[5.549,7.316,9.083,10.85],nails=[5.873,7.641,9.409]
export const desk=f=>f.sub(-2.31,-2.276)
export const salonSeats=(b,fn)=>{
 const f=at530(b)
 // Seat angles include the small turns of empty styling chairs.
 for(let [k,d] of stations.entries()){
  fn(f.sub(4.682,-d,-pi/2+[-.294,0,.052,.205][k]),k===1?36:0,'hair',k)
  if(k<3)fn(f.sub(-3.31,-d,-pi/2),0,'spa',k)
 }
 for(let [i,d] of nails.entries())for(let s of [-1,1]){
  const k=[[48,29],[0,0],[49,0]][i][(s+1)/2]
  fn(f.sub(.743+s*.613,-d+(i===1&&s<0?.071:0),s*pi/2+(k?0:.139*s)),k,'mani',i)
 }
 fn(f.sub(6.827,-2.072,pi/2),31,'wait',0)
}
export function salonGuests(at){
 salonSeats(null,(q,k,t)=>{
  if(k)at(t==='hair'?q.sub(0,0,0,.101):q,0,0,pi/2,0,k,.978)
 })
 const f=at530(null)
 at(f,-2.399,-3.128,2.051,2,51,.992)
 at(f,-3.439,-1.295,-1.127,2,21,.993)
 at(f,4.012,-7.023,-.426,4,44,.986)
 at(f,1.758,-11.437,-1.892,3,24,.981)
}
function salonWalls(g){
 const f=at530(null)
 const fill=(u,U,d,D,p=.025)=>g.rect(f,(u+U)/2,-(d+D)/2,U-u,D-d,p)
 // Suite B has its own door along the left-hand edge of the frontage.
 fill(-7.594,-4.373,.002,28.144)
 fill(-4.381,7.592,12.672,28.136)
 fill(-4.392,-3.827,4.531,12.676)
 fill(7.385,7.594,.002,12.715)
 fill(5.791,7.387,4.472,12.691)
 for(let s of [-1,1]){
  fill(s===1?.96:-4.464,s===1?7.417:-.96,.001,.532)
 }
 swingPair(salonDoor(),0,g,salonW,salonH,0)
 fill(6.319,7.397,1.216,4.171)
 fill(4.276,5.352,1.602,3.051)
 fill(6.433,7.211,.391,1.202)
 fill(3.691,4.407,3.366,4.113)
 fill(-4.379,-4.007,.419,4.531)
 fill(-3.807,-.813,1.951,2.611)
 fill(-3.831,-1.329,4.187,4.562)
 fill(-3.902,-3.415,4.522,11.148)
 fill(-3.871,-2.881,10.406,11.293)
 fill(-3.836,-.158,11.797,12.676)
 fill(.409,3.357,12.319,12.684)
 fill(5.291,5.797,4.484,11.764)
 fill(4.998,5.793,11.773,12.693)
 fill(.386,1.104,5.16,10.119)
 for(let d of stations.slice(0,3)){
  fill(-3.412,-2.011,d-.543,d+.543)
  fill(-2.103,-1.677,d-.293,d+.293)
 }
 salonSeats(null,(q,k,type)=>{
  if(type==='hair')g.rect(q,0,.139,.786,1.071,.036)
  if(type==='mani')g.post(q,0,0,.304)
 })
 salonGuests((q,u,v,a,p)=>{if(p>=2)g.post(q,u,v,.244)})
}

export const C=589.885,front=11.579,rear=40.268
export const courtW=1.87,courtH=2.278
export const northDoor=b=>new Frame(b,C,16.418,pi,y)
export const southDoor=b=>new Frame(b,C,38.997,0,y)
export const lobby={
 name:'University Court',x:C,z:16.418,a:pi,y,half:1.784,depth:22.582,ceiling:2.981,
 grid:[C-2.25,9.873,37,251,18,3],
 contains:(x,z)=>Math.abs(x-C)<1.774&&z>16.418&&z<38.997,lights:[]
}
// Corridor opens out at the stair, elevator and office doors.
// Store the sections once for the navigation mesh and both walls.
export const hall=[
 [16.418,.989],[20.393,.989],[20.999,1.581],[26.314,1.581],
 [26.912,1.009],[31.638,1.009],[32.293,1.629],[36.013,1.629],
 [36.629,1.021],[38.997,1.021]
]
export const beds=[
 [567.068,570.689],[572.774,580.284],[582.419,588.632],[591.143,597.446]
]
export const backSteps=[
 [570.723,572.742,40.961,42.618,44.614,45.713,.442],
 [580.292,582.302,40.947,42.572,44.61,45.749,.442],
 [588.642,591.128,39.14,41.739,44.614,45.689,.541]
]
export function universityGrade(x,z){
 if(z<11)return tassoGrade(x,z)
 if(x<570.71||x>591.149||z<39.121||z>45.749)return null
 for(const [a,b,start,land,d,end,h] of backSteps)if(x>=a&&x<=b&&z>=start&&z<=end)
  return y+(h-y)*(a>585?clamp((z-start)/(land-start)):1)*clamp((end-z)/(end-d))
 return null
}
export function universityWalls(g){
 salonWalls(g)
 bayWalls(g)
 const f=new Frame(null)
 const fill=(x,X,z,Z,p=.024)=>g.rect(f,(x+X)/2,(z+Z)/2,X-x,Z-z,p)
 for(let s of [-1,1]){
  const side=s===1?597.491:582.279
  let path=[C+s*1.021,41.802,side,41.802,side,12.648,C+s*.986,12.648]
  for(let [z,w]of hall)path.push(C+s*w,z)
  g.poly(path,.059)
  for(let i of [2.239,6.379]){
   g.disc(C+s*i,front+1.228,1.241)
   g.disc(C+s*i,rear-1.228,1.228)
  }
  const u=C+s*4.28
  fill(u-1.462,u+1.462,front+1.03,front+1.263)
 }
 // The southwestern part of 546 is missing from the generalized footprint.
 fill(597.491,602.162,11.56,41.75)
 swingPair(northDoor(),0,g,courtW,courtH,0)
 swingPair(southDoor(),0,g,courtW,courtH,0)
 for(let [a,b] of beds)fill(a,b,39.67,45.826,.047)
 for(let [a,b,start]of backSteps)for(let x of [a+.058,b-.058])g.wall(x,start,x,45.742,.077)
 fill(567.165,570.609,39.584,41.625)
 fill(570.598,572.788,39.581,40.951)
 fill(572.712,580.366,39.552,41.801)
 fill(580.267,582.337,39.568,40.931)
 for(let x of [582.717,597.08])g.disc(x,11.207,.359)
}
function bulb(t,u,d,h,r,k,c){
 t.lights.push([t===salon?x-u:C-u,h+y,t.z+d,r,k,c])
}
for(let d of stations){
 bulb(salon,5.042,d,2.018,1.892,.501,0xffe7c1)
 if(d<10)bulb(salon,-2.988,d,2.383,2.218,.519,0xffdfb4)
}
for(let d of nails)bulb(salon,.699,d,2.015,2.154,.628,0xffefe2)
for(let u of [.598,2.244])bulb(salon,u,11.913,1.896,1.726,.576,0xffeadf)
for(let [u,d]of [[-2.438,2.139],[2.481,2.354],[5.526,2.2],[2.811,6.28],[2.799,9.882],
 [-1.638,10.975],[-1.187,6.929],[-3.683,1.593]])bulb(salon,u,d,2.517,2.718,.446,0xffe7d1)
export const luminaires=[17.93,20.795,23.294,25.836,28.781,31.607,34.478,37.451]
for(let h of luminaires)bulb(lobby,0,h-lobby.z,2.413,2.813,.547,0xfff4e3)
