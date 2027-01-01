// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail,PlanPoint,Point} from '../types/geometry.js' */
import {M,tint} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {eave,ivory,cap,stone,cream} from './lowellEastPlan.js'

const shingles=0x685f57,soffit=0xd5cbb6,gutter=0x786d5d

/** A roof plane starts at its first (horizontal) eave. The other
 * vertices use distance inward from that edge, including the converging
 * planes either side of the two valleys.
 * @param {Frame} f @param {Detail} l @param {number} y @param {number} pitch
 * @param {PlanPoint[]} vs @param {boolean} [trim]
 */
function panel(f,l,y,pitch,vs,trim=true){
 const [[x,z],[X,Z]]=vs
 const a=Math.atan2(Z-z,X-x),u=Math.cos(a),v=Math.sin(a)
 /** @param {number} i @param {number} j */
 const height=(i,j)=>y+pitch*((j-z)*u-(i-x)*v)
 facet(f,vs.flat(),height,shingles,M.SHAKE,.115,soffit)
 const w=Math.hypot(X-x,Z-z),q=f.sub((x+X)/2,(z+Z)/2,a)
 if(trim){
  q.front(0,y-.066,-.001,w,.132,eave,M.PLANK)
  if(l)q.box(0,y-.073,-.034,w-.211,.081,.091,gutter,M.METAL,30)
  if(l===2){
   q.box(0,y-.022,-.088,w-.225,.018,.019,cap,M.METAL,30)
   for(let i=.42;i<w-.24;i+=1.23)
    q.box(i-w/2,y-.081,-.084,.037,.096,.021,stone,M.METAL,30)
  }
 }
 if(l!==2)return
 const h=vs.map(([i,j])=>height(i,j))
 // Keep the narrow exposed course ends on each surface. Adjacent
 // planes meet under the ridge caps rather than along a second skin.
 const high=Math.max(...h)
 for(let row=y+.049;row<high-.018;row+=.165*pitch){
  const xs=[]
  for(let i=0,j=vs.length-1;i<vs.length;j=i++){
   if((h[i]>row)===(h[j]>row))continue
   const t=(row-h[i])/(h[j]-h[i])
   const left=vs[i][0]*(1-t)+vs[j][0]*t-x
   const back=vs[i][1]*(1-t)+vs[j][1]*t-z
   xs.push(left*u+back*v-w/2)
  }
  xs.sort((a,b)=>a-b)
  for(let k=1;k<xs.length;k+=2){
   const span=xs[k]-xs[k-1]
   if(span>.102)q.front((xs[k]+xs[k-1])/2,row+.006,(row-y)/pitch,span-.056,.012,0x504a43,M.SHAKE)
  }
 }
}

// The short ridge across the front meets the long roof in two steps.
// The two inside corners are the only valleys. The line through M,R,Q
// is visible between the chimney and the side return in the 2024 aerial.
/** @param {Frame} f @param {Detail} l */
function upper(f,l){
 /** @type {PlanPoint[]} */
 const edge=[[10.02,.31],[16.92,.31],[16.92,2.46],[18.03,2.46],
  [18.03,13.41],[12.97,13.41],[12.97,8.68],[10.02,8.68]]
 const [A,B,C,D,E,F,G,H]=edge
 /** @type {PlanPoint[]} */
 const nodes=[[13.47,3.76],[13.47,5.23],[13.81,5.57],[14.92,5.57],[15.5,6.15],[15.5,10.88]]
 const [I,K,R,Q,L,P]=nodes
 const y=5.625,pitch=.281
 for(const part of [[A,B,I],[B,C,R,K,I],[C,D,Q,R],[D,E,P,L,Q],[E,F,P],[F,G,L,P],[G,H,K,R,Q,L],[H,A,I,K]])
  panel(f,l,y,pitch,part)
 // Each hip cap runs along one true edge. The short valley gutters
 // at C and G are lead grey.
 if(!l)return
 /** @param {PlanPoint} p @returns {Point} */
 const at=p=>{
  const i=nodes.indexOf(p)
  return [p[0],y+.008+(i<0?0:[3.45,3.45,3.11,3.11,2.53,2.53][i])*pitch,p[1]]
 }
 const ends=[I,I,R,Q,P,P,L,K]
 for(let i=0;i<8;i++)f.beam(at(edge[i]),at(ends[i]),.12,.055,i===2||i===6?0x4f4e4a:cap,M.ROOF)
 for(let i=1;i<nodes.length;i++)f.beam(at(nodes[i-1]),at(nodes[i]),.146,.053,cap,M.ROOF)
}

/**
 * @param {Frame} f @param {Detail} l @param {number} x @param {number} z
 * @param {number} X @param {number} Z @param {number} y @param {number} pitch
 */
function hip(f,l,x,z,X,Z,y,pitch){
 const d=Math.min(X-x,Z-z)*.5
 /** @type {PlanPoint[]} */
 const ends=[[x+d,z+d],[X-d,z+d],[X-d,Z-d],[x+d,Z-d]]
 /** @type {PlanPoint[]} */
 const c=[[x,z],[X,z],[X,Z],[x,Z]]
 for(let i=0;i<4;i++){
  const j=(i+1)%4,a=ends[i],b=ends[j]
  const face=[c[i],c[j],b]
  if(Math.hypot(a[0]-b[0],a[1]-b[1])>.01)face.push(a)
  panel(f,l,y,pitch,face)
  if(l)f.beam([c[i][0],y+.004,c[i][1]],[a[0],y+d*pitch+.004,a[1]],.111,.038,cap,M.ROOF)
 }
 if(l&&Math.abs((X-x)-(Z-z))>.015)
  f.beam([x+d,y+d*pitch+.007,z+d],[X-d,y+d*pitch+.007,Z-d],.121,.04,cap,M.ROOF)
}
/** @param {Frame} f @param {Detail} l */
export function roof(f,l){
 upper(f,l)
 // A long, low eave above the door, a west-facing wing, the back
 // sitting room and the lower roof over both garage doors.
 hip(f,l,3.42,1.46,10.681,8.68,2.859,.29)
 panel(f,l,2.723,.238,[[8,10.38],[3.41,10.38],[3.41,7.916],[8,7.916]])
 hip(f,l,9.91,7.715,14.848,11.76,2.794,.284)
 hip(f,l,13.305,.833,21.57,7.88,2.873,.277)
 hip(f,l,12.913,7.147,19.34,16.638,2.841,.349)
 hip(f,l,13.12,15.807,20.14,21.27,2.548,.238)
 // Broad, short chimney with a concrete crown and two ceramic flues.
 f.box(10.106,5.372,4.686,.734,3.655,1.341,cream,M.STUCCO,15)
 f.box(10.106,7.203,4.686,.867,.177,1.438,stone,M.STONE,63)
 if(l){
  f.box(10.106,7.122,4.686,.849,.058,1.405,ivory,M.PLANK,15)
  for(const s of [-1,1]){
   const z=4.686+s*.322
   f.box(10.106,7.376,z,.306,.211,.351,0x926145,M.STONE,15)
   f.box(10.106,7.522,z,.311,.088,.36,0x45423a,M.METAL,15)
   f.box(10.106,7.576,z,.394,.039,.452,tint(gutter,.78),M.METAL)
  }
 }
}
