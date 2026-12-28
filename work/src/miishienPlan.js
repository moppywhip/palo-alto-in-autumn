// The entrance is the middle pair under the eastern arch, closest to
// the tea shop. Local x runs towards Bryant, negative z into the shop.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {swingPair} from './doors.js'

export const miishien={
 x:234.105,z:12.441,y:.162,
 door:-2.0325,opening:1.916,
 half:4.033,depth:15.031,service:13.118,
 grid:[229.875,9.625,69,146,50,2]
}
export const teaRecess=.928
export function foyerSurvey(d){
 const row=d.b.find(r=>r[0]===59385)
 if(!row)return
 const p=row[4]
 p[13]=p[15]=11.47+teaRecess
 p[21]=p[23]=p[29]=p[31]=miishien.z
}
export const noodles=b=>new Frame(b,miishien.x,miishien.z,pi,miishien.y)
export const posts=[2.741,5.592,8.443,11.294]
// [bay offset from centre, offset within bay, projection, scale].
export const foyerPots=[
 [-2.0325,-1.73825,.347,.882],[-2.0325,1.73825,.347,.882],
 [2.13,1.452,.536,1.008],[2.13,1.123,.382,.837],
 [2.13,-1.365,.421,1.158],[2.13,-1.107,.671,.644]
]
export const host=f=>f.sub(1.273,-1.348,-.061)
export const topping=f=>f.sub(3.694,-1.134,pi/2)
export function inMiishien(x,z){
 const v=miishien
 return x>v.x-v.half&&x<v.x+v.half&&z>=v.z-.043&&z<v.z+v.depth
}
// Each row pairs the diners seated opposite one another. Zero marks an
// empty chair. A negative number is a diner between courses.
const guests=[
 [[-26,21],[32,0]],[[23,0],[31,34],[29,24]],
 [[0,28],[33,-23],[24,0]],[[35,25],[22,33],[0,-29]],
 [[0,27],[0,21],[30,32]],[[26,24],[30,27],[-31,0]],
 [[35,-21],[0,26],[0,0]],[[24,29],[-33,0],[28,27]]
]
export function diningPlan(b,table,chair){
 const f=noodles(b)
 for(let [j,D]of posts.entries())for(let side of [-1,1]){
  const i=j*2+(side+1)/2,group=guests[i],n=group.length
  const x=side*(3.78-.348*n),d=D+(i===1?.061:i===3?.014:0),w=n*.696
  const p=f.sub(x,-d)
  table?.(p,w,i)
  for(let k=0;k<n;k++)for(let s of [-1,1]){
   const u=(k-(n-1)/2)*.696
   const choice=group[k][(s+1)/2],angle=!choice?.046*s:0
   const v=p.sub(u,s*(choice?.662:.62),s>0?pi+angle:angle)
   chair?.(v,choice,k,i,s)
  }
 }
}
export function noodleGuests(at){
 diningPlan(null,null,(q,c,k,i,s)=>{
  // Only diners with utensils have the chopstick joint in their mesh.
  if(c)at(q,0,0,pi/2,c<0?0:1,c<0?-c:52+(c-20)%12,c>0?1:.973)
 })
 const f=noodles(null)
 at(host(f),-.114,-.455,1.931,3,32,.972)
 at(f,-1.369,-13.984,1.284,2,29,.963)
 at(f,1.572,-14.11,1.862,3,25)
 at(f,3.275,-14.361,-1.47,4,24,.965)
 at(f,-3.387,-12.707,.164,4,30,.974)
}
export function noodleWalls(g,r){
 const f=noodles(null),v=miishien,L=v.x-v.half,R=v.x+v.half,back=r[4].at(-1)
 const x=v.x-v.door,w=v.opening/2,z=v.z
 // The dining room and the two recessed shop fronts share one roof.
 // The service counter forms the back edge of the public floor.
 const outer=r[4].slice(0,20)
 g.poly([...outer,238.13,z,x+w,z,x+w,z+.107,R,z+.107,R,z+v.service,L,z+v.service,
   L,z+.107,x-w,z+.107,x-w,z,234.145,z,234.145,11.47,233.79,11.47,233.79,z,
   230.16,z,230.16,11.47,229.9,11.47,229.9,back,249.38,back],.052)
 swingPair(f.sub(v.door,0),0,g,v.opening)
 for(let [a,x,d,k]of foyerPots)g.post(f,a+x,d,.154*k)
 for(let d of posts)g.rect(f,.019,-d,.45,.457,.047)
 g.rect(host(f),0,0,1.046,.589,.05)
 g.rect(topping(f),0,0,1.576,.663,.046)
 diningPlan(null,(p,w)=>g.rect(p,0,0,w,1.737,.053))
 noodleGuests((q,x,z,a,action)=>{
  if(action>=2)g.post(q,x,z,.214)
 })
}
