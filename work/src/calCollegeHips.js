// @ts-check
// 299–303. The front and rear hips are different sizes. Both extend
// over the parking court and intersect the long ridge at a valley.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,tint} from './palette.js'
import {facet,span} from './willowApproachCraft.js'

const roof=0x8c8170,trim=0xded3bc,boards=0xbaa788,metal=0x989180
const east=-6.244,west=6.273,middle=-3.267
const front=.476,back=-32.405,a=4.743,b=4.131
const radius=(west-middle)/2,ridge=middle+radius,base=5.504,slope=.285
/** @param {Frame} q @param {Detail} l */
export function threeHips(q,l){
 const v=front-a,w=back+b,F=front-radius,B=back+radius
 // Cut every panel at its own hip or valley. There is no second
 // eave, downpipe or hidden roof plane across the valley opening.
 facet(q,[west,front,west,back,ridge,B,ridge,F],x=>base+(west-x)*slope,roof,M.ROOF,.115,boards)
 facet(q,[middle,v-a,middle+a,v,ridge,F,ridge,B,middle+b,w,middle,w+b],
  x=>base+(x-middle)*slope,roof,M.ROOF,.115,boards)
 for(const [outer,inner,d,z,s,t]of [[front,v-a,a,v,1,F],[back,w+b,b,w,-1,B]]){
  const u=east+d,X=middle+d
  facet(q,[east,outer,west,outer,ridge,t,X,z,u,z],(x,p)=>base+s*(outer-p)*slope,roof,M.ROOF,.115,boards)
  facet(q,[east,inner,middle,inner,X,z,u,z],(x,p)=>base+s*(p-inner)*slope,roof,M.ROOF,.115,boards)
  facet(q,[east,outer,east,inner,u,z],x=>base+(x-east)*slope,roof,M.ROOF,.115,boards)
  if(!l)continue
  const h=base+slope*d+.018
  for(const r of [outer,inner])q.pipe([east,base+.007,r],[u,h,z],.048,tint(roof,1.06),M.ROOF,.049,7)
  q.pipe([west,base+.017,outer],[ridge,base+radius*slope+.014,t],.05,roof,M.ROOF,.055,7)
  q.pipe([middle,base+.012,inner],[X,h,z],.05,metal,M.METAL,.048,7)
  q.pipe([u,h,z],[X,h,z],.064,tint(roof,1.09),M.ROOF,.062,7,false)
 }
 const rim=[[east,front],[west,front],[west,back],[east,back],[east,w+b],[middle,w+b],
  [middle,v-a],[east,v-a]]
 for(let i=0;i<rim.length;i++){
  const [x,z]=rim[i],[X,Z]=rim[(i+1)%rim.length]
  const e=span(q,x,z,X,Z)
  e.box(0,base-.081,0,e.len+(i%2?.088:-.088),.186,.087,trim,M.PLANK)
  if(l){
   e.box(0,base-.146,.051,e.len-.298,.076,.087,tint(trim,.921),M.METAL,31)
   const k=Math.floor((e.len-1.014)/.603)
   for(let j=0;j<k;j++){
    e.box(((j+.5)/k-.5)*(e.len-1.014),base-.209,-.338,.053,.157,.617,trim,M.PLANK)
   }
  }
 }
 if(!l)return
 q.box(ridge,base+slope*radius+.031,(B+F)/2,.136,.071,F-B+.085,0xa19582,M.ROOF)
 for(const [x,z]of [[-2.177,-3.867],[2.722,-3.162],[1.045,-5.624],[2.654,-9.528],[-.427,-12.304],
  [-.264,-16.331],[.771,-19.38],[.648,-24.487],[-1.781,-27.091]]){
  const h=base+slope*(radius-Math.abs(x-ridge))
  q.pole(x,z,h-.24,.775,.074,metal,M.METAL,.075,9)
  q.pole(x,z,h+.531,.056,.114,0xc6beae,M.METAL,.104,9)
 }
}
