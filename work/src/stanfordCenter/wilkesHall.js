// The pair of jewelry islands, tall clerestory and branch lighting
// run from the north entrance to the tailoring salon at the far end.
import {pi,TAU,sin,cos,M,rng,tint} from '../palette.js'
import {glass} from '../display.js'
import {necklace} from '../stanfordMall/merch.js'
import {lamp} from '../stanfordMall/retail.js'
import {jewelry} from './jewelry.js'
import {install} from './structures.js'
import {sides,furnishing} from './promenade.js'
import {L,R,center} from './wilkesFacade.js'
import {wilkes as u,high} from './wilkesPlan.js'
const pearl=0xeee6d8,oak=0xc59b6a,nut=0x946c4e,brass=0xbba383,coffee=0x594737
const milk=0xffedcd,ivory=0xede0c8
const P=pi/2
function column(p,l,w,d){
 p.box(0,high/2,0,w-.096,high,d-.098,nut,M.MAPLE)
 p.box(0,.055,0,w,.113,d,brass,M.METAL)
 for(let j=0;j<4;j++){
  let f=p.sub(0,0,j*P),X=j%2?d:w,Z=(j%2?w:d)*.5
  const n=Math.ceil(X/.088)
  for(let i=0;i<n;i++)f.box(((i+.5)/n-.5)*X,2.184,Z-.032,X/n-.014,high-.107,.068,i%3?oak:0xb89064,M.MAPLE)
  if(j%2===0){
   f.box(0,1.572,Z+.023,X-.181,2.906,.069,brass,M.METAL)
   f.front(0,1.571,Z+.059,X-.221,2.865,0xe3dece,M.MIRROR)
  }else if(l)f.box(0,2.745,Z+.003,X,.009,.007,nut,M.MAPLE)
 }
}
function tall(p,l,w,d){
 const z=d*.5
 p.box(0,.052,0,w,.103,d,brass,M.METAL)
 p.box(0,1.956,0,w,.105,d,brass,M.METAL)
 for(let j=0;j<4;j++){
  const f=p.sub(0,0,j*P)
  f.box(z-.018,1,z-.018,.036,1.849,.036,brass,M.METAL)
  glass(f,0,w-.048,.103,1.909,z-.016,.211)
  f.box(0,1.899,z-.055,w-.08,.031,.026,milk,M.GLOW)
 }
 for(let j=0;j<3;j++){
  const f=p.sub(0,0,0,.346+j*.519)
  f.box(0,0,0,w-.058,.027,d-.058,brass,M.METAL)
  f.box(0,.026,0,w-.079,.042,d-.089,pearl,M.LIMESTONE)
  for(let k=0;k<3;k++){
   const q=f.sub(0,0,k*TAU/3+j*P,.052).sub(0,.148)
   necklace(q,k%2?coffee:pearl,l,1.24-j*.067)
  }
 }
}
export function vitrine(q,l,w,d,k){
 jewelry(q,l,w,d,[ivory,brass,pearl,k,.694])
 for(let s of sides){
  let p=q.sub(0,0,s<0?pi:0)
  // Reeded luminous lower panels in the bronze frame. Use the
  // filtered profile, not hundreds of subpixel strips.
  p.box(0,.389,d*.5-.018,w-.037,.584,.04,brass,M.METAL)
  p.front(0,.388,d*.5+.006,w-.088,.532,0xe4ded0,M.FLUTED_METAL,[0,0,w*37,.532])
  p.box(0,.651,d*.5+.004,w-.099,.014,.016,milk,M.GLOW)
  p.box(0,.116,d*.5+.004,w-.099,.016,.016,pearl,M.GLAZE)
 }
}
// Suspended, sloping arcs with a gold armature and sprays of
// translucent leaves. Every section uses its own fixed random stream.
function branch(f,l,rx,rz,ry,span,seed){
 const point=t=>[rx*sin(t),ry*(cos(t)-.55)+.163*sin(2*t),rz*cos(t)]
 const n=l?29:15,R=rng(seed)
 for(const t of [-span*.756,span*.167,span*.734]){
  const a=point(t)
  f.pipe(a,[a[0],8.247-f.y+.162,a[2]],.006,brass,M.METAL,.006,4)
 }
 for(let j=0;j<n;j++){
  const a=span*(2*j/n-1),b=a+2*span/n,v=point(a),u=point(b)
  f.pipe(v,u,.025,brass,M.CHROME,.028,6,false)
  if(l<1)continue
  for(let k=0;k<3;k++){
   const g=f.sub(v[0],v[2],R()*TAU,v[1]),y=R.b(-.175,.174)
   const x=R.b(.081,.154)
   g.pipe([0,0,0],[x,y,0],.009,brass,M.CHROME,.005,4,false)
   if(l===2){
    const leaf=g.sub(x,0,R()*2,y)
    leaf.ball(0,0,0,.047,k?0xe0bb7b:milk,k?M.CHROME:M.GLOW,.023,.068,5)
    leaf.pipe([-.057,0,-.018],[.018,.068,.116],.026,tint(brass,1.036),M.CHROME,.003,4)
   }else if(k===1)g.ball(x,y,0,.061,milk,M.GLOW,.048,.049,4)
  }
 }
}
function crystals(f,t,l){
 for(const [x,z,a,y,rx,rz,ry,span,seed]of [
  [-1.751,-1.277,-.922,4.639,2.17,.663,-.873,1.741,141],
  [1.767,-.174,1.185,4.683,2.347,.532,1.155,1.336,271],
  [.894,1.297,.461,4.551,1.917,.711,-.761,1.737,35]
 ])branch(f.sub(x,z,a,y),l,rx,rz,ry,span,seed+t)
}
export function wilkesHall(plan){
 const fit=(...args)=>furnishing(plan,u,...args)
 for(const x of [L-.173,R+.173]){
  for(const z of [-26.342,-18.273,-13.417,-5.332])fit(x,z,0,1.091,.968,column)
 }
 for(const [z,t]of [[-22.231,11],[-9.241,7]]){
  const f=u.q.sub(center,z,t===11?0:pi)
  install(plan,f,(p,k,l)=>{
   p.flat(0,.006,0,7.947,9.722,0xe6dbcc,M.FABRIC)
   p.flat(0,.008,0,7.851,9.634,pearl,M.FABRIC)
   crystals(p,k,l)
  },t,5.776)
  for(const s of sides)lamp(plan,f,1.36*s,-.087,4.543,.92)
  for(const s of sides){
   // Side runs, a gap for staff, and clipped corners at each end.
   let x=center+s*2.704
   if(s===-1)fit(x,z,-s*P,4.158,.706,vitrine,1)
   else{
    fit(x,z+.961,-s*P,2.218,.706,vitrine,0)
    fit(x,z-1.724,-s*P,.731,.731,tall)
   }
   for(const k of sides){
    const a=s*k>0?-pi/4:pi/4
    fit(center+s*2.188,z+k*2.593,a,.918,.706,vitrine,k<0?1:0)
   }
  }
  for(let s of sides)fit(center,z+3.109*s,s<0?pi:0,3.316,.706,vitrine,s===1?0:1)
 }
}
