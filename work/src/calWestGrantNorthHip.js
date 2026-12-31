// 410 Sherman. The west hip meets the long ridge at a right angle.
// A second hip forks towards the diagonal entrance. The triangular
// metal saddle behind it has two roof units and a small access curb.
import {M,tint} from './palette.js'
import {facet,skirt,span} from './willowApproachCraft.js'
import {ventilator} from './calBirchJoinery.js'

const low=6.326,high=9.104,cap=0x706961,soffit=0x796147
const outer=[
 [-46.192,low,69.987],[-8.968,low,70.206],[-9.064,low,79.697],[-16.154,low,79.642],
 [-29.518,low,93.184],[-36.942,low,85.893],[-46.251,low,85.853]]
const [a,b,c,d,e,f,g]=outer
const h=[-41.471,high,74.886],j=[-13.762,high,75.086]
const k=[-19.264,high,75.034],m=[-29.492,9.127,85.392],p=[-41.492,9.069,81.136]
const s=[-36.849,low,79.468],t=[-30.841,low,79.527]
const xz=nodes=>nodes.flatMap(([x,,z])=>[x,z])
const top=()=>low

function plane(q,A,B,C,color){
 const [x,y,z]=A,r=B[0]-x,v=B[2]-z,u=C[0]-x,w=C[2]-z
 const ax=((B[1]-y)*w-(C[1]-y)*v)/(r*w-u*v)
 const az=((C[1]-y)*r-(B[1]-y)*u)/(r*w-u*v)
 facet(q,xz([A,B,C]),(X,Z)=>y+(X-x)*ax+(Z-z)*az,color,M.SLATE,.143,soffit)
}

export function interlockingHips(q,l){
 for(let [side,c0]of [
  [[a,b,j,k,h],0x79716b],[[b,c,j],0x756d65],[[j,c,d,k],0x716861],
  [[k,d,e,m],0x746961],[[e,f,m],0x80776d],[[f,t,k,m],0x756c64],
  [[s,t,k,h],0x776d66],[[h,s,f,p],0x786f65],[[p,f,g],0x786f68],[[a,h,p,g],0x776f66]
 ]){
  for(let i=2;i<side.length;i++)plane(q,side[0],side[i-1],side[i],c0)
 }
 facet(q,xz([s,t,f]),top,0xa69c92,M.TIN,.14)
 skirt(q,xz(outer),top,.174,0x77614d)
 for(let [A,B]of [[h,j],[h,p],[m,k],[p,f],[p,g],[m,e],[m,f],[a,h],[b,j],[c,j]]){
  q.beam(A,B,.137,.109,cap,M.SLATE)
 }
 ventilator(q,l,-35.879,low,80.593,1.051,1.254,.897,0x88837c)
 ventilator(q,l,-34.511,low,80.352,.764,.803,.592,0x89857b)
 q.box(-35.667,6.401,81.947,1.037,.161,.794,0xb0a69a,M.METAL,31)
 if(!l)return
 for(let [A,B]of [[d,e],[e,f],[f,g],[c,d],[g,a]]){
  const r=span(q,A[0],A[2],B[0],B[2])
  const N=Math.floor(r.len/.227)
  for(let i=0;i<N;i++){
   r.box((i+.5-N*.5)*r.len/N,6.072,-.057,.087,.105,.202,tint(0xb3936e,i%2?.973:1.023),M.PLANK)
  }
 }
}
