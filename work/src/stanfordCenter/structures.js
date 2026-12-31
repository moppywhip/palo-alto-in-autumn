import {M,rng,pi,hypot,ceil,min,max} from '../palette.js'
import {site,local,point,toWorld,angle,range} from '../stanfordMall/axis.js'
import {specs,paint} from '../motors.js'
import {bounds} from '../mesh.js'

export const precast=0xb7ad9b, deck=0xc1b8ac,shadow=0x847e77,iron=0x39413c,eggshell=0xefe4cf
export function install(plan,q,fn,p,r){
 plan.add(...local(q.x,q.z),r,(b,k,l)=>fn(site(b,q.y).sub(k[0],k[1],k[2]),k[3],l),[...local(q.x,q.z),q.a-angle,p])
}
export function block(plan,q,w,d,r=.01){
 plan.nav.push(g=>g.rect(q,0,0,w,d,r))
}
export function pavement(plan,p,c=0xd2c7b7,y=.146,m=M.CONCRETE,skin=2){
 plan.surface(p,y,m,c,skin,6.352)
 plan.rim(p,y,.001,0xb4a794)
}
export function plinth(plan,x,z,X,Z,y=.146,c=0xd2c7b7,m=M.CONCRETE,skin=2){
 pavement(plan,range(x,z,X,Z),c,y,m,skin)
}
// Span both curb faces with a raised pedestrian table. The wheel ramps
// slope toward the road without projecting a stripe onto either sidewalk.
export function table(plan,x,z,X,Z,w,n=10){
 const q=site(null).sub((X+x)/2,(Z+z)/2,Math.atan2(Z-z,X-x))
 const l=hypot(X-x,Z-z),y=.146
 const p=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([u,v])=>local(...point(q,u*l*.5,v*w*.5)))
 plan.surface(p,y,M.AGGREGATE,0xb79c84,2)
 for(const s of [-1,1])plan.incline(q.sub(0,s*(w*.5+.638),s<0?pi:0),l,1.276,y,.0008)
 install(plan,q,(f,_,level)=>{
  for(let side of [-1,1]){
   f.flat(0,y+.008,side*(w*.5-.188),l-.044,.113,0xf4eede,M.WHITELINE)
   f.flat(side*(l*.5-.193),y+.006,0,.386,w-.5,0xd2bd89,M.AGGREGATE)
  }
  for(let i=0;i<n;i++){
   const u=(i+.5)*l/n-l*.5
   f.flat(u,y+.009,0,l*.397/n,w-.798,0xf4edde,M.WHITELINE)
  }
  if(level===2)for(let side of [-1,1])for(let i=1;i<Math.floor(w*5)-2;i++)
   f.pole(side*(l*.5-.19),i*.2-w*.5+.236,y+.006,.007,.023,0xb8a673,M.AGGREGATE,.016,6)
 },null,hypot(l,w)*.51)
 return {start:[p[0],p[3]],end:[p[1],p[2]]}
}
function clip(p,k,limit,sign){
 const r=[]
 let a=p.at(-1)
 for(let b of p){
  const low=sign*(a[k]-limit)>=0,high=sign*(b[k]-limit)>=0
  if(low!==high){
   const t=(limit-a[k])/(b[k]-a[k])
   r.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])
  }
  if(high)r.push(b)
  a=b
 }
 return r
}
function plate(b,[p,y,t,c]){
 b.poly([p],y,c,M.CONCRETE,1,5.573)
 const base=b.ii,k=b.vi
 b.poly([p],y-t,0x9f978d,M.CONCRETE,1,5.573)
 for(let i=k;i<b.vi;i++)b.n[i*4+1]=-126
 for(let i=base;i<b.ii;i+=3){
  const j=b.i[i+1];b.i[i+1]=b.i[i+2];b.i[i+2]=j
 }
}
// Split the upper and lower faces at streaming cells. The edge beam
// follows the true perimeter and the void is left open at the lightwell.
export function slab(plan,p,y,t=.212,c=deck){
 const [x,z,X,Z]=bounds(p.flat())
 plan.floors.push([toWorld(p),y])
 for(let i=x;i<X;i+=33){
  let a=clip(clip(p,0,i,1),0,i+33,-1)
  for(let j=z;j<Z;j+=33){
   let d=clip(clip(a,1,j,1),1,j+33,-1)
   if(d.length<3)continue
   plan.add(i+16.5,j+16.5,23.41,plate,[toWorld(d),y,t,c])
  }
 }
}
function garageLight(f,[height,both],level){
 for(const h of both?[height,height*2]:[height]){
  f.box(0,h-.388,0,1.614,.084,.192,shadow,M.METAL)
  f.box(0,h-.445,0,1.572,.05,.163,0xfff6d7,M.GLOW)
  if(level)for(const x of [-.646,.646])f.pole(x,0,h-.392,.224,.022,iron,M.METAL,.022,6)
 }
}
export function workLight(plan,x,z,height,both=false,a=0){
 install(plan,site(null).sub(x,z,a),garageLight,[height,both],1)
 plan.light(x,z,3.893,.53)
}
const carPaint=[...paint,0xf2f1ef,0xf0eded,0xfdfcfa,0x2d3136,0x868a8e,0x989a9f,0x171922,0x38516c]
const fleet=[0,0,0,1,1,2,3,5,6,6,7,8,10,11]
function stall(b,[x,z,a,s]){
 const [n,w,d,y]=s
 let f=site(b,y).sub(x,z,a)
 for(let j=0;j<=n;j++)f.flat(j*w,.009,0,.083,d,0xe6e2da,M.WHITELINE)
}
// Roof parking is above the ground collision layer. The renderer still
// receives the height of each vehicle, including its reflection and shadow.
export function roofRow(plan,x,z,a,n,w,d,y,fill,reverse=false){
 const f=site(null).sub(x,z,a),r=rng(z*195.603+x*10.831+y)
 for(let j=0;j<n;j++){
  if(r()>fill)continue
  let type=r.pick(fleet)
  if(specs[type][0]>d-.14)type=1
  const q=f.sub((j+.5)*w+r.b(-.09,.09),r.b(-.093,.074),pi*((reverse?1.5:.5)+(r()>.78?1:0))+r.b(-.021,.021))
  plan.deckCars.push([q.x,q.z,q.a,type,r.pick(carPaint),y+.005])
 }
 for(let i=0;i<n;i+=12){
  const t=min(12,n-i),q=f.sub((i+t*.5)*w,0)
  plan.add(...local(q.x,q.z),hypot(t*w,d)*.51,stall,[...local(...point(f,i*w,0)),a,[t,w,d,y]])
 }
}
export function guard(f,w,c,l,top=1.067,base=0,pitch=.126){
 f.box(0,base+top-.032,0,w,.064,.072,c,M.METAL)
 f.box(0,base+.103,0,w,.056,.049,c,M.METAL)
 const n=ceil(w/2.87)
 for(let i=0;i<=n;i++)f.box(w*(i/n-.5),base+top*.5,0,.056,top,.058,c,M.METAL)
 if(l){
  const count=ceil(w/(l===2?pitch:pitch*1.68))
  for(let i=0;i<count;i++)f.box(w*((i+.5)/count-.5),base+top*.5,0,.018,top-.107,.019,c,M.METAL)
 }
}
function flight(f,[rise,run,width,c,stone],l){
 const steps=Math.round(rise/.169),h=rise/steps,g=run/steps
 const edge=width*.5-.071
 for(let k=0;k<steps;k++){
  const t=(k+.5)*g-run*.5,y=(k+1)*h
  f.box(t,y-h*.5,0,g+.008,h,width,stone,M.CONCRETE,55)
  if(l)f.flat(t-g*.5+.036,y+.003,0,.052,width-.053,0xe1c976,M.WHITELINE)
 }
 for(let s of [-1,1]){
  const z=s*edge
  f.beam([-run*.5,-.114,z],[run*.5,rise-.114,z],.32,.105,c,M.METAL)
  for(let y of [.22,.946,1.044])f.pipe([-run*.5,h+y,z],[run*.5,rise+y,z],.029,c,M.METAL,.029,l===2?9:5)
  const n=l?steps*2:3
  for(let k=0;k<=n;k++)f.pole(run*(k/n-.5),z,k*rise/n,.995,k===0||k===n?.034:.011,c,M.METAL,.015,5)
 }
}
export function stairPair(plan,f,height,w,run,c=iron,stone=precast){
 const landing=1.663,band=(w-.14)*.5
 for(let side of [-1,1]){
  const p=f.sub(0,side*(band*.5+.037),side===1?pi:0,side===1?height*.5:0)
  install(plan,p,flight,[height*.5,run,band,c,stone],run*.57+w*.51)
 }
 install(plan,f.sub((run+landing)*.5,0,0,height*.5),(q,_,l)=>{
  q.box(0,-.089,0,landing+.021,.178,w,stone,M.CONCRETE)
  guard(q.sub(landing*.5,0,-pi/2),w,c,l)
  for(let s of [-1,1])guard(q.sub(0,s*(w*.5-.052)),landing,c,l)
  for(let s of [-1,1])q.pole(landing*.41,s*(w*.5-.131),-height*.5,height*.5,.083,c,M.METAL)
 },null,w)
 if(f.y<.4)block(plan,f.sub(landing*.5,0),run+landing,w-.078)
}
export function lampPair(plan,x,z,a,y,h,arm=1.19){
 install(plan,site(null,y).sub(x,z,a),(q,_,l)=>{
  q.pole(0,0,0,.416,.169,deck,M.CONCRETE)
  q.pole(0,0,.417,h-.427,.081,iron,M.METAL,.059,8)
  q.box(0,h-.054,0,arm*2,.069,.083,iron,M.METAL)
  for(let s of [-1,1]){
   q.box(s*arm,h-.049,0,.483,.101,.322,iron,M.METAL)
   if(l)q.box(s*arm,h-.107,0,.418,.037,.293,0xfff6d9,M.GLOW)
  }
 },null,arm+1)
 if(y<.41)plan.nav.push(g=>g.post(site(null),x,z,.175))
 plan.light(x,z,max(5,h*1.17),.794)
}
