// @ts-check
/** @import {Detail,Outline} from '../types/geometry.js' */
// Local metres. The same section and pavement outlines drive drawing and walking.
import {Frame,inside,bounds,T,unit,scales} from './mesh.js'
import {M,abs,atan2,hypot,max,min,pi,tint,rng} from './palette.js'
import {bush,tuft} from './garden.js'

/** @import {Batch} from './mesh.js' */
/** @typedef {(x:number,z:number)=>number} RoofHeight */
/** @import {Placement,Material,Bounds} from '../types/geometry.js' */
/**
 * @template {Batch | null} B
 * @param {Frame<B>} f @param {number} x @param {number} z @param {number} X @param {number} Z
 */
export function span(f,x,z,X,Z){
 const q=f.sub((x+X)*.5,(z+Z)*.5,atan2(Z-z,X-x))
 return Object.assign(q,{len:hypot(X-x,Z-z)})
}
/** @param {Placement} f @param {Outline} p */
export function ring(f,p){
 const a=[]
 for(let j=0;j<p.length;j+=2){
  const [x,,z]=f.p(p[j],0,p[j+1])
  a.push(x,z)
 }
 return a
}
/** @template {Batch|null} B @param {Frame<B>} f @param {Outline} p @param {(edge:Frame<B> & {len:number}, index:number)=>void} fn */
export function perimeter(f,p,fn){
 for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)fn(span(f,p[j],p[j+1],p[i],p[i+1]),j/2)
}
/** @param {number} x @param {number} z @param {number} w @param {number} d */
export const square=(x,z,w,d)=>[x-w/2,z+d/2,x+w/2,z+d/2,x+w/2,z-d/2,x-w/2,z-d/2]

// Low curbs and walkway slabs. Use the same outline at every distance so
// walking close to an edge never leaves a shoe above the paving.
export function pavement(){
 /** @type {{points:number[], y:number, c:number, m:Material, base:number, openEdge:number, box:Bounds}[]} */
 const slabs=[]
 // A flat joint with a neighbouring slab has a single edge wall.
 // openEdge is the index of the first vertex along that joint.
 /** @param {Placement} f @param {readonly number[]} p @param {number} y @param {Material} [m] */
 const put=(f,p,y,c=0xc3b6a4,m=M.CONCRETE,base=.03,openEdge=-1)=>{
  const points=ring(f,p)
  slabs.push({points,y,c,m,base,openEdge,box:bounds(points)})
 }
 /** @param {number} x @param {number} z @returns {number | null} */
 function grade(x,z){
  let h=null
  for(const {box:[a,b,A,B],points,y} of slabs){
   if((h===null||h<y)&&x>=a&&x<=A&&z>=b&&z<=B&&inside(x,z,points))h=y
  }
  return h
 }
 /** @param {Batch} b */
 function draw(b){
  for(const {points,y,c,m,base,openEdge} of slabs){
   b.poly([points],y,c,m)
   for(let j=points.length-2,i=0;i<points.length;j=i,i+=2){
    if(j===2*openEdge)continue
    const x=points[j],z=points[j+1],X=points[i],Z=points[i+1]
    b.quad([x,base,z],[X,base,Z],[X,y,Z],[x,y,z],tint(c,.86),m)
   }
  }
 }
 return {put,grade,draw,slabs}
}

// Triangulate a roof plane in its own slope coordinates. The width of a
// roll of tile remains constant around each hip, valley and gable return.
/** @param {Frame} f @param {Outline} p @param {RoofHeight} height @param {number} c @param {Material} m */
export function facet(f,p,height,c,m,under=0,soffit=0x76614a){
 const ax=height(1,0)-height(0,0),az=height(0,1)-height(0,0)
 const n=unit(-f.u*ax+f.v*az,1,-f.v*ax-f.u*az),s=scales[m]||1
 const d=hypot(ax,az),k=d>1e-6?ax/d:0,h=d>1e-6?az/d:1
 const a=[],b=f.b
 for(let j=0;j<p.length;j+=2)a.push(new T.Vector2(p[j],p[j+1]))
 const tris=T.ShapeUtils.triangulateShape(a,[]),start=b.vi
 b.space(a.length*(under?2:1),tris.length*(under?6:3))
 for(const {x,y:z} of a)b.vert(f.p(x,height(x,z),z),n,c,m,(x*h-z*k)/s,(x*k+z*h)*hypot(1,d)/s)
 for(const [i,j,k] of tris)b.idx(start+k,start+j,start+i)
 if(under){
  const base=b.vi
  for(const {x,y:z} of a)b.vert(f.p(x,height(x,z)-under,z),[-n[0],-n[1],-n[2]],soffit,M.PLANK,x/2,z/2,.83)
  for(const [i,j,k] of tris)b.idx(base+i,base+j,base+k)
 }
}

/**
 * @param {Frame} f @param {Outline} p @param {RoofHeight} height @param {number} t @param {number} c
 * @param {Material} [m]
 */
export function skirt(f,p,height,t,c,m=M.PLANK){
 for(let j=p.length-2,i=0;i<p.length;j=i,i+=2){
  const x=p[j],z=p[j+1],X=p[i],Z=p[i+1],a=height(x,z),b=height(X,Z)
  f.b.quad(f.p(x,a-t,z),f.p(X,b-t,Z),f.p(X,b,Z),f.p(x,a,z),c,m)
 }
}

// Individual sashes with raised jambs. Blinds are drawn separately so that
// the lower part of a partially shaded window still reflects the trees.
const glass=[0x4f6261,0x596d6d,0x4f6164,0x687879,0x516668]
/**
 * @param {Frame} f @param {number} x @param {number} y @param {number} w @param {number} h @param {number} n
 * @param {Detail} l @param {number} trim
 */
export function panes(f,x,y,w,h,n,l,trim,shade=0,depth=.097,th=.059){
 const q=f.sub(x,.017,0,y),c=tint(trim,.79)
 q.front(0,0,0,w,h,c)
 const width=(w-th)/n,H=h-2*th
 const r=rng((f.x+f.z+x*9+y*12)*231)
 for(let j=0;j<n;j++){
  const u=(j+.5-n/2)*width,p=width-th
  const dark=shade===1?H:shade>0?H*shade:0
  if(dark<H)q.front(u,-dark/2,.014,p,H-dark,r.pick(glass),M.WINDOW)
  if(dark)q.front(u,(H-dark)/2,.014,p,dark,r.pick([0xa39b87,0xb3ac94,0x96978d,0xb7ada0]),M.BLINDS)
  if(l===2&&dark>0&&dark<H)q.front(u,H*.5-dark,.024,p,.034,0xc4b99f)
 }
 if(!l)return q
 for(let j=0;j<=n;j++){
  q.box((j-n/2)*width,0,depth*.5,th,H,depth,trim,M.MATTE,13)
 }
 for(const s of [-1,1])q.box(0,s*(h-th)*.5,depth*.5,w,th,depth,trim,M.MATTE,61)
 return q
}

/** @param {Frame} q @param {Detail} l @param {number} trim */
export function officeDoors(q,l,trim,width=2.18,bottom=.18,top=2.87){
 const h=top-bottom,w=width*.5
 panes(q,0,(top+bottom)/2,width,h,2,l,trim,0,.099,.082)
 if(!l)return
 q.box(0,bottom+.11,.127,width-.04,.19,.037,trim,M.METAL,61)
 q.box(0,bottom+2.13,.123,width-.035,.081,.029,trim,M.MATTE,61)
 q.box(0,bottom+.018,.076,width+.06,.026,.192,0xaea692,M.METAL,29)
 for(let side of [-1,1]){
  const x=side*.134
  q.box(x,1.149,.187,.03,.481,.038,0xc3b499,M.METAL)
  for(let y of [.933,1.36])q.box(x,y,.113,.031,.04,.141,0x95836d,M.METAL,60)
  if(l===2){
   q.front(side*w*.5,1.604,.054,.18,.185,0xd4d2bd)
   q.front(side*w*.5,1.613,.06,.136,.082,0x586b64)
   for(let y of [.41,1.272,2.19])q.box(side*(w-.03),y,.12,.037,.102,.057,0xa19376,M.METAL,61)
  }
 }
}

/**
 * @param {Frame} f @param {Detail} l @param {number} a @param {number} b @param {number} c @param {number} d
 * @param {number} n @param {number} radius @param {number} h @param {number} color @param {number} seed
 */
export function planting(f,l,a,b,c,d,n,radius,h,color,seed,flowers=0,base=.102){
 const q=span(f,a,b,c,d),r=rng(seed)
 for(let j=0;j<n;j++){
  const x=((j+.5)/n-.5)*q.len
  bush(q,x,base,r.b(-.106,.106),radius*r.b(.84,1.16),h*r.b(.85,1.15),
    tint(color,r.b(.88,1.16)),r,l?1:0,flowers&&r()>.41?flowers:0)
 }
 if(l===2)for(let j=0;j<n;j++){
  const x=((j+.23)/n-.5)*q.len
  tuft(q,x,base,radius*.883,.51,r.b(.19,.41),r.pick([0xaf9a58,0x969843,0x7e8b4e]),r)
 }
}
