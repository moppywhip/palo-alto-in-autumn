// The same measured crowns, ramp fans and detectable warning pads drive
// rendering, navigation and foot placement at all four edges of the mall.
import {sin,cos,atan2,hypot,min,max,ceil,clamp,M} from '../palette.js'
import {inside} from '../mesh.js'
import {northTrail} from '../caminoGreenway.js'
import {parkPaving,parkGate,parkApron} from '../macArthurParkTrail.js'
import {inset,rev} from '../macArthurPaving.js'
import {site,pos,angle,along,point,toWorld,local} from '../stanfordMall/axis.js'
import {slat} from '../stanfordMall/walk.js'
import {crossing} from '../stanfordMall/parking.js'
import {ramps,walk,grass,island,lip,curb,lines,cross} from './paving.js'

const lime=0xd1c5b5,edge=0xb1a797,clay=0x856752
function ramp(b,{sample,p,pads,x,z,u,v},l){
 const a=atan2(v,u)
 function pour(q,dy,c,m){
  const k=b.vi
  b.poly([q],.15,c,m)
  for(let j=k;j<b.vi;j++){
   const i=j*5
   b.v[i+1]=sample(b.v[i],b.v[i+2])+dy
  }
 }
 pour(p,0,0xcabfac,M.CONCRETE)
 for(const pad of pads){
  pour(pad,.004,0xe5aa38,M.PLA)
  if(l!==2)continue
  const f=site(b).sub(x,z,a)
  for(let j=-16;j<=16;j++)for(let k=0;k<10;k++){
   const w=j*.06,d=k*.06+.293
   const [X,Z]=point(f,d,w)
   if(!inside(X,Z,pad))continue
   f.pole(d,w,sample(X,Z)+.003,.009,.015,0xf6c755,M.PLA,.011,5)
  }
 }
}
function curbRamp(plan,[shape,x,z,u,v,pads]){
 const [px,pz]=pos(x,z),a=atan2(v,u)+angle
 const U=cos(a),V=sin(a)
 const sample=(X,Z)=>.009+.138*clamp(((X-px)*U+(Z-pz)*V)*.408)
 const rec=plan.surface(shape,.147,M.CONCRETE,lime,2)
 rec.sample=sample
 const draw=plan.blocks.at(-1)
 draw[2]=ramp
 draw[3]={sample,p:rec.p,pads:pads.map(toWorld),x,z,u,v}
}
function lineDrawing(b,[x,z,a,d,w,c,y]){
 site(b).sub(x,z,a).flat(0,y,0,d,w,c,M.WHITELINE)
}
function stripe(plan,p,w,dash,gap,color){
 const c=color===1?0xe2b64f:0xe8e3d7,y=color===2?.017:color===1?.009:.0068
 let along=0
 for(let i=1;i<p.length;i++){
  const [x,z]=p[i-1],dx=p[i][0]-x,dz=p[i][1]-z,len=hypot(dx,dz)
  if(len<.008)continue
  function span(a,b){
   const d=b-a
   if(d<.038)return
   const n=ceil(d/44)
   for(let j=0;j<n;j++){
    const t=(a+d*(j+.5)/n)/len,X=x+t*dx,Z=z+t*dz
    plan.add(X,Z,d*.5/n+.011,lineDrawing,[X,Z,atan2(dz,dx),d/n,w,c,y])
   }
  }
  if(!dash)span(0,len)
  else for(let u=-(along%gap);u<len;u+=gap)span(max(0,u),min(len,u+dash))
  along+=len
 }
}
export function publicGround(plan){
 // The El Camino Park trail repeatedly enters and leaves the survey
 // boundary. Lay it once, after trimming the former road reserve.
 for(let p of grass)plan.surface(p,.119,M.GRASS,0x838849,0)
 for(let p of island)plan.surface(p,.127,M.SOIL,clay,0)
 for(let p of walk)plan.surface(p,.147,M.CONCRETE,lime,2,6.048)
 for(let p of ramps)curbRamp(plan,p)
 const apron=parkApron.map(p=>local(...p)),mouth=along(site(null),apron[3],apron[0])
 plan.surface(apron,.121,M.ROAD,0x6a6a69,6)
 plan.incline(mouth.sub(0,-1.284),mouth.len,2.568,.001,.121,0x6a6a69,M.ROAD,6)
 plan.surface(parkPaving.map(p=>local(...p)),.127,M.ROAD,0x85817c,5).weight=10
 const footway=parkGate.concat([[-234.819,-414.932]])
 const gate=[...inset(footway,-.712),...rev(inset(footway,.712))]
 plan.surface(gate.map(p=>local(...p)),.139,M.CONCRETE,0xc9c2b4,2)
 northTrail(plan)
 for(let [paths,top,w]of [[curb,.151,.176],[lip,.166,.224]]){
  for(let p of paths){
   plan.rim(p,top,0,edge,M.CONCRETE,false)
   for(let i=1;i<p.length;i++){
    const u=p[i],v=p[i-1]
    if(hypot(u[0]-v[0],u[1]-v[1])>.014)slat(plan,u,v,w,top,0xbeb4a7,M.CONCRETE)
   }
  }
 }
 for(let p of lines)stripe(plan,...p)
 plan.crossings=[]
 for(let [x,z,X,Z,w,n]of cross){
  crossing(plan,x,z,X,Z,w,n,n?'white':'lines')
  let q=along(site(null),[x,z],[X,Z])
  const u=q.len*.5+2.255,v=w*.463
  plan.crossings.push([[-u,v],[u,v],[u,-v],[-u,-v]].flatMap(p=>point(q,...p)))
 }
}
