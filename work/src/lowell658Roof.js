// Low front hips rise to a longitudinal ridge which runs into a taller
// transverse hip. Ridge and valley endpoints are common to adjacent facets.
// Plan axes are those of the county height field, 8 in 12 on the tiled faces.
import {M} from './palette.js'
import {facet} from './willowApproachCraft.js'

const tile=0x554f4e,hip=0x6b6661,rim=0x393131,soffit=0xae997f
const slope=2/3
// x and z are horizontal here. Each function returns the elevation in m.
const west=x=>5.092+slope*x, east=x=>10.484-slope*x,
 crossEast=x=>12.201-slope*x,
 crossFront=(_,z)=>8.565+slope*(z-16.91),
 crossBack=(_,z)=>8.565-slope*(z-16.91),
 mainFront=(_,z)=>2.064+slope*z

// Valley ends, transverse hip and the two projecting rear returns.
const spine=[4.044,8.586],trough=[4.044,15.745],
 highW=[5.21,16.91],highE=[5.454,16.91],
 bend=[6.949,12.839],cap=[9.525,12.839],
 eastGable=[9.525,20.873],westCap=[.312,4.854],westRear=[.312,20.873],
 returnW=[3.738,18.381],returnE=[6.975,18.431],valley=[5.381,20.025],
 tail=[3.738,19.55],peak=[6.975,20.873],inside=[5.381,20.873],
 gutterW=[1.139,22.149],gutterE=[6.337,22.149],corner=[1.139,20.873],
 valleyEnd=[5.381,21.193]
const frontRidge=[5.652,4.766],frontHollow=[5.652,6.978],
 frontCap=[8.541,1.877],cut=[8.541,8.222],turn=[6.949,8.222]
const field=[],leanTo=[]
const top=(p,plane,y=0)=>[p[0],plane(...p)+y,p[1]]
// Clip a row of dark tile noses to the facets at the hip, including
// disjoint intervals where the porch and chimney interrupt the pitch.
function sheet(q,l,plane,...ps){
 if(!q){
  l.push({plane,ps})
  return
 }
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
   const point=(p,k)=>q.p(p.x-ax*k,y+k*.403,p.z-az*k)
   q.b.quad(point(b,0),point(a,0),point(a,.027),point(b,.027),rim,M.MATTE)
   q.b.quad(point(b,.027),point(a,.027),q.p(a.x,y+.031,a.z),q.p(b.x,y+.031,b.z),hip,M.MATTE)
  }
 }
}
function ridge(q,plane,a,b){
 if(!q)return
 q.pipe(top(a,plane,.019),top(b,plane,.019),.068,hip,M.TILE,.068,8)
}
function eave(q,l,plane,a,b){
 if(!q)return
 // Continue each fascia into its return without drawing end caps
 // inside the joint. The crosswise trim sits below the long courses.
 const dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz)
 const edge=(c,m,w,lo,hi)=>{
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
const capWest=x=>10.076-slope*x,capEast=x=>2.901+slope*x
const rearFace=(_,z)=>7.584-slope*(z-19.55)
function highRoof(q,l){
 sheet(q,l,west,westCap,spine,trough,highW,returnW,tail,gutterW,corner,westRear)
 sheet(q,l,east,frontRidge,frontCap,cut,turn,bend,trough,spine,frontHollow)
 sheet(q,l,crossFront,trough,bend,cap,highE,highW)
 sheet(q,l,crossEast,highE,cap,eastGable,peak,returnE)
 sheet(q,l,crossBack,highW,highE,returnE,valley,returnW)
 sheet(q,l,capEast,returnE,peak,inside,valley)
 sheet(q,l,capWest,returnW,valley,inside,valleyEnd,tail)
 sheet(q,l,rearFace,tail,gutterW,gutterE)
 for(const [plane,a,b] of [
  [west,spine,trough],[west,trough,highW],[crossBack,highW,highE],
  [crossBack,highE,returnE],[crossBack,highW,returnW],[crossFront,highE,cap],
  [west,returnW,tail],[rearFace,tail,gutterW],[rearFace,tail,gutterE],
  [capEast,returnE,peak],[east,spine,frontHollow],[east,frontRidge,frontCap],
  [east,frontHollow,frontRidge]
 ])ridge(q,plane,a,b)
 for(const [plane,a,b] of [
  [west,westCap,westRear],[west,westRear,corner],[west,gutterW,corner],
  [east,frontCap,cut],[east,cut,turn],[east,turn,bend],
  [crossFront,bend,cap],[crossEast,cap,eastGable],[crossEast,eastGable,peak],
  [capEast,peak,inside],[capWest,inside,valleyEnd],[rearFace,valleyEnd,gutterE],[rearFace,gutterW,gutterE]
 ])eave(q,l,plane,a,b)
}

// Front hipped portico. Both side planes terminate against the roof
// of the ground floor. The right window has a deep return to the post.
const westFront=x=>2.948+slope*x,window=(_,z)=>3.539+slope*z
const sill=3.416,lip=-.893,porticoX=5.655,half=2.217
const brow=(_,z)=>sill+slope*(z-lip),tall=sill+slope*half
const hood=[porticoX,lip+half],join=[porticoX,(tall-window(0,0))/slope]
const far=[.312,2.574],valleyFoot=[1.248,2.574],bottom=[.312,.017],ankle=[.904,.017]
function porch(q,l){
 const edge=window(0,.017)-sill
 const start=[porticoX-half+edge/slope,.017]
 const end=[porticoX+half-edge/slope,.017]
 const stub=[end[0],frontCap[1]]
 sheet(q,l,mainFront,westCap,far,valleyFoot,frontHollow,spine)
 sheet(q,l,westFront,far,bottom,ankle,frontRidge,frontHollow,valleyFoot)
 sheet(q,l,window,ankle,frontRidge,frontCap,stub,end,join,start)
 for(let sign of [-1,1]){
  const x=porticoX+sign*half,inner=sign<0?start:end
  const plane=u=>tall-slope*sign*(u-porticoX)
  const tip=[x,lip],back=[x,.017]
  sheet(q,l,plane,tip,hood,join,inner,back)
  ridge(q,plane,tip,hood)
  eave(q,l,plane,tip,back)
  if(sign>0)eave(q,l,plane,back,inner)
 }
 const a=[porticoX-half,lip],b=[porticoX+half,lip]
 sheet(q,l,brow,a,b,hood)
 ridge(q,()=>tall,hood,join)
 eave(q,l,brow,a,b)
 ridge(q,window,ankle,frontRidge)
 ridge(q,mainFront,westCap,spine)
 eave(q,l,window,ankle,start)
 eave(q,l,window,end,stub)
 eave(q,l,window,stub,frontCap)
 eave(q,l,westFront,bottom,ankle)
 eave(q,l,westFront,bottom,far)
 // Small triangular cheek between the low window return and the
 // higher roof behind it. Its rear edge tucks under the raised eave.
 if(q){
  const cheek=(p,h)=>q.p(p[0],h(...p)-.048,p[1]+.017)
  q.b.tri(cheek(far,mainFront),cheek(valleyFoot,mainFront),
   cheek(far,westFront),soffit,M.PLANK)
 }
 eave(q,l,mainFront,far,valleyFoot)
 eave(q,l,mainFront,far,westCap)
}

function garage(q,l){
 const outer=x=>11.378-slope*x,n=(_,z)=>3.039+slope*(z-12.691),
  s=(_,z)=>3.039-slope*(z-19.023)
 const left=[7.294,12.691],right=[7.293,19.023]
 const a=[12.508,12.691],b=[12.508,19.023]
 const tip=[9.342,15.857],inside=[7.293,15.857]
 sheet(q,l,n,left,a,tip,inside)
 sheet(q,l,s,b,right,inside,tip)
 sheet(q,l,outer,a,b,tip)
 ridge(q,n,a,tip)
 ridge(q,s,b,tip)
 ridge(q,n,tip,inside)
 eave(q,l,n,left,a)
 eave(q,l,outer,a,b)
 eave(q,l,s,b,right)
}
// Clip the top edge of each wall to exactly the same hipped surfaces
// used above. The two envelopes overlap where the upper floor spans
// the garage, so treat those separately. This runs once on import.
highRoof(null,field)
porch(null,field)
garage(null,leanTo)
export function sections(loop,low=false){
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

export function roof(q,l){
 highRoof(q,l)
 porch(q,l)
 garage(q,l)
}
