// Sheridan Apartments. Five dark, inset stacks of balconies face Grant.
// The sloping roof in the middle of the west courtyard covers a low hall.
import {M,pi,rng,tint} from './palette.js'
import {cal} from './calBirchPlan.js'
import {perimeter,ring,facet,skirt} from './willowApproachCraft.js'
import {site,panel,ventilator} from './calBirchJoinery.js'
import {sheridan as plan} from './calGrantSouthSheridanPlan.js'
import {sheridanYard} from './calGrantSouthPaths.js'

const grey=0x484747,iron=0x393533,plaster=0xdac6b0,shade=0xb4a38d
const roof=8.356,rise=2.636
const units=new Set([4,13,17,21,25,29,38,42,46,50,54,62,74,78,82,92,96,100])
function lite(q,l,x,y,w,h,n,door,seed){
 q.box(x,y,.047,w+.097,h+.143,.097,shade,M.METAL,61)
 q.front(x,y,.101,w,h,0xb6b2a1,M.METAL)
 const r=rng(seed)
 for(let k=0;k<n;k++){
  const u=x+w*((k+.5)/n-.5),a=w/n-.055
  q.front(u,y,.109,a,h-.078,r.pick([0x4d5858,0x545450,0x53504c]),M.WINDOW)
  const rH=r.pick([.073,.149,.301,.817,.965,.612])*(h-.089)
  if(l)q.front(u,y+(h-.089-rH)/2,.117,a-.026,rH,r.pick([0xbeb39b,0x9a907e,0x917f70]),M.BLINDS)
 }
 if(!door)return
 q.front(x,y-h/2+.079,.122,w,.091,0x999381,M.METAL)
 if(l)q.box(x-.053,y-.064,.157,.028,.248,.047,iron,M.METAL)
}
function stack(q,l,i){
 const w=q.len,a=.174-w/2,b=w/2-.174,d=1.352
 const p=q.sub(0,-d)
 const light=tint(plaster,.84)
 for(let s of [-1,1])q.box((w/2-.104)*s,4.239,-d*.49,.179,8.287,d*1.061,grey,M.STUCCO,31)
 panel(p,a,b,.087,8.337,0,light)
 for(let k=0;k<3;k++){
  const y=.201+rise*k
  const u=(i%3===2?1:-1)*(i===54?.907:.774),z=i===54?1.878:1.663
  q.box(0,y-.081,-d*.483,w-.374,.181,d+.123,k?grey:shade,M.STUCCO,49)
  lite(p,l,u,y+1.157,z,2.19,2,true,i*54+k)
  lite(p,l,-u*1.368,y+1.514,1.172,1.48,2,false,i*226+k)
  {
   q.box(0,y+.969,-.068,w-.319,.067,.086,iron,M.METAL,49)
   q.box(0,y+.086,-.068,w-.319,.063,.074,iron,M.METAL,49)
   if(l===0&&k)q.front(0,y+.54,-.071,w-.379,.791,0x554a43,M.BOARD_SCREEN)
   else if(l){
    const count=l===2?29:16
    for(let h=1;h<count;h++)q.box(a+(b-a)*h/count,y+.521,-.077,.026,.869,.03,iron,M.METAL,13)
   }
   if(k===0)q.front(0,y+.536,-.123,w-.401,.957,0x4e4741,M.VERTICAL_SIDING)
  }
  if(l===2&&(i+k)%4<2){
   q.pole(u,-.554,y,.458,.175,0x976244,M.STONE,.231,9)
   q.ball(u,y+.482,-.554,.296,0x4d6239,M.SHRUB,.277,.277,7)
  }
 }
 if(i===38){
  // Small fabric sun shade tucked under the first eastern canopy.
  const drop=(t,v)=>q.p(-1.937+2.331*t,7.653-.134*Math.sin(pi*t)-.624*v+.049*Math.sin(t*9)*v,-.34+.051*Math.sin(pi*t))
  for(let j=0;j<8;j++){
   const t=j/8,T=(j+1)/8
   q.b.quad(drop(t,1),drop(T,1),drop(T,0),drop(t,0),0xc7b192,M.FABRIC)
  }
  for(let x of [-1.932,.391])q.pipe([x,7.54,-.338],[x,7.961,-.338],.014,iron,M.METAL,.015,5)
 }
 q.box(0,8.145,-d*.476,w+.035,.512,d+.171,grey,M.STUCCO,63)
 if(l){
  q.front(0,8.393,.142,w-.032,.061,tint(grey,1.221),M.METAL)
  q.box(0,7.882,-.637,.48,.051,.214,0xbba88a,M.METAL,47)
 }
}
const upper=[...plan.slice(0,142),62.036,233.128,61.947,253.476,...plan.slice(148)]
const hall=[51.389,233.077,54.015,233.11,62.036,233.128,61.947,253.476,
 57.829,253.495,57.88,249.204,51.192,249.12]
function shed(f,l){
 const z=233.128,Z=249.117,x=54.021,X=62.038
 const left=[51.389,233.077,x,z,x,Z,51.192,249.12]
 const h=u=>2.984+.293*(u-x)
 const slope=[x,z,X,z,X,Z,x,Z]
 facet(f,slope,h,0x78614c,M.ROOF)
 skirt(f,slope,h,.177,0xc3b6a1,M.METAL)
 for(let v of [z,Z]){
  const p=[f.p(x,h(x),v+.013),f.p(X,2.985,v+.013),f.p(X,h(X),v+.013)]
  f.b.tri(...(v<240?p.reverse():p),plaster,M.STUCCO)
 }
 f.b.poly([ring(f,left)],2.984,0xaca090,M.ROOF)
 f.b.poly([ring(f,[57.88,249.204,X,Z,61.947,253.476,57.829,253.495])],2.951,0xb3a18c,M.ROOF)
 if(l)for(let k=1;k<11;k++)f.beam([x,h(x)+.007,z+k*1.431],[X,h(X)+.007,z+k*1.431],.024,.036,0x635044,M.METAL)
 perimeter(f,hall,(p,i)=>{
  if([1,2,3].includes(i))return
  const q=p.sub(0,0,pi)
  panel(q,-p.len/2,p.len/2,.081,2.989,0,shade)
  if(i===6)for(let j=0;j<5;j++)lite(q,l,(j-2)*2.921,1.556,2.123,1.871,2,false,76+j)
 })
}
function draw(b,r,l){
 const f=cal(b)
 f.b.poly([ring(f,upper)],roof,0xc2b9a5,M.ROOF)
 perimeter(f,upper,(q,k)=>{
  const i=k>72?k+1:k
  if(units.has(i))return stack(q,l,i)
  q.front(0,4.208,0,q.len,8.304,plaster,M.STUCCO)
  q.front(0,8.344,.009,q.len,.113,0x9f927f,M.METAL)
  if(q.len<3.841||[68,69,70,71,72].includes(k))return
  const n=Math.round(q.len/3.911)||1
  for(let j=0;j<n;j++)for(let h=0;h<3;h++)lite(q,l,q.len*((j+.5)/n-.5),1.647+rise*h,1.562,1.327,2,false,h*i+j)
 })
 shed(f,l)
 for(let [x,z,w,d,h]of [[51.36,225.17,2.053,1.436,.779],[67.632,235.581,1.632,2.715,.875],[50.27,265.49,1.825,1.683,.674]])ventilator(f,l,x,roof,z,w,d,h)
 sheridanYard.draw(f,l)
}
function block(g,f){
 g.poly(ring(f,plan))
 sheridanYard.block(g,f)
}
export const sheridan=site(43231,draw,block,sheridanYard.grade,sheridanYard.extent)
