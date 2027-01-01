// @ts-check
// The two fields are independent. The Birch field gets higher
// towards its inside edge. The field over the post office stair
// is nearly level. Dimensions follow the roof returns in 3DEP.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,rng,tint} from './palette.js'
import {N,S,join,road,piers} from './calThompsonPlan.js'

const aluminum=0xb7bbbb,steel=0x878e8d,sill=0x6e7474,web=0x636865
const front=N-.081,back=S+.278,span=back-front
const arrays=[
 {a:148.723,b:180.633,h:6.621,slope:.0777,n:16,gap:.096,posts:[0,2,4,6]},
 {a:191.471,b:223.187,h:8.739,slope:.0047,n:14,gap:.316,posts:[8,10,12,14]}
]
/** @typedef {typeof arrays[number]} ArrayPlan */
/** @param {ArrayPlan} p @param {number} x */
const height=(p,x)=>p.h+(x-p.a)*p.slope
/** @param {Frame} f @param {ArrayPlan} p @param {Detail} l */
function panels(f,p,l){
 const rand=rng(p.n*179)
 const d=(p.b-p.a+p.gap)/p.n,w=d-p.gap
 for(let i=0;i<p.n;i++){
  const a=p.a+i*d,b=a+w
  const y=height(p,a),Y=height(p,b)
  const top=tint(0x45515d,rand.b(.957,1.078))
  f.b.quad(f.p(a,y,back),f.p(b,Y,back),f.p(b,Y,front),f.p(a,y,front),top,M.METAL)
  f.b.quad(f.p(a,y-.068,front),f.p(b,Y-.068,front),f.p(b,Y-.068,back),f.p(a,y-.068,back),
   tint(0xc5c0b2,rand.b(.916,1.013)),M.METAL)
  for(let x of [a+.021,b-.021]){
   f.box(x,height(p,x)-.029,(front+back)/2,.043,.084,span+.022,aluminum,M.METAL)
  }
  for(let z of [front,back])f.beam([a,y-.032,z],[b,Y-.032,z],.083,.048,aluminum,M.METAL)
  if(!l)continue
  for(let x of [a+w*.218,b-w*.218]){
   f.box(x,height(p,x)-.157,(front+back)/2,.064,.181,span+.433,web,M.METAL)
   f.box(x+.019,height(p,x)-.229,(front+back)/2,.119,.025,span+.451,sill,M.METAL)
  }
  if(l===2)for(let t=1;t<34;t++){
   const z=front+t*span/34
   f.b.quad(f.p(a+.025,y+.004,z+.013),f.p(b-.025,Y+.004,z+.013),
    f.p(b-.025,Y+.004,z-.013),f.p(a+.025,y+.004,z-.013),aluminum,M.METAL)
   f.b.quad(f.p(a+.024,y-.073,z-.015),f.p(b-.024,Y-.073,z-.015),
    f.p(b-.024,Y-.073,z+.015),f.p(a+.024,y-.073,z+.015),0x757970,M.METAL)
  }
 }
 for(let z of [front+.182,front+8.48,join+.119,back-8.537,back-.221]){
  const a=p.a-.132,b=p.b+.15
  const y=height(p,a)-.418,Y=height(p,b)-.418
  f.beam([a,y,z],[b,Y,z],.323,.112,steel,M.METAL)
  if(l)for(let h of [-.172,.172])f.beam([a-.017,y+h,z],[b+.018,Y+h,z],.035,.213,aluminum,M.METAL)
 }
}
/** @param {Frame} f @param {Detail} l */
export function rooftop(f,l){
 for(let p of arrays){
  panels(f,p,l)
  for(let i of p.posts){
   const x=piers[i],y=height(p,x)-.606
   for(let z of [front+.227,join,back-.276]){
    const a=road(1,x,z),b=(a+y)*.5
    f.box(x,b,z,.107,y-a,.228,sill,M.METAL,15)
    if(!l)continue
    f.box(x,a+.156,z,.382,.319,.359,0x989287,M.PEBBLE,31)
    for(let s of [-1,1])f.box(x,b,z+s*.126,.228,y-a+.014,.032,aluminum,M.METAL,15)
    f.box(x,y-.027,z,.261,.058,.33,steel,M.METAL)
   }
   for(let z of [(front+join)/2,(back+join)/2]){
    f.box(x,y+.136,z,.053,.256,span*.465,sill,M.METAL)
    if(l)f.box(x,y+.015,z,.141,.027,span*.466,steel,M.METAL)
   }
  }
 }
}
/** @param {Placement} f @param {Obstacles} g */
export function postWalls(f,g){
 for(let p of arrays)for(let i of p.posts){
  for(let z of [front+.227,join,back-.276])g.rect(f,piers[i],z,.341,.363,.046)
 }
}
