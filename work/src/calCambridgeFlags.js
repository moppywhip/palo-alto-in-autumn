// @ts-check
// 318 Cambridge. A bowed roof over the original hall and a lower
// equipment deck at the back. Distances from the left edge on Cambridge.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,rng,tint,cos,sin} from './palette.js'
import {entry,glazing} from './display.js'
import {site,solids,apron} from './calAshPlan.js'
import {units,service,downpipe} from './calAshMasonry.js'
import {sign} from './atlas.js'
import {agave} from './straps.js'

const west=153.33,front=-109.869,width=15.216,end=30.439,rise=18.631
const buff=0xe7dcc0,sill=0xedeae1,frame=0x222627,cap=0xb9ac94
const zinc=0xaca99f,plank=0xa77444,blue=0x18264c
const entryLevel=.154,head=3.083,bay=-.741,pots=[2.216,3.84,7.163,8.685,10.167]
const path=apron()
path.slab(west-.148,169.479,-108.906,-111.26,0xbfb5a4,M.CONCRETE,entryLevel)

/** @param {Frame} q @param {Detail} l */
function envelope(q,l){
 // Intersect the transverse and longitudinal sections. Unlike the
 // 240 Cambridge bow, the shoulders run on a diagonal in plan.
 const cross=[4.35,4.492,4.746,4.984,5.225,5.486,5.764,6.038,6.134,6.062,5.812,5.551,5.267,5.031,4.747,4.518,4.35]
 const long=[4.35,4.602,4.868,5.22,5.526,5.835,6.086,6.126,6.134,6.14,6.125,6.113,6.093,5.852,5.564,5.248,4.989,4.771,4.579,4.35]
 /** @param {number} i @param {number} j */
 const point=(i,j)=>q.p(i*width/(cross.length-1),Math.min(cross[i],long[j]),-j*rise/(long.length-1))
 for(let j=1;j<long.length;j++)for(let i=1;i<cross.length;i++){
  q.b.quad(point(i-1,j-1),point(i,j-1),point(i,j),point(i-1,j),0xc6c4b9,M.AGGREGATE)
 }
 q.box(width/2,2.038,-(end+rise)/2,width,4.148,end-rise,0xbcae93,M.STUCCO,14)
 q.flat(width/2,4.111,-(end+rise)/2,width,end-rise,0xb8b5ac,M.TIN)
 q.box(width/2,4.294,-rise,width-.024,.476,.171,buff,M.STUCCO)
 q.box(width/2,4.177,-end,width-.046,.261,.143,cap,M.STUCCO)
 for(const side of [-1,1]){
  const e=q.sub(side>0?width:0,-rise/2,-side*pi/2)
  e.front(0,2.187,-.008,rise,4.401,buff,M.STUCCO)
  e.box(0,4.415,-.069,rise-.042,.254,.125,buff,M.STUCCO,19)
  e.box(0,4.56,-.073,rise+.051,.052,.202,cap,M.METAL,31)
  q.box(width/2+side*(width/2-.07),4.198,-(end+rise)/2,.15,.238,end-rise,cap,M.METAL,29)
 }
 q.box(width/2,4.008,-.489,width,1.85,.978,buff,M.STUCCO,51)
 // The city roof outlines stop short. On the street the tan return
 // abuts 306, with only a dark expansion joint beside the white trim.
 q.box(15.741,2.45,-.316,1.059,4.942,1.29,buff,M.STUCCO,31)
 q.box(15.217,2.498,.329,.024,4.927,.029,0x716c63,M.IRON)
 q.box(15.72,4.945,.19,1.115,.045,.381,cap,M.METAL)
 q.front(13.527,2.988,.008,3.148,.014,0x9f9789,M.MATTE)
 q.box(width/2,4.946,-.138,width-.083,.047,.322,cap,M.METAL,31)
 units(q,l,4.117,[[6.131,-19.917,1.27,1.302,1.273],[11.08,-19.539,1.479,1.387,1.194],[10.551,-24.086,1.286,1.308,1.281]])
 const back=q.sub(width,-end,pi)
 service(back,l,2.147,.038,0x726e64)
 downpipe(back,l,9.205,4.267)
 if(l)for(const x of [4.157,5.668,8.493,10.761]){
  q.pole(x,-25.877,4.1,.336,.065,zinc,M.METAL,.062,8)
 }
}

/** @param {Frame} q @param {Detail} l */
function offices(q,l){
 // Through the two front windows. Interior furniture positions inferred.
 q.flat(6.032,.149,-5.664,11.77,10.044,0x786859,M.PLANK)
 q.box(6.042,3.96,-5.641,11.817,.079,9.827,0x9f8f7d,M.MATTE,32)
 q.front(6.05,2.061,-10.559,11.973,3.899,0x804937,M.BRICK)
 for(const s of [-1,1])q.sub(6.028+s*5.782,-5.553,s*pi/2).front(0,2.051,0,10.038,3.932,0x784938,M.BRICK)
 if(!l)return
 for(let i=0;i<3;i++){
  const z=-1.718-i*3.543
  q.box(6.066,3.779,z,11.818,.327,.231,plank,M.PLANK)
  for(let x of [2.163,5.937,9.711]){
   q.pole(x,z,2.922,.788,.013,frame,M.METAL)
   q.pole(x,z,2.837,.112,.148,frame,M.METAL,.056,9)
   q.pole(x,z,2.829,.013,.123,0xffddae,M.GLOW,.122,9)
  }
 }
 for(const [x,z] of [[2.249,-4.381],[8.796,-4.971],[6.128,-8.755]]){
  q.box(x,.926,z,3.501,.077,1.173,0xc1a381,M.PLANK)
  for(const s of [-1,1]){
   q.box(x+s*1.539,.534,z,.092,.804,1.084,frame,M.METAL)
   if(l===2){
    const t=q.sub(x+s*.771,z,s*.226)
    t.box(0,1.238,.012,.062,.591,.054,zinc,M.METAL)
    t.box(0,1.37,.04,.624,.375,.043,frame,M.METAL)
    t.front(0,1.37,.064,.612,.331,0x333f47,M.MATTE)
    t.box(.094,.912,-.747,.557,.618,.119,0x485058,M.FABRIC)
   }
  }
 }
}
/** @param {Frame} q @param {number} y @param {number} z @param {number} span @param {number} color */
function eight(q,y,z,span,color){
 // Interlocking chamfered lobes on the canvas and the door decal.
 for(const side of [-1,1])for(let k=0;k<6;k++){
  /** @param {number} n @param {number} r */
  const p=(n,r)=>{
   const a=n*pi/3
   return q.p(cos(a)*span*r,y+span*(side*.866025404+sin(a)*r),z)
  }
  q.b.quad(p(k,1),p(k+1,1),p(k+1,.636),p(k,.636),color,M.MATTE)
 }
}
/** @param {Frame} q @param {Detail} l @param {number} x */
function blade(q,l,x){
 const t=q.sub(x,.526,pi/2)
 t.box(0,3.347,0,.792,1.231,.031,0xf7f6ec,M.FABRIC)
 for(const a of [-1,1]){
  const y=3.347+a*.625
  t.box(-.482,y,0,.103,.142,.153,frame,M.METAL)
  t.pipe([-.481,y,0],[.425,y,0],.015,frame,M.METAL)
  if(l)eight(t.sub(0,0,a===1?0:pi),3.346,.024,.168,blue)
 }
}
/** @param {Frame} q @param {Detail} l */
function planters(q,l){
 const r=rng(318)
 for(const x of pots){
  const t=q.sub(x,-.282)
  t.box(0,.417,0,.657,.502,.598,0x403d39,M.MATTE,31)
  if(!l)continue
  t.flat(0,.67,0,.592,.524,0x645443,M.SOIL)
  agave(t,l,0,.672,.023,.379,x<2.5?0xa18a41:0x75864b,r)
  if(l===2)for(let i=0;i<15;i++){
   const a=pi*2*(i+r()*.227)/15
   t.ball(cos(a)*.238,.674,sin(a)*.218,.034,tint(0xb1a792,r.b(.72,1.089)),M.STONE,.022,.026,5)
  }
 }
}

/** @param {Frame} q @param {Detail} l */
function openings(q,l){
 for(const [a,b,h]of [[0,.311,head],[5.673,6.112,head],[11.826,13.36,head],[15.005,width,head]]){
  q.box((a+b)*.5,h*.5,-.438,b-a,h,.876,buff,M.STUCCO,13)
 }
 for(const [a,b,n]of [[.343,4.352,2],[6.15,11.792,3]]){
  const x=(a+b)/2
  q.box(x,.458,bay,b-a+.069,.788,.187,sill,M.STUCCO,31)
  glazing(q,x,b-a,.875,3.017,n,frame,l,bay,0,.067,.786)
 }
 entry(q,5.03,bay-.042,1.159,2.998,frame,l,318,false,2.319,.162)
 q.box(4.419,1.598,bay+.033,.109,2.928,.092,frame,M.METAL)
 q.box(6.092,3.042,bay-.076,11.592,.091,.218,frame,M.METAL,31)
 // Behind the last pier, the narrow utility entrance has a solid leaf.
 const x=14.182
 q.box(x,2.752,-.359,1.645,.662,.702,buff,M.STUCCO,33)
 q.front(x,1.253,-.676,1.672,2.372,buff,M.STUCCO)
 service(q,l,14.394,-.622,0x444142,1.02,2.215)
 for(const u of [.16,5.916,12.136])blade(q,l,u)
 if(!l)return
 const v=q.sub(5.031,bay-.042)
 eight(v,1.734,.034,.066,sill)
 v.front(0,1.568,.036,.464,.083,0x9a9691,M.MATTE)
 q.box(5.589,1.449,-.386,.121,.231,.176,0x515155,M.METAL)
 q.box(14.421,1.633,-.554,.348,.157,.016,sill,M.MATTE)
 for(const y of [1.617,1.679])q.front(14.421,y,-.543,.296,.016,0x747a79,M.MATTE)
 for(const [y,r,c] of [[.923,.081,0x933624],[2.658,.084,0xe4ddc9]]){
  q.pipe([12.457,y,-.018],[12.457,y,.087],r*1.161,c,M.METAL,r,10)
  q.disk(12.457,y,.093,r*.797,r*.797,tint(c,1.132),M.METAL,9)
 }
 q.box(14.794,3.056,.059,.311,.271,.157,sill,M.METAL)
 q.front(14.794,2.965,.143,.246,.046,frame,M.IRON)
}
/** @param {Frame} p @param {Detail} l */
function paving(p,l){
 const h=p.sub(164.212,-107.451,-.42)
 h.pole(0,0,.14,2.459,.029,zinc,M.METAL,.025,7)
 h.box(0,2.393,.046,.331,.46,.025,0xf6b134,M.METAL,31)
 if(!l)return
 sign(h,0,2.531,.061,.209,.071,'NO',frame)
 sign(h,0,2.437,.062,.308,.066,'PARKING',frame)
 sign(h,0,2.292,.062,.302,.071,'LOADING',frame)
 for(const [x,z,w,d]of [[155.182,-108.048,2.523,1.021],[155.317,-109.201,1.753,.64]]){
  const y=z< -108.906?.159:.144
  p.flat(x,y,z,w,d,0x6b6d66,M.IRON)
  for(const s of [-1,1]){
   p.flat(x+s*w*.25,y+.005,z,w*.5-.029,d-.041,z< -108.906?0xb7ad92:0x909594,M.METAL)
   p.flat(x+s*.085,y+.009,z-d*.358,.079,.021,frame,M.MATTE)
  }
 }
 for(const x of [153.845,156.568,158.342,160.689,162.452,165.658,167.891])
  p.flat(x,.159,-109.601,.013,1.318,0x867d6e,M.MATTE)
}
export const flags=site(44732,(p,l)=>{
 const q=p.sub(west,front)
 envelope(q,l)
 offices(q,l)
 openings(q,l)
 planters(q,l)
 paving(p,l)
},(p,g)=>{
 const q=p.sub(west,front)
 solids(g,q,[[0,.311,0,-end],[.311,5.673,bay+.063,-end],[5.673,6.112,0,-end],
  [6.112,11.826,bay+.079,-end],[11.826,13.36,0,-end],[13.36,15.005,-.556,-end],[15.005,width,0,-end],[width,16.265,.338,-.972]])
 for(const x of pots)g.rect(q,x,-.282,.657,.598,.009)
 g.post(p,164.212,-107.451,.062)
},path)
