// @ts-check
/** @import {Frame} from './mesh.js' */
import {T,down} from './mesh.js'
/** @import {Detail, PlanPoint} from '../types/geometry.js' */
import {M,tint} from './palette.js'
import {facet,perimeter,skirt} from './willowApproachCraft.js'

// Local survey axes at (1200,300). The front hip intersects the side of
// the long ridge. Its two valleys terminate at different stations. Each
// eave owns one plane and the facets share the entire hip, even on low.
const edge=2.821,pitch=.414,shake=0x5b5047,flashing=0x5e554b,
 soffit=0xccbea6,gutter=0xe0d8c5
/** @type {PlanPoint[]} */
const rim=[
 [20,-2.54],[14.5,-2.54],[14.5,-1.34],[11.56,-1.34],[11.56,9.6],[8.26,9.6],
 [8.26,15.68],[9.83,15.68],[9.83,24.28],[13.68,24.28],[13.68,26.46],
 [18.6,26.46],[18.6,18.58],[20,18.58]]
/** @type {PlanPoint[]} */
const points=[...rim,
 [17.25,.21],[17.25,1.41],[15.78,2.88],[15.78,13.82],
 [11.3,12.64],[12.87,12.64],[14.32,14.09],[15.51,14.09],
 [14.215,19.895],[14.215,14.195],[16.14,21.82],[16.14,24]]
// The polygon starts with the eave and runs to the left along the hip.
const reaches=[[14],[15,14],[16,15],[17,16],[18,19,20,21,17],[18],
 [19,18],[22,23,20,19],[24,22],[25,24],[25],[23,22,24,25],
 [21,20,23],[14,15,16,17,21]]
const sheets=rim.map(([x,z],i)=>{
 const end=(i+1)%rim.length,[u,v]=rim[end]
 const ax=Math.sign(v-z)*pitch,az=-Math.sign(u-x)*pitch
 /** @param {number} a @param {number} b */
 const y=(a,b)=>edge+ax*(a-x)+az*(b-z)
 const indices=[i,end,...reaches[i]]
 return {indices,outline:indices.flatMap(j=>points[j]),y,ax,az}
})
const lips=rim.flat()
const ceiling=T.ShapeUtils.triangulateShape(rim.map(([x,z])=>new T.Vector2(x,z)),[])
/** @param {Frame} f */
function underside(f){
 const b=f.b,j=b.vi
 b.space(rim.length,ceiling.length*3)
 for(let [x,z] of rim)b.vert(f.p(x,edge-.123,z),down,soffit,M.PLANK,x/2,z/2,.83)
 for(const [a,c,d] of ceiling)b.idx(j+a,j+c,j+d)
}

/** @param {Frame} f @param {Detail} l */
export function cottageRoof(f,l){
 underside(f)
 const sealed=new Set()
 for(const {indices,outline,y} of sheets){
  facet(f,outline,y,shake,M.SHAKE)
  if(!l)continue
  for(let j=1;j<indices.length;j++){
   const a=indices[j],b=indices[(j+1)%indices.length]
   const id=Math.min(a,b)*32+Math.max(a,b)
   if(sealed.has(id))continue
   sealed.add(id)
   const valley=a<rim.length||b<rim.length?[2,4,7,9,12].includes(Math.min(a,b)):false
   const [x,z]=points[a],[u,v]=points[b],lip=valley?.008:.022
   f.beam([x,y(x,z)+lip,z],[u,y(u,v)+lip,v],valley?.016:.052,valley?.089:.136,
    valley?flashing:tint(shake,.91),valley?M.METAL:M.ROOF)
  }
 }
 skirt(f,lips,()=>edge,.123,soffit)
 perimeter(f,lips,q=>{
  q.box(0,edge-.061,.024,q.len,.164,.051,gutter,M.PLANK,49)
  if(!l)return
  q.box(0,edge-.069,.092,q.len+.124,.089,.089,0xb5afa1,M.METAL,55)
  q.box(0,edge-.032,.139,q.len+.143,.022,.023,gutter,M.METAL,63)
  if(l===2){
   const n=Math.max(1,Math.round((q.len-.22)/1.23))
   for(let i=0;i<n;i++)q.box(q.len*((i+.5)/n-.5),edge-.081,.14,.029,.092,.012,0x7d796e,M.METAL,49)
  }
 })
 if(!l)return
 // The circular caps either side of the main ridge are visible from Forest.
 for(let [x,z,r] of [[16.47,4.19,.218],[16.59,8.69,.107],[15.67,15.21,.158],[12.65,13.28,.139],[18.67,16.36,.138]]){
  const h=4.567-pitch*Math.abs(x-15.78)
  f.pole(x,z,h-.194,.38,r*.736,0x6f6b63,M.METAL,r*.74,10)
  f.pole(x,z,h+.17,.061,r*1.04,0xb6b1a4,M.METAL,r*.903,12)
  f.pole(x,z,h+.222,.046,r*.911,0x9e9b92,M.METAL,r*.21,12)
 }
}

/** @param {Frame} f @param {Detail} l */
export function garageRoof(f,l){
 const e=2.462,cap=3.685,c=0x594d42,w=3.347,d=3.278,s=(cap-e)/d
 const p=[-w,d,w,d,w,-d,-w,-d],r=w-d
 for(const i of [-1,1]){
  facet(f,[-w,i*d,w,i*d,r,0,-r,0],(_,z)=>cap-z*i*s,c,M.SHAKE)
  facet(f,[w*i,-d,w*i,d,r*i,0],x=>e+(w-i*x)*s,c,M.SHAKE)
  if(l)for(const j of [-1,1])f.beam([i*w,e+.012,d*j],[i*r,cap+.012,0],.046,.112,flashing,M.ROOF)
 }
 f.box(0,e-.094,0,2*w,.06,2*d,soffit,M.PLANK,32)
 skirt(f,p,()=>e,.124,gutter)
 if(l)perimeter(f,p,q=>q.box(0,e-.073,.044,q.len+.09,.104,.093,gutter,M.METAL,55))
}
