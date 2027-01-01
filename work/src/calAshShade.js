// @ts-check
/** @import {Detail, Placement, Point} from '../types/geometry.js' */
/** @import {PatioGround} from '../types/patios.js' */
/** @import {Frame} from './mesh.js' */
// The breakfast patios have fabric stretched over tubular ridge frames.
// The paired folding shelters at Jin Sho have separate pyramidal tops.
import {M,pi,tint,sin} from './palette.js'
import {requireMesh} from './mesh.js'
import {strand} from './props.js'
import {deck} from './calAshPlan.js'

const alloy=0xa5a6a1,collar=0x484944,rope=0xc1b89f
/** @typedef {{x:number,z:number,width:number,depth:number,height:number,
 * rise:number,cloth:number,poles:number,bays:number,folding?:boolean}} Cover */

/** @type {Cover} */
export const bistroRoof={x:-27.649,z:4.553,width:7.534,depth:5.299,
 height:2.526,rise:.651,cloth:0xeae3d5,poles:0x396450,bays:2}
/** @type {Cover} */
export const cafeRoof={x:-15.84,z:4.504,width:11.879,depth:5.671,
 height:2.674,rise:.638,cloth:0xe8e4da,poles:0x47695b,bays:3}
/** @type {Cover} */
export const sushiRoof={x:-103.268,z:-6.924,width:9.583,depth:4.898,
 height:2.435,rise:.791,cloth:0x626e96,poles:0xa5a8a5,bays:2,folding:true}

/** @param {Frame} f @param {Detail} l @param {number} h @param {number} color */
function leg(f,l,h,color){
 f.box(0,.09,0,.229,.18,.226,0x747268,M.CONCRETE,31)
 f.pole(0,0,.177,h-.185,.031,color,M.METAL,.031,l===2?7:4,false)
 if(l===2){
  for(const y of [.196,1.177,h-.173]){
   f.pole(0,0,y,.051,.041,collar,M.METAL,.043,6,'end')
   f.box(.041,y+.028,0,.034,.022,.018,alloy,M.METAL)
  }
  f.pipe([-.065,.103,.053],[-.033,1.384,.011],.007,rope,M.FABRIC,.006,4,false)
 }
}

/** @param {Frame} f @param {Detail} l @param {Cover} c @param {number} w */
function panel(f,l,c,w){
 const r=c.depth*.5,h=c.height,H=h+c.rise,b=f.b
 // The bottom hem is cut straight. A little slack between hoops
 // catches the sun in broad folds without a second coplanar layer.
 for(let side of [0,pi]){
  const q=f.sub(0,0,side),a=q.p(-w,h,r),d=q.p(w,h,r)
  if(c.folding){
   b.tri(a,d,q.p(0,H,0),c.cloth,M.FABRIC)
   b.tri(d,q.p(w,h,-r),q.p(0,H,0),tint(c.cloth,.938),M.FABRIC)
   if(l){
    for(const s of [-1,1])q.pipe([s*(w-.054),h-.06,r-.056],[0,H-.059,0],
     .019,alloy,M.METAL,.018,5,false)
    // Folding X linkage just behind the sewn band along the eave.
    for(let i=0;i<4;i++){
     const x=(i/2-1)*(w-.048),X=x+(w-.048)/2
     for(const s of [-1,1])q.beam([x,h-.132+s*.083,r-.086],[X,h-.132-s*.083,r-.086],
      .021,.016,alloy,M.METAL)
    }
   }
  }else{
   const steps=l===2?12:l?4:1
   /** @param {number} i @param {number} t @returns {Point} */
   const cloth=(i,t)=>{
    const slack=sin(pi*i/steps)*(.033+.018*sin(pi*t))
    return q.p(w*(2*i/steps-1),h+t*c.rise-slack,r*(1-t))
   }
   for(let i=0;i<steps;i++){
    const edge=cloth(i,0),next=cloth(i+1,0)
    b.quad(edge,next,cloth(i+1,1),cloth(i,1),tint(c.cloth,1-.011*(i%3)),M.FABRIC)
   }
  }
  q.box(0,h-.077,r,w*2,.165,.018,tint(c.cloth,.935),M.FABRIC)
  if(l){
   q.box(0,h-.157,r,.01+2*w,.017,.027,tint(c.cloth,.772),M.FABRIC,31)
   q.pipe([-w,h-.068,r-.042],[w,h-.068,r-.042],.025,alloy,M.METAL,.025,5,false)
  }
 }
}

/** @param {Placement} f @param {Detail} l @param {PatioGround|null|undefined} g @param {Cover} c */
export function shelter(f,l,g,c){
 const p=f.sub(c.x,c.z,0,deck),w=c.width/2,d=c.depth/2,h=c.height,H=h+c.rise
 const dx=c.width/c.bays
 for(let i=0;i<=c.bays;i++){
  const x=(i/c.bays-.5)*(c.width-.146)
  for(const s of [-1,1]){
   const post=p.sub(x,s*(d-.075))
   if(g)g.post(post,0,0,.131)
   else{requireMesh(post);leg(post,l,h,c.poles)}
  }
  if(g)continue
  requireMesh(p)
  if(!c.folding){
   const rib=p.sub(x,0)
   for(const s of [-1,1]){
    rib.pipe([0,h-.064,s*(d-.073)],[0,H-.065,0],.029,alloy,M.METAL,.029,6,false)
    if(l===2)rib.pipe([0,h-.424,s*(d-.073)],[0,h+.068,s*(d-.685)],
     .016,alloy,M.METAL,.016,5,false)
   }
  }
  if(i<c.bays)panel(p.sub(-w+dx*(i+.5),0),l,c,dx/2)
 }
 if(g)return
 requireMesh(p)
 for(const s of [-1,1]){
  const end=p.sub(s*w,0,s>0?-pi/2:pi/2)
  if(!c.folding)end.b.tri(end.p(-d,h,0),end.p(d,h,0),end.p(0,H,0),tint(c.cloth,.866),M.FABRIC)
  end.box(0,h-.079,0,c.depth-.026,.167,.022,tint(c.cloth,.886),M.FABRIC)
  if(l)end.box(0,h-.109,-.046,c.depth-.092,.042,.038,alloy,M.METAL)
 }
 if(!c.folding){
  p.pipe([-w,H-.064,0],[w,H-.064,0],.03,alloy,M.METAL,.03,6,false)
  if(l)for(const s of [-1,1])strand(p.sub(0,s*d*.537),c.width-.17,l,.241,h+.115)
 }
}
