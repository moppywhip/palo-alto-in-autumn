// Service court between PIP and the College Avenue parking bays.
// The outside fire stair and refuse enclosure have a common landing
// beside the striped access aisle. The stair is private.
import {pi,M,rng} from './palette.js'
import {sign} from './atlas.js'
import {planting} from './willowApproachCraft.js'
import {bollard} from './calAshPlan.js'
import {pane,service} from './calAshMasonry.js'
import {ivy} from './calYaleEastCourt.js'
import {lot,row,access} from './calYaleLots.js'

const silver=0xc1bfb4,metal=0x7c827c,green=0x405848,warm=0xceb993
const blue=0x2a5898,cream=0xe4d9c0,iron=0x414040
const cars=lot(
 row(-134.716,-157.461,0,2.457,pi-.013,[[3,11]],4.882,false),
 row(-129.235,-160.066,0,2.573,pi-.016,[[11,6]],4.85,false))
export const courtCars=cars.add
export function courtPaving(p,f){
 p.put(f,[-148.311,-165.828,-148.629,-161.511,-138.54,-162.43,-139.147,-154.924,
   -128.173,-154.965,-124.928,-166.912],.144,0xafa089,M.CONCRETE)
 p.slab(-138.846,-131.874,-165.771,-155.171,0x978671,M.BRICKWALK,.146)
 p.slab(-138.614,-137.591,-163.542,-154.986,0x715436,M.SOIL,.192)
}
function bin(q,l,w,h,c){
 q.box(0,h*.481,0,w,h*.886,.816,c,M.METAL,15)
 q.box(0,h*.941,0,w+.059,.089,.906,iron,M.MATTE,31)
 for(let s of [-1,1])q.box(s*(w*.5-.067),.057,.245,.091,.133,.109,iron,M.MATTE,15)
 if(!l)return
 q.box(0,h*.581,.414,w*.468,.116,.027,silver,M.METAL,29)
 q.box(0,h*.584,.435,w*.329,.036,.015,green,M.METAL,13)
 q.box(0,h*.882,.44,w*.653,.036,.073,iron,M.METAL)
 for(let i=0;i<5;i++)q.box((i-2)*w*.187,h,.018,.046,.057,.722,0x494c48,M.MATTE,31)
}
function screen(q,l){
 const w=5.843
 q.box(0,2.881,-1.001,w+.156,.167,2.349,metal,M.METAL)
 q.box(0,1.531,-1.943,w,2.782,.163,cream,M.STUCCO,15)
 q.box(-2.852,1.489,-.926,.136,2.721,1.917,cream,M.STUCCO,15)
 for(let s of [-1,1])q.box(s*2.865,1.424,.021,.1,2.577,.101,metal,M.METAL,15)
 for(let x of [-2.193,-.806]){
  q.box(x,1.473,.039,1.347,2.423,.039,metal,M.FENCE,3)
  for(let d of [-1,1]){
   q.box(x+d*.676,1.471,.061,.057,2.496,.091,silver,M.METAL,15)
   q.box(x,1.472+1.224*d,.062,1.327,.055,.093,silver,M.METAL)
  }
 }
 q.box(0,2.769,.054,w,.077,.117,silver,M.METAL)
 bin(q.sub(.652,-.911,0,.146),l,.781,1.087,green)
 bin(q.sub(1.593,-.99,.089,.146),l,.814,1.117,0x325c96)
 bin(q.sub(2.357,-.973,-.034,.146),l,.624,.989,metal)
 if(l)ivy(q.sub(1.631,.167),1.399,1.712,2.994,l,rng(2215),true)
}
function flight(q,l,n,height,rise){
 const d=.274,y=i=>height+rise*i,p=i=>i*d
 for(let i=0;i<n;i++)q.box(p(i+.5),y(i+.5),0,d+.003,rise,1.118,0xb5afa5,M.CONCRETE,31)
 for(let s of [-1,1]){
  const z=.533*s
  q.beam([0,height+.024,z],[p(n),y(n),z],.167,.071,silver,M.METAL)
  for(let h of l?[.251,.386,.536,.671,.819,1.008]:[.34,1.008])
   q.pipe([0,height+h,z],[p(n),y(n)+h,z],h>1?.031:.016,silver,M.METAL,.022,5)
  for(let i=0;i<=n;i+=4)q.pole(p(i),z,y(i),1.03,.034,metal,M.METAL,.034,6)
 }
}
function stair(f,l){
 const h=.173,base=.152,landing=base+h*6,top=landing+h*17
 const u=-132.943,v=-164.494
 flight(f.sub(u,v+2.216,-pi/2),l,6,base,h)
 f.box(u,landing-.103,v,1.139,.205,1.193,silver,M.CONCRETE)
 flight(f.sub(u-.558,v,pi),l,17,landing,h)
 f.box(-138.486,top-.085,v,.711,.184,1.377,silver,M.CONCRETE)
 service(f.sub(-138.612,v,-pi/2,top-.1),l,0,.041,0x89745b,1.132,2.117)
 f.box(-138.813,3.263,v,.537,6.286,1.613,warm,M.STUCCO,15)
 for(let x of [-138.163,-136.229,-134.283,-132.519]){
  const H=landing+Math.max(0,-x+u-.547)*h/.274
  f.pole(x,v+.499,.11,H-.139,.067,metal,M.METAL,.067,6)
 }
 f.box(-135.431,1.409,v+.047,3.995,2.571,.091,iron,M.FENCE,3)
 for(let y of [.193,2.701])f.box(-135.429,y,v+.049,3.93,.079,.103,metal,M.METAL)
 f.box(-132.469,landing+.51,v,.059,.983,.061,silver,M.METAL)
}
export function officeCourt(f,q,l,g){
 if(g){
  g.rect(f,-129.201,-165.018,5.996,2.247,.041)
  g.rect(f,-132.939,-163.675,1.159,2.815,.041)
  g.rect(f,-135.828,-164.513,5.065,1.091,.045)
  g.rect(f,-138.118,-159.188,.968,8.601,.044)
  bollard(g,f,-137.616,-160.23,.054)
  cars.block(g)
  return
 }
 const r=rng(2221)
 for(let [y,h]of [[1.972,2.031],[6.372,2.058]])
  pane(q,l,.071,y,.064,4.817,h,silver,0x475359,3,5)
 q.box(0,5.793,.021,q.len,4.213,.089,warm,M.STUCCO,13)
 q.box(0,8.657,-.057,q.len+.119,.974,.437,warm,M.STUCCO,61)
 q.box(0,9.153,-.054,q.len+.154,.066,.523,metal,M.METAL,29)
 ivy(q.sub(-4.354,.124),1.993,.289,3.841,l,r)
 ivy(q.sub(2.649,.122),1.137,.34,4.133,l,r)
 planting(f,l,-137.952,-162.589,-137.969,-155.624,17,.323,.599,0x77502e,774,0,.194)
 stair(f,l)
 screen(f.sub(-129.202,-164.126),l)
 if(!l)return
 for(let x of [-4.114,3.794]){
  q.box(x,7.912,.211,.416,.174,.306,silver,M.METAL)
  q.box(x,7.821,.223,.267,.037,.202,0xffefd1,M.GLOW,47)
 }
 for(let [v,x,len]of [[-155.994,-132.573,7.461],[-158.671,-131.766,8.989],[-161.317,-129.296,5.431],[-163.806,-129.31,5.356]])
  f.flat(x,.155,v,len,.078,v< -160?blue:cream,M.WHITELINE)
 for(let i=0;i<6;i++)f.flat(-131.773+i*.967,.153,-162.537,.085,2.496,blue,M.WHITELINE)
 access(f.sub(-126.596,-160.111,pi))
 f.pole(-137.616,-160.23,.182,2.429,.031,silver,M.METAL)
 const a=f.sub(-137.616,-160.23,-pi/2)
 a.box(0,2.161,.047,.434,.63,.041,blue,M.METAL)
 a.disk(0,2.318,.072,.074,.074,cream,M.MATTE,9)
 sign(a,0,2.184,.084,.384,.071,'PARKING',cream)
 sign(a,0,2.079,.082,.347,.078,'ONLY',cream)
}
function pallet(q,l){
 for(let x of [-.424,.429])q.beam([x,.171,.658],[x,1.324,.094],.088,.131,0x906b46,M.PLANK)
 for(let i=0;i<7;i++){
  const v=i/6
  q.box(0,.224+1.091*v,.729-.537*v,1.097,.117,.061,0xc09767,M.PLANK)
 }
}
export function loading(f,q,l,g){
 if(g){
  g.rect(q,.219,.811,4.086,1.472,.048)
  g.rect(q,3.021,.408,1.927,.781,.047)
  return
 }
 service(q,l,3.876,.04,0x444257,1.081,2.29)
 q.front(3.876,1.314,.139,1.002,2.197,0xba6f37,M.MATTE)
 q.front(3.876,1.721,.144,1.002,1.283,0x2c365c,M.MATTE)
 q.box(3.871,2.797,.23,.277,.196,.278,iron,M.METAL)
 q.box(3.872,2.687,.281,.209,.049,.249,cream,M.GLOW)
 q.box(1.737,4.956,-.088,6.316,.852,.443,silver,M.METAL,31)
 for(let i=0;i<4;i++)q.box(1.738,4.704+i*.172,.176,6.217,.071,.173,metal,M.METAL,61)
 bin(q.sub(-.393,.982,0,.147),l,1.959,1.054,green)
 bin(q.sub(.983,.799,-.033,.149),l,.619,.995,iron)
 bin(q.sub(-1.697,.875,.041,.149),l,.598,1.077,0x235b91)
 if(!l)return
 sign(q,3.889,1.864,.16,.925,.558,'PIP',cream,'Sans',840,0)
 sign(q,3.881,1.454,.165,.851,.126,'PRINTING',silver,'Sans',702,2)
 pallet(q.sub(1.881,0))
 pallet(q.sub(2.836,-.039,-.071))
 for(let x of [-2.579,.486]){
  q.box(x,2.385,.062,.407,.632,.086,cream,M.METAL)
  sign(q,x,2.51,.119,.371,.064,'PRIVATE',iron)
  sign(q,x,2.386,.12,.354,.073,'PARKING',iron)
 }
}
