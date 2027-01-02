// @ts-check
// The little hip over the garage breaks forward from the main ridge.
// Its right valley ends above the jamb beside the recessed entrance.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @typedef {(x:number,z:number)=>number} Height */
import {siding} from './calCollegeTimber.js'
import {M,tint} from './palette.js'
import {facet,square,skirt} from './willowApproachCraft.js'

const ash=0x837e71,gutter=0xb5a890,white=0xe7e0cf
const a=-4.449,b=4.385,x=-.186,z=.279,front=-5.401,end=-11.556,Z=-16.081
const low=2.499,high=3.973,H=high-low
const wing=7.526,reach=-1.399,cross=-4.097,tail=-7.145,tip=3.478
const joint=b-(tip-low)*(b-x)/H
/** @param {Frame} q @param {Detail} l */
export function lowHips(q,l){
 /** @type {Height} */
 const slope=(u,t)=>low+H*(z-t)/(z-front)
 /** @type {Height} */
 const left=u=>low+H*(u-a)/(x-a)
 /** @type {Height} */
 const right=u=>low+H*(b-u)/(b-x)
 /** @type {Height} */
 const back=(u,t)=>low+H*(t-Z)/(end-Z)
 /** @type {Height} */
 const out=(u,t)=>low+(tip-low)*(reach-t)/(reach-cross)
 /** @type {Height} */
 const rear=(u,t)=>low+(tip-low)*(t-tail)/(cross-tail)
 /** @type {(p:number[],h:Height)=>void} */
 const face=(p,h)=>facet(q,p,h,ash,M.ROOF,.109,white)
 const u=1.618,v=-1.182,w=-2.561,y=3.313,k=z-(y-low)*(z-front)/H
 face([a,z,u,z,v,w],(r,t)=>low+(y-low)*(z-t)/(z-w))
 face([a,z,v,w,v,k],r=>low+(y-low)*(r-a)/(v-a))
 face([u,z,v,w,v,k],r=>low+(y-low)*(u-r)/(u-v))
 face([a,z,v,k,u,z,b,z,x,front],slope)
 face([a,z,x,front,x,end,a,Z],left)
 face([b,z,x,front,x,end,b,Z,b,tail,joint,cross,b,reach],right)
 face([a,Z,x,end,b,Z],back)
 face([b,reach,joint,cross,wing,cross,wing,reach],out)
 face([wing,cross,joint,cross,b,tail,wing,tail],rear)
 // The lower garden extension continues beyond the sloping roof.
 const flat=[4.216,-6.604,7.393,-6.604,7.393,-9.66,4.216,-9.66]
 /** @type {Height} */
 const fall=(r,t)=>2.428+.016*(t+6.604)
 facet(q,flat,fall,0x80786e,M.ROOF,.095,white)
 skirt(q,flat,fall,.128,white,M.PLANK)
 for(const [r,s,t]of [[a,b,z],[a,b,Z],[b,wing,reach],[b,wing,tail]]){
  q.box((r+s)/2,low-.067,t,s-r+.079,.137,.081,gutter,M.PLANK)
  if(l)q.box((r+s)/2,low-.034,t+(t===z||t===reach?.054:-.054),s-r+.103,.078,.069,white,M.METAL)
 }
 for(const [r,s,t]of [[a,Z,z],[b,Z,tail],[b,reach,z]])q.box(r,low-.069,(t+s)/2,.084,.142,t-s+.066,gutter,M.PLANK)
 for(const t of [reach,tail])q.beam([wing,low-.062,t],[wing,tip-.058,cross],.084,.129,white,M.PLANK)
 // West-facing gable above the garden window.
 const faceEnd=q.sub(7.139,0,-Math.PI/2)
 siding(faceEnd,1.817,-cross,out(0,-1.817)-.073,tip-.072,2.408,0,white,M.CLAP)
 siding(faceEnd,-cross,-tail,tip-.072,low-.074,2.408,0,white,M.CLAP,1.817)
 q.box(4.025,2.174,-1.815,.76,4.037,.564,0x956049,M.BRICK,31)
 q.box(4.024,4.147,-1.814,.839,.127,.655,0x986450,M.BRICK,31)
 q.box(4.024,4.228,-1.814,.896,.052,.719,0xb79b80,M.CONCRETE,31)
 q.box(4.025,4.275,-1.814,.423,.103,.351,0x62554a,M.IRON,31)
 if(!l)return
 q.box(x,high+.019,(front+end)/2,.136,.069,front-end+.058,tint(ash,1.093),M.ROOF)
 q.box((joint+wing)/2,tip+.021,cross,wing-joint+.028,.071,.144,ash,M.ROOF)
 for(const side of [a,b])for(const t of [z,Z]){
  q.pipe([side,low+.014,t],[x,high+.021,t===z?front:end],.043,ash,M.ROOF,.064,7)
 }
 for(const r of [a,u])q.pipe([r,low+.024,z],[v,y+.029,w],.052,ash,M.ROOF,.061,7)
 for(const [r,t,h]of [[-2.697,-12.516,left(-2.697,-12.516)],[2.131,-8.814,right(2.131,-8.814)],[1.238,-10.68,right(1.238,-10.68)]]){
  facet(q,square(r,t,.412,.493),(s,k)=>(r<0?left:right)(s,k)+.015,0x6f716d,M.METAL)
  q.pole(r,t,h,.359,.069,0x696358,M.METAL)
  q.pole(r,t,h+.337,.066,.124,0x958f81,M.METAL,.081,9)
 }
}
