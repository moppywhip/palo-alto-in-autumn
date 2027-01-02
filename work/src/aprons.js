// @ts-check
/** @import {Drive, Apron, DriveGround, PublishApron} from '../types/approaches.js' */
/** @import {Outline, Detail, Point, Material} from '../types/geometry.js' */
/** @import {Batch} from './mesh.js' */
/**
 * @typedef {{x:number,z:number}} Position
 * @typedef {Position & {u:number,v:number,d:number,p:Outline,i:number,prev?:Segment,next?:Segment}} Segment
 * @typedef {Position & {line:Segment,d:number}} Projection
 * @typedef {{j:number,d:number,a:number,b:number,X:number,Z:number,ax:number,az:number,bx:number,bz:number,atStart?:boolean,atEnd?:boolean}} Cut
 * @typedef {Map<Outline,Cut[]>} Cuts
 */

// Lower the straight sections of residential curbs at driveway crossings.
// These edits do not modify the continuous walk polygons used for routing.
// Both the rendered concrete and the foot solver use the same rising plane.
import {M,abs,hypot,clamp,max,min,floor,atan2} from './palette.js'
import {Frame,inside,up} from './mesh.js'
const low=.021,high=.14,underWalk=.133,front=-.118
/** @type {WeakMap<Drive,number>} */
const connections=new WeakMap()
/** @param {Drive} drive */
export const connection=drive=>connections.get(drive)
/** @param {Apron} k @param {number} a @param {number} b */
export function grade(k,a,b){
 if(abs(a)>k[4]||b<front||b>k[5])return null
 return rise(k,a,b)
}
/** @param {Apron} k @param {number} a @param {number} b */
function rise(k,a,b){
 const w=k[4],length=k[10]??k[5],taper=k[6]
 const side=clamp((abs(a)-w+taper)/taper)
 const top=k[10]?underWalk:high
 return low+(top-low)*min(1,side+clamp((b-.032)/(length-.032)))
}
function streets(){
 /** @type {Map<number,Segment[]>} */
 const cells=new Map()
 // The city splits a few long straight curbs at survey boundaries. Link
 // only coincident endpoints with the same direction of travel. Curves,
 // closed rings and opposing corners must still stop the cut.
 /** @type {Map<string,Segment>} */
 const starts=new Map(),ends=new Map()
 /** @param {Segment|undefined} a @param {Segment|undefined} b */
 function link(a,b){
  if(!a||!b||a.p===b.p||a.u*b.u+a.v*b.v<.99999||abs(a.u*b.v-a.v*b.u)>.0002)return
  a.next=b
  b.prev=a
 }
 /** @param {number} i @param {number} j */
 const bin=(i,j)=>i*1000+j
 /** @param {number} x */
 const coord=x=>floor(x/13)
 /** @param {number} i @param {number} j @param {Segment} item */
 const put=(i,j,item)=>{
  const k=bin(i,j),other=cells.get(k)
  if(other)other.push(item)
  else cells.set(k,[item])
 }
 return {
  /** @param {Outline} p */
  add(p,loop=false){
   for(let i=0;i<(loop?p.length:p.length-2);i+=2){
    const j=(i+2)%p.length
    const x=p[i],z=p[i+1],X=p[j],Z=p[j+1]
    const d=hypot(X-x,Z-z)
    if(d<2.94)continue
    const segment={x,z,u:(X-x)/d,v:(Z-z)/d,d,p,i}
    if(!loop&&i===0){
     const key=x+','+z
     starts.set(key,segment)
     link(ends.get(key),segment)
    }
    if(!loop&&j===p.length-2){
     const key=X+','+Z
     ends.set(key,segment)
     link(segment,starts.get(key))
    }
    for(let a=coord(min(x,X)-1.2);a<=coord(max(x,X)+1.2);a++){
     for(let b=coord(min(z,Z)-1.2);b<=coord(max(z,Z)+1.2);b++)put(a,b,segment)
    }
   }
  },
  /**
   * @param {number} x @param {number} z @param {number} u @param {number} v
   * @param {number} w @param {number} error @returns {Projection|null}
   */
  find(x,z,u,v,w,error){
   let selected=null,distance=error
   for(let line of cells.get(bin(coord(x),coord(z)))||[]){
    const dx=x-line.x,dz=z-line.z,d=dx*line.u+dz*line.v
    if(d<0||d>line.d||abs(u*line.u+v*line.v)<.987)continue
    if(d<w+.097&&(!line.prev||d>=w||d+line.prev.d<w+.097))continue
    if(d>line.d-w-.097&&(!line.next||d+w<=line.d||d+w>line.d+line.next.d-.097))continue
    const s=dz*line.u-dx*line.v
    if(abs(s)>=distance)continue
    distance=abs(s)
    selected={line,d,x:x+s*line.v,z:z-s*line.u}
   }
   return selected
  }
 }
}
/**
 * @param {Cuts} collection @param {Projection} link @param {number} w
 * @param {number} depth @param {number} u @param {number} v
 */
function edit(collection,link,w,depth,u,v){
 const {line,d}=link
 // Keep each piece with its original tile. When an opening crosses
 // the join, trim up to the endpoint on one and from it on the other.
 /** @param {Segment} part @param {number} lo @param {number} hi */
 function cut(part,lo,hi){
  let records=collection.get(part.p)
  if(!records)collection.set(part.p,records=[])
  const a=part.x+lo*part.u,b=part.z+lo*part.v,X=part.x+hi*part.u,Z=part.z+hi*part.v
  records.push({j:part.i,d:lo,a,b,X,Z,ax:a-v*depth,az:b+u*depth,bx:X-v*depth,bz:Z+u*depth,
   atStart:lo===0,atEnd:hi===part.d})
 }
 if(d<w&&line.prev)cut(line.prev,line.prev.d+d-w,line.prev.d)
 cut(line,max(0,d-w),min(line.d,d+w))
 if(d+w>line.d&&line.next)cut(line.next,0,d+w-line.d)
}
/** @param {Outline} p @param {Cut[]|undefined} edits @param {boolean} isPolygon */
function split(p,edits,isPolygon){
 if(!edits)return [p]
 /** @type {number[]} */
 let v=[]
 let out=[],i=0
 edits.sort((a,b)=>a.j-b.j||a.d-b.d)
 for(let {j,a,b,ax,az,bx,bz,X,Z,atStart,atEnd}of edits){
  if(atStart){v=[X,Z];i=2;continue}
  while(i<=j)v.push(p[i++],p[i++])
  v.push(a,b)
  if(isPolygon)v.push(ax,az,bx,bz)
  else{out.push(v);v=[]}
  if(atEnd)return out
  v.push(X,Z)
 }
 while(i<p.length)v.push(p[i++])
 out.push(v)
 return out
}
/** @param {DriveGround} nav @param {PublishApron} publish */
export function aprons(nav,publish){
 const city=nav.city,side=streets(),soil=streets()
 const walk=nav.drives.some(a=>a.apronDepth)?streets():null
 /** @type {Cuts} */
 const cuts=new Map()
 /** @type {Cuts} */
 const notches=new Map()
 /** @type {Apron[]} */
 const made=[]
 const strips=city.k.map((p,i)=>city.cutcurb?.[i]||[p])
 const land=city.s.map((p,i)=>city.cutwalk?.[i]||[p])
 for(let paths of strips)for(let p of paths)side.add(p)
 for(let patches of land)for(let [kind,p]of patches){
  if(kind===0)soil.add(p,true)
  else if(kind===2)walk?.add(p,true)
 }
 /**
  * @param {number} id @param {number} x @param {number} z
  * @param {number} dx @param {number} dz @param {number} r
  * @param {number} taper @param {number} [apronDepth]
  */
 const curb=(id,x,z,dx,dz,r,taper,apronDepth=0)=>{
  // The transverse direction points toward the parcel, independently of
  // the order in which a surveyor digitized the road and the lawn.
  let w=r+taper
  let edge=side.find(x,z,dx,dz,w,1.145)
  if(!edge)return
  const sign=dx*edge.line.u+dz*edge.line.v<0?-1:1
  const u=sign*edge.line.u,v=sign*edge.line.v,X=edge.x,Z=edge.z
  // Some blocks on Alma have no planting strip. Lower only the outer
  // part of the sidewalk there, preserving a continuous level strip.
  const edgeSurface=(apronDepth?walk:soil)?.find(X,Z,u,v,w,.052)
  if(!edgeSurface||abs(edgeSurface.line.u*v-edgeSurface.line.v*u)>.004)return
  /** @param {number} a @param {number} b */
  const skin=(a,b)=>nav.skin(X+u*a-v*b,Z+v*a+u*b)
  let dist=0,shortest=Infinity
  for(let a of [-w,0,w]){
   if(skin(a,-.23)!==1)return
   if(apronDepth){
    if(apronDepth<1.09||apronDepth>2.22)return
    for(const t of [.24,.825,apronDepth,apronDepth+1.07])if(skin(a,t)!==2)return
    dist=apronDepth
    continue
   }
   if(skin(a,.24)!==0||skin(a,.825)!==0)return
   let d=.87
   for(;d<2.226&&skin(a,d)===0;d+=.046){}
   if(skin(a,d)!==2||d>=2.226)return
   let lo=d-.046,hi=d
   for(let t=0;t<6;t++){
    let mid=(lo+hi)*.5
    if(skin(a,mid)===0)lo=mid;else hi=mid
   }
   shortest=min(shortest,hi)
   dist=max(dist,hi)
   if(shortest<=1.08||dist-shortest>.238)return
  }
  // Where a continuous sidewalk bends away from the curb, stop
  // the grade at the near edge. A short level extension tucks under
  // the walk until the far edge is reached. Reject islands or a gap
  // in the walk, checking the interior as well as the two sides.
  const bends=dist-shortest>.065
  if(bends){
   const count=Math.ceil(w*2/.271)
   for(let i=0;i<=count;i++){
    const a=w*(i*2/count-1)
    if(skin(a,shortest-.017)!==0||skin(a,dist+.012)!==2||skin(a,dist+.651)!==2)return
   }
  }
  // Avoid cutting through the boundary between two surveyed tiles.
  for(let a of [-w,0,w])if(!inside(X+u*a-v*(dist+.022),Z+v*a+u*(dist+.022),edgeSurface.line.p))return
  for(let j=0,n=Math.ceil(w*2/.381);j<=n;j++){
   const a=w*(j*2/n-1)
   for(let b of [.257,.776,1.27]){
    const U=X+u*a-v*b,V=Z+v*a+u*b
    if(nav.acrossLanding(U,V,.168)||nav.occupied(U,V,.268))return
   }
  }
  for(let c of made)if(abs(c[0]-X)<8&&hypot(c[0]-X,c[1]-Z)<w+c[4]+.18)return
  /** @type {Apron} */
  const k=[X,Z,u,v,w,dist,taper,id,'apron']
  if(bends)k[10]=shortest-.019
  made.push(k)
  edit(cuts,edge,w-.0008,0,u,v)
  // At a lawn, allow for the slight overlap between surveys. On one
  // uninterrupted concrete surface the back joint must be watertight.
  const depth=dist+(apronDepth?0:.012)+(X-edgeSurface.x)*-v+(Z-edgeSurface.z)*u
  edit(notches,edgeSurface,w,depth,u,v)
  // Lawn tiles can extend under the walk right to the curb. When the
  // pavement drops below the grass, cut the matching tile as well.
  if(apronDepth){
   const under=soil.find(X,Z,u,v,w,.052)
   if(under&&abs(under.line.u*v-under.line.v*u)<.004&&
      [-w,0,w].every(a=>inside(X+u*a-v*(dist+.022),Z+v*a+u*(dist+.022),under.line.p))){
    edit(notches,under,w,dist+.012-(X-under.x)*v+(Z-under.z)*u,u,v)
   }
  }
  publish(X,Z,w+dist+.26,k)
  return k
 }
 // Cycle crossing from North California Avenue into Jerry Bowden Park.
 if(city.oldPaloAlto)curb(-13008,-135.796,2481.3,.9962,-.0871,1.28,.427)
 // Double garage in the split stucco front at 215 Bryant. Keep the
 // independently surveyed side drive and the plane tree on the north.
 if(city.bryant215)curb(57509,176.146,-394.539,0,-1,1.73,.31)
 // The garage below the left gable at 222, south of the street tree.
 if(city.bryantNorth)curb(57525,165.317,-373.232,0,1,2.214,.37)
 // The main double bay opening onto Lincoln from the Ramona property.
 curb(50616,47.609,848.981,1,0,2.45,.431)
 // The gabled garage at 1052 Bryant faces Lincoln beside the alley.
 curb(50663,133.902,838.221,-1,0,1.748,.333)
 // The south drives at the two bungalows meet Emerson on either
 // side of the low hedge and the open lawn.
 curb(50511,-5.366,785.397,0,1,1.66,.371)
 curb(50543,-5.36,800.746,0,1,1.619,.397)
 // 1102 Emerson. Lane B East terminates on the opposite curb.
 curb(50444,-36.779,848.981,1,0,2.727,.461)
 const requests=nav.drives.map(a=>{
  connections.delete(a.drive)
  const [x,,z]=a.f.p(a.drive[0],0,a.ds)
  return {id:a.id,drive:a.drive,apronDepth:a.apronDepth,width:a.drive[2],x,z,u:-a.f.u,v:-a.f.v}
 })
 /** @param {typeof requests[number]} a @param {Apron} k */
 function connect(a,k){
  const [x,z,u,v,w,dist]=k
  // End each strip in the sidewalk, even if the driveway meets the
  // road at a slight angle. Leave the low outer pavement uncovered.
  const cos=a.u*u+a.v*v
  connections.set(a.drive,(dist+.256+(x-a.x)*-v+(z-a.z)*u)/cos)
 }
 // Some bays open directly onto broad, uninterrupted paving. Match
 // the door where possible and ease the flare at trees or adjoining
 // ramps. The sidewalk remains continuous across the opening.
 for(let a of requests)if(a.width){
  for(let shrink of [0,.308,.594,.839]){
   const k=curb(a.id,a.x,a.z,a.u,a.v,max(1.4,a.width*.5-.119-shrink),.342,a.apronDepth)
   if(k){connect(a,k);break}
  }
 }
 // Many neighboring garages share one dropped curb. Try the common
 // opening before the two individual ones, retaining the center joint.
 for(let [i,a]of requests.entries()){
  if(connection(a.drive))continue
  for(let j=i+1;j<requests.length;j++){
   let b=requests[j],X=b.x-a.x,Z=b.z-a.z
   if(abs(X)>4.24||abs(Z)>4.24||connection(b.drive))continue
   let span=abs(X*a.u+Z*a.v)
   if(a.u*b.u+a.v*b.v<.995||span>4.137||abs(Z*a.u-X*a.v)>.797)continue
   if(Math.abs((a.apronDepth||0)-(b.apronDepth||0))>.05)continue
   let k=curb(a.id,(a.x+b.x)*.5,(a.z+b.z)*.5,a.u,a.v,span*.5+1.292,.403,a.apronDepth)
   if(k){k[9]=b.id;connect(a,k);connect(b,k);break}
  }
 }
 // In narrow planting strips a short flare or a slight offset can take
 // the cut around a trunk. A final centered, narrow flare can fit
 // between a tile edge and a tree, as at 750 Webster. Keep the
 // existing footway landings clear throughout.
 for(let [shift,r,taper] of [[0,1.348,.449],[0,1.202,.338],[.248,1.227,.352],[-.248,1.227,.352],[.478,1.223,.336],[-.478,1.223,.336],[0,1.113,.294]]){
  for(let a of requests){
   if(connection(a.drive))continue
   const k=curb(a.id,a.x+a.u*shift,a.z+a.v*shift,a.u,a.v,r,taper,a.apronDepth)
   if(k)connect(a,k)
  }
 }
 // Surveyed commercial crossings can also span a paved sidewalk. Their
 // calling plan has already cut every overlapping surface at the curb.
 for(let k of city.surveyedAprons||[]){
  made.push(k)
  publish(k[0],k[1],k[4]+k[5]+.26,k)
 }
 nav.aprons=made
 nav.curbCuts=strips.map(rows=>rows.flatMap(p=>split(p,cuts.get(p),false)))
 nav.groundCuts=land.map(rows=>rows.map(surface=>{
  const cuts=notches.get(surface[1])
  if(!cuts)return surface
  const [kind,outer,...holes]=surface
  return [kind,split(outer,cuts,true)[0],...holes]
 }))
}
/** @param {Batch} b @param {Apron} k @param {Detail} l */
export function apron(b,k,l){
 const [x,z,u,v,w,depth,wing]=k,q=new Frame(b,x,z,atan2(v,u))
 const d=k[10]??depth
 const span=w-wing,concrete=0xb7ad9e,aggregate=0xb5ada1
 /** @param {number} a @param {number} t @param {number} [y] */
 const pt=(a,t,y=0)=>q.p(a,rise(k,a,t)+y,t)
 /**
  * @param {number} A @param {number} B @param {number} lo @param {number} hi
  * @param {number} col @param {number} [y] @param {Material} [m]
  */
 const patch=(A,B,lo,hi,col,y=0,m=M.CONCRETE)=>{
  b.quad(pt(A,hi,y),pt(B,hi,y),pt(B,lo,y),pt(A,lo,y),col,m)
 }
 // Three pours, a short beveled lip and tapered side wings.
 patch(-span,span,front,.032,0xa9a398)
 patch(-span,span,.032,.181,0xbfb7aa)
 patch(-span,span,.181,d,concrete,0,M.AGGREGATE)
 /** @param {number} a @param {number} t */
 const top=(a,t)=>q.p(a,k[10]?underWalk:high,t)
 if(k[10])patch(-w,w,d,depth+.015,concrete,0,M.AGGREGATE)
 for(let s of [-1,1]){
  let x=span*s,h=w*s
  const A=pt(x,.032),B=top(h,.032),C=top(x,d),D=top(h,d)
  b.tri(A,s>0?C:B,s>0?B:C,aggregate,M.AGGREGATE)
  b.tri(C,s>0?D:B,s>0?B:D,aggregate,M.AGGREGATE,up)
  /**
   * @param {Point} a @param {Point} b1 @param {Point} c @param {Point} d
   * @param {number} col @param {Material} m
   */
  const quad=(a,b1,c,d,col,m)=>s>0?b.quad(d,c,b1,a,col,m):b.quad(a,b1,c,d,col,m)
  quad(pt(x,front),pt(h,front),B,A,0xa39e96,M.CONCRETE)
  quad(q.p(h,.005,front),pt(h,front),pt(x,front),q.p(x,.005,front),0x938c7f,M.AGGREGATE)
  quad(q.p(h,.098,d),D,B,q.p(h,.098,.032),0x9b9285,M.CONCRETE)
  if(l>0){
   const r=x-s*.011
   patch(min(r,x),max(r,x),.183,d,0x867866,.002)
  }
 }
 b.quad(q.p(-span,.005,front),pt(-span,front),pt(span,front),q.p(span,.005,front),0x8e857a,M.CONCRETE)
 q.flat(0,.009,-.252,w*2,.284,0x898481,M.CONCRETE)
 if(l===2){
  patch(-span,span,.186,.204,0x7e736a,.002)
  patch(-span,span,d-.047,d-.036,0x8d7f73,.002)
  if(span>2.1)patch(-.008,.008,.2,d,0x8c8277,.002)
 }
}
