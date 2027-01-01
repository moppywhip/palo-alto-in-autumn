// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {PlanPoint,Point,Material,Outline,Detail} from '../types/geometry.js' */
/** @typedef {(x:number,z:number)=>number} Plane */
/** @typedef {{plane:Plane,ps:PlanPoint[]}} Panel */
/** @typedef {[Plane, PlanPoint, PlanPoint]} Edge */
/** @typedef {(q:Frame,l:Detail)=>void} Draw */
// Low front hips rise to a longitudinal ridge which runs into a taller
// transverse hip. Ridge and valley endpoints are common to adjacent facets.
// Plan axes are those of the county height field, 8 in 12 on the tiled faces.
import {M} from './palette.js'
import {facet} from './willowApproachCraft.js'

const tile=0x554f4e,hip=0x6b6661,rim=0x393131,soffit=0xae997f
const slope=2/3
// x and z are horizontal here. Each function returns the elevation in m.
/** @param {number} base @returns {Plane} */
const pitchX=(base,rise=slope)=>x=>base+rise*x
/** @param {number} base @returns {Plane} */
const pitchZ=(base,at=0,rise=slope)=>(_,z)=>base+rise*(z-at)
/** @param {number} x @param {number} z @returns {PlanPoint} */
const v=(x,z)=>[x,z]
const west=pitchX(5.092),east=pitchX(10.484,-slope),crossEast=pitchX(12.201,-slope)
const crossFront=pitchZ(8.565,16.91),crossBack=pitchZ(8.565,16.91,-slope)
const mainFront=pitchZ(2.064)

// Valley ends, transverse hip and the two projecting rear returns.
const spine=v(4.044,8.586),trough=v(4.044,15.745),
 highW=v(5.21,16.91),highE=v(5.454,16.91),
 bend=v(6.949,12.839),cap=v(9.525,12.839),
 eastGable=v(9.525,20.873),westCap=v(.312,4.854),westRear=v(.312,20.873),
 returnW=v(3.738,18.381),returnE=v(6.975,18.431),valley=v(5.381,20.025),
 tail=v(3.738,19.55),peak=v(6.975,20.873),inside=v(5.381,20.873),
 gutterW=v(1.139,22.149),gutterE=v(6.337,22.149),corner=v(1.139,20.873),
 valleyEnd=v(5.381,21.193)
const frontRidge=v(5.652,4.766),frontHollow=v(5.652,6.978),
 frontCap=v(8.541,1.877),cut=v(8.541,8.222),turn=v(6.949,8.222)
// Record each plane once, in draw order. The walls are clipped against
// the same data, with a separate list below the upper storey.
/** @type {Panel[]} */
const field=[]
/** @type {Panel[]} */
const leanTo=[]
/** @type {Draw[]} */
const details=[]
/** @param {PlanPoint} p @param {Plane} plane @returns {Point} */
const top=(p,plane,y=0)=>[p[0],plane(...p)+y,p[1]]
// Clip a row of dark tile noses to the facets at the hip, including
// disjoint intervals where the porch and chimney interrupt the pitch.
/** @param {Panel[]} panels @param {Plane} plane @param {...PlanPoint} ps */
function sheet(panels,plane,...ps){
 panels.push({plane,ps})
 details.push((q,l)=>surface(q,l,plane,ps))
}
/** @param {Frame} q @param {Detail} l @param {Plane} plane @param {PlanPoint[]} ps */
function surface(q,l,plane,ps){
 facet(q,ps.flat(),plane,tile,M.SHAKE,.117,soffit)
 if(l!==2)return
 const h=ps.map(p=>plane(...p)),end=Math.max(...h)
 const ax=plane(1,0)-plane(0,0),az=plane(0,1)-plane(0,0)
 for(let y=Math.ceil((Math.min(...h)+.017)/.174)*.174;y<end-.014;y+=.174){
  const row=[]
  for(let i=0,j=ps.length-1;i<ps.length;j=i++){
   if((h[i]>y)===(h[j]>y))continue
   const t=(y-h[i])/(h[j]-h[i])
   const x=ps[i][0]*(1-t)+ps[j][0]*t,z=ps[i][1]*(1-t)+ps[j][1]*t
   row.push({x,z,a:x*az-z*ax})
  }
  row.sort((a,b)=>a.a-b.a)
  for(let i=1;i<row.length;i+=2){
   const a=row[i-1],b=row[i]
   if(b.a-a.a<.041)continue
   /** @param {{x:number,z:number}} p @param {number} k */
   const point=(p,k)=>q.p(p.x-ax*k,y+k*.403,p.z-az*k)
   q.b.quad(point(b,0),point(a,0),point(a,.027),point(b,.027),rim,M.MATTE)
   q.b.quad(point(b,.027),point(a,.027),q.p(a.x,y+.031,a.z),q.p(b.x,y+.031,b.z),hip,M.MATTE)
  }
 }
}
/** @param {Plane} plane @param {PlanPoint} a @param {PlanPoint} b */
function ridge(plane,a,b){
 const A=top(a,plane,.019),B=top(b,plane,.019)
 details.push(q=>q.pipe(A,B,.068,hip,M.TILE,.068,8))
}
/** @param {Plane} plane @param {PlanPoint} a @param {PlanPoint} b */
function eave(plane,a,b){
 details.push((q,l)=>fascia(q,l,plane,a,b))
}
/** @param {Frame} q @param {Detail} l @param {Plane} plane @param {PlanPoint} a @param {PlanPoint} b */
function fascia(q,l,plane,a,b){
 // Continue each fascia into its return without drawing end caps
 // inside the joint. The crosswise trim sits below the long courses.
 const dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz)
 /** @param {number} c @param {Material} m @param {number} w @param {number} lo @param {number} hi */
 const edge=(c,m,w,lo,hi)=>{
  /** @param {PlanPoint} p @param {number} t @param {number} h */
  const end=(p,t,h)=>q.p(p[0]-dz*t/d,plane(...p)+h-(dz?.004:0),p[1]+dx*t/d)
  const A=end(a,w,lo),B=end(b,w,lo),C=end(b,w,hi),D=end(a,w,hi)
  const E=end(a,-w,lo),F=end(b,-w,lo),G=end(b,-w,hi),H=end(a,-w,hi)
  q.b.quad(A,B,C,D,c,m)
  q.b.quad(F,E,H,G,c,m)
  q.b.quad(A,E,F,B,c,m)
  q.b.quad(D,C,G,H,c,m)
 }
 edge(rim,M.PLANK,.0445,-.165,-.024)
 if(l)edge(hip,M.METAL,.0625,-.051,.014)
}
// The two rear caps turn in towards a short valley over the rear window.
const capWest=pitchX(10.076,-slope),capEast=pitchX(2.901)
const rearFace=pitchZ(7.584,19.55,-slope)
function highRoof(){
 sheet(field,west,westCap,spine,trough,highW,returnW,tail,gutterW,corner,westRear)
 sheet(field,east,frontRidge,frontCap,cut,turn,bend,trough,spine,frontHollow)
 sheet(field,crossFront,trough,bend,cap,highE,highW)
 sheet(field,crossEast,highE,cap,eastGable,peak,returnE)
 sheet(field,crossBack,highW,highE,returnE,valley,returnW)
 sheet(field,capEast,returnE,peak,inside,valley)
 sheet(field,capWest,returnW,valley,inside,valleyEnd,tail)
 sheet(field,rearFace,tail,gutterW,gutterE)
 /** @type {Edge[]} */
 const ridges=[
  [west,spine,trough],[west,trough,highW],[crossBack,highW,highE],
  [crossBack,highE,returnE],[crossBack,highW,returnW],[crossFront,highE,cap],
  [west,returnW,tail],[rearFace,tail,gutterW],[rearFace,tail,gutterE],
  [capEast,returnE,peak],[east,spine,frontHollow],[east,frontRidge,frontCap],
  [east,frontHollow,frontRidge]
 ]
 for(const edge of ridges)ridge(...edge)
 /** @type {Edge[]} */
 const eaves=[
  [west,westCap,westRear],[west,westRear,corner],[west,gutterW,corner],
  [east,frontCap,cut],[east,cut,turn],[east,turn,bend],
  [crossFront,bend,cap],[crossEast,cap,eastGable],[crossEast,eastGable,peak],
  [capEast,peak,inside],[capWest,inside,valleyEnd],[rearFace,valleyEnd,gutterE],[rearFace,gutterW,gutterE]
 ]
 for(const edge of eaves)eave(...edge)
}

// Front hipped portico. Both side planes terminate against the roof
// of the ground floor. The right window has a deep return to the post.
const westFront=pitchX(2.948),window=pitchZ(3.539)
const sill=3.416,lip=-.893,porticoX=5.655,half=2.217
const brow=pitchZ(sill,lip),tall=sill+slope*half
const hood=v(porticoX,lip+half),join=v(porticoX,(tall-window(0,0))/slope)
const far=v(.312,2.574),valleyFoot=v(1.248,2.574),bottom=v(.312,.017),ankle=v(.904,.017)
function porch(){
 const edge=window(0,.017)-sill
 const start=v(porticoX-half+edge/slope,.017)
 const end=v(porticoX+half-edge/slope,.017)
 const stub=v(end[0],frontCap[1])
 sheet(field,mainFront,westCap,far,valleyFoot,frontHollow,spine)
 sheet(field,westFront,far,bottom,ankle,frontRidge,frontHollow,valleyFoot)
 sheet(field,window,ankle,frontRidge,frontCap,stub,end,join,start)
 for(let sign of [-1,1]){
  const x=porticoX+sign*half,inner=sign<0?start:end
  /** @type {Plane} */
  const plane=u=>tall-slope*sign*(u-porticoX)
  const tip=v(x,lip),back=v(x,.017)
  sheet(field,plane,tip,hood,join,inner,back)
  ridge(plane,tip,hood)
  eave(plane,tip,back)
  if(sign>0)eave(plane,back,inner)
 }
 const a=v(porticoX-half,lip),b=v(porticoX+half,lip)
 sheet(field,brow,a,b,hood)
 ridge(()=>tall,hood,join)
 eave(brow,a,b)
 ridge(window,ankle,frontRidge)
 ridge(mainFront,westCap,spine)
 eave(window,ankle,start)
 eave(window,end,stub)
 eave(window,stub,frontCap)
 eave(westFront,bottom,ankle)
 eave(westFront,bottom,far)
 // Small triangular cheek between the low window return and the
 // higher roof behind it. Its rear edge tucks under the raised eave.
 details.push(q=>{
  /** @param {PlanPoint} p @param {Plane} h */
  const cheek=(p,h)=>q.p(p[0],h(...p)-.048,p[1]+.017)
  q.b.tri(cheek(far,mainFront),cheek(valleyFoot,mainFront),
   cheek(far,westFront),soffit,M.PLANK)
 })
 eave(mainFront,far,valleyFoot)
 eave(mainFront,far,westCap)
}

function garage(){
 const outer=pitchX(11.378,-slope),n=pitchZ(3.039,12.691),s=pitchZ(3.039,19.023,-slope)
 const left=v(7.294,12.691),right=v(7.293,19.023)
 const a=v(12.508,12.691),b=v(12.508,19.023)
 const tip=v(9.342,15.857),inside=v(7.293,15.857)
 sheet(leanTo,n,left,a,tip,inside)
 sheet(leanTo,s,b,right,inside,tip)
 sheet(leanTo,outer,a,b,tip)
 ridge(n,a,tip)
 ridge(s,b,tip)
 ridge(n,tip,inside)
 eave(n,left,a)
 eave(outer,a,b)
 eave(s,b,right)
}
// Clip the top edge of each wall to exactly the same hipped surfaces
// used above. The two envelopes overlap where the upper floor spans
// the garage, so treat those separately. This runs once on import.
highRoof()
porch()
garage()
/** @param {Outline} loop @returns {[Point,Point][]} */
export function sections(loop,low=false){
 /** @type {[Point,Point][]} */
 const runs=[]
 for(let i=0,j=loop.length-2;i<loop.length;j=i,i+=2){
  const x=loop[j],z=loop[j+1],dx=loop[i]-x,dz=loop[i+1]-z
  for(let {plane,ps} of low?leanTo:field){
   const hits=[]
   for(let k=0,h=ps.length-1;k<ps.length;h=k++){
    const [u,v]=ps[h],[a,b]=ps[k]
    const A=dx*(v-z)-dz*(u-x),B=dx*(b-z)-dz*(a-x)
    if((A>0)===(B>0))continue
    const t=A/(A-B)
    hits.push(dx?(u+t*(a-u)-x)/dx:(v+t*(b-v)-z)/dz)
   }
   hits.sort((a,b)=>a-b)
   /** @param {number} t @returns {Point} */
   const pt=t=>{
    const X=x+dx*t,Z=z+dz*t
    return [X,plane(X,Z)-.091,Z]
   }
   for(let k=1;k<hits.length;k+=2){
    const a=Math.max(0,hits[k-1]),b=Math.min(1,hits[k])
    if(b-a>.0001)runs.push([pt(a),pt(b)])
   }
  }
 }
 return runs
}

/** @param {Frame} q @param {Detail} l */
export function roof(q,l){
 for(const draw of details)draw(q,l)
}
