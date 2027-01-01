// @ts-check
// The street doors, through lobby and open, planted square under the
// hole in the roof at 350. The garden is seen through two sets of glass.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Span} from '../types/geometry.js' */
import {M,pi,rng,cos,sin,tint} from './palette.js'
import {glazing,entry} from './display.js'
import {span} from './willowApproachCraft.js'
import {bush} from './garden.js'
import {sign} from './atlas.js'
import {agave} from './straps.js'
import {strip,frame,green,datum} from './calCambridgeMasonry.js'

export const court=[134.693,-119.273,140.824,-125.365]
export const lobbyZ=-111.127,mid=137.852
const travertine=0xb9ac94,cream=0xd3cbb7,fern=0x527136,soil=0x654837

/** @param {Frame} f @param {Detail} l @param {boolean} high */
function tub(f,l,high){
 const r=rng(high?315:218)
 const h=high?.538:.294,radius=high?.347:.586
 f.pole(0,0,.16,h,radius*.792,cream,M.CONCRETE,radius,l?19:10)
 f.pole(0,0,h+.128,.084,radius+.018,0xc7bda7,M.CONCRETE,radius+.005,l?19:10)
 f.pole(0,0,h+.206,.014,radius-.043,soil,M.SOIL,radius-.043,13)
 if(!l)return
 if(high){
  for(const [x,z,y]of [[-.121,.046,1.732],[.097,-.091,2.118],[.144,.108,1.301]]){
   f.pipe([0,.698,0],[x,y,z],.034,0x74634b,M.BARK,.024,7)
   agave(f,l,x,y,z,.413,r.pick([0x496730,0x6c854d,0x75894c]),r)
  }
  bush(f,0,.68,0,.33,.41,fern,r,l)
 }else for(let i=0;i<7;i++){
  const a=i*pi/3,d=i===6?0:.356
  bush(f,cos(a)*d,.465,sin(a)*d,.275,i===6?.691:.476,tint(fern,r.b(.79,1.086)),r,l,i%2?0:0xdccc9c)
 }
}
/** @param {Frame} f @param {Detail} l */
function tree(f,l){
 const r=rng(350)
 f.pole(0,0,.179,.446,1.752,travertine,M.STONE,1.737,13)
 f.pole(0,0,.618,.016,1.586,soil,M.SOIL,1.574,13)
 f.pipe([.186,.61,.195],[-.16,3.844,-.092],.179,0x6d5640,M.BARK,.121,8)
 f.pipe([-.16,3.837,-.092],[.371,8.064,.219],.127,0x614c39,M.BARK,.056,8)
 for(let i=0;i<12;i++){
  const a=i*2.39996,d=r.b(.96,1.559)*(1-.39*i/12)
  const x=d*cos(a),z=d*sin(a),y=3.751+.394*i
  f.pipe([.029,y-1.292,0],[x,y,z],.074,0x745b42,M.BARK,.028,6)
  bush(f,x,y-.45,z,1.195,1.904,tint(0x56743c,r.b(.876,1.136)),r,l)
 }
 if(l)for(let i=0;i<7;i++)agave(f,l,1.219*cos(i*.898),.623,1.219*sin(i*.898),.511,fern,r)
}
/** @param {Frame} f @param {Detail} l */
export function atrium(f,l){
 const [a,z,b,v]=court
 f.flat((a+b)/2,.165,(z+v)/2,b-a+.317,z-v+.217,0xa59780,M.STONE)
 const sides=[span(f,a,z,b,z),span(f,b,z,b,v),span(f,b,v,a,v),span(f,a,v,a,z)]
 for(const [j,t]of sides.entries()){
  const q=t.sub(0,0,pi)
  for(let k=0;k<3;k++){
   const y=datum[k]+.125,top=datum[k+1]-.41
   glazing(q,0,t.len-.118,y,top,4,frame,l,-.047,top-.409,.049,.511)
   if(j||k)q.front(0,(y+top)/2,-.196,t.len+.387,top-y+.024,k?0x375760:0x51665c,M.MATTE)
   q.box(0,top+.256,-.036,t.len+.018,.548,.165,0x423c38,M.METAL,3)
  }
  q.box(-t.len/2+.082,5.422,-.014,.182,10.472,.188,frame,M.METAL,15)
 }
 tree(f.sub(138.333,-122.409),l)
 for(const [x,u] of [[135.441,-124.482],[140.109,-124.508],[135.616,-120.271]])tub(f.sub(x,u),l,false)
}
/** @param {Span} p @param {Detail} l @param {number} n @param {boolean} [main] */
export function curtain(p,l,n,main=false){
 for(let i=main?1:0;i<3;i++){
  const b=i===0?.169:datum[i]-.129,t=datum[i+1]-.342
  glazing(p,0,p.len-.047,b,t,n,frame,l,-.114,t-.597,.046,.704)
  p.front(0,(b+t)/2,-.207,p.len+.06,t-b+.072,green,M.MATTE)
  p.box(0,t+.141,-.049,p.len,.297,.166,i===1?0x3a3531:strip,M.METAL,19)
 }
}
/** @param {Frame} f @param {Detail} l */
export function lobby(f,l){
 const main=span(f,135.182,lobbyZ,140.522,lobbyZ)
 const p=f.sub(mid,lobbyZ)
 const w=2.024,h=2.912,bar=2.333
 curtain(main,l,5,true)
 for(let s of [-1,1]){
  const q=p.sub(s*1.827,0)
  glazing(q,0,1.552,.197,h-.018,2,frame,l,-.125,bar,.05,.527)
  q.front(0,2.62,-.206,1.597,.562,0x83a79d,M.MATTE)
  const side=p.sub(s*2.619,-4.187,s*pi/2)
  side.front(0,1.791,-.051,8.344,3.209,0xbfae95,M.STONE)
  if(l)for(let j=0;j<6;j++)side.box((j-2.5)*1.343,1.687,.016,.043,3.189,.064,0x89613f,M.PLANK)
 }
 p.flat(0,.167,-4.12,5.492,8.272,travertine,M.STONE)
 p.box(0,3.121,-4.026,5.48,.241,8.087,cream,M.STUCCO,32)
 p.front(0,2.635,-.158,2.018,.598,0x82a195,M.MATTE)
 entry(p,0,-.104,w,h,frame,l,null,true,bar,.179,true)
 p.box(0,3.129,-.041,5.352,.404,.241,strip,M.METAL,51)
 sign(p,-.109,3.142,.094,.642,.205,'350',0x362e27,'Sans',730,6)
 for(let a of [-2.317,2.194])tub(p.sub(a,a>0?.672:.52),l,a<0)
 if(l){
  for(let x of [-1.541,1.541])for(let t of [-1.695,-4.503,-7.171]){
   p.pole(x,t,2.989,.027,.134,0xf9e2b6,M.GLOW,.146,10)
  }
  p.box(-1.936,.718,-3.117,1.108,1.115,2.291,0x76533a,M.PLANK,31)
  p.box(-1.948,1.298,-3.091,1.175,.077,2.372,cream,M.STONE)
  p.box(-1.323,1.393,-.047,.123,.17,.111,0x62584c,M.METAL)
 }
}
