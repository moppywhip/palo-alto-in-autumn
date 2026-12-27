import {Frame} from './mesh.js'
import {pi,round,rng,M} from './palette.js'
import {iron,silver,pane,door,shade} from './millwork.js'
import {glass,tracklights,counter,tablet} from './display.js'
import {chair} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {redTile,lantern} from './laneDetails.js'

import {display} from './laneGlass.js'

// 541–543 Cowper. The north and south banks step out in front of the
// glass lobby. Three blue shades share a head at the eaves.
const face=522.761,center=92.078,north=79.102,south=106.437,
 width=17.504,pitch=width/3,west=pi/2,east=-pi/2,ext=553.798,
 sand=0xe8d9bf,cream=0xf0e8d8,base=0xc5a57d,
 tile=0xa45435,oakTrim=0x73513e,alum=0x383d3f,deep=0x263e5b,blue=0x25538a,desk=0xbb966c
function shadePost(q,l){
 q.box(0,1.784,0,.083,3.421,.089,deep,M.METAL)
 q.box(0,.225,0,.139,.183,.146,iron,M.METAL)
 q.box(0,3.394,-.695,.077,.091,1.533,deep,M.METAL)
 if(l){
  q.beam([0,3.413,0],[0,4.226,-1.384],.061,.044,alum,M.METAL)
  q.beam([0,2.899,0],[0,3.384,-.627],.052,.032,alum,M.METAL)
  for(let y of [.21,.254])q.disk(0,y,.083,.014,.014,silver,M.CHROME,7)
 }
}
function tables(q,l){
 for(let row of [-4.734,-1.827]){
  let v=q.sub(0,row)
  v.box(0,.856,0,3.537,.074,1.127,desk,M.PLANK)
  for(let s of [-1,1]){
   v.box(s*1.444,.511,0,.099,.681,.927,alum,M.METAL)
   v.box(s*1.444,.213,0,.243,.078,.983,alum,M.METAL)
  }
  if(l){
   for(let i=-1;i<=1;i++)for(let s of [-1,1]){
    let g=v.sub(1.077*i,s*.684,s<0?0:pi,.181)
    chair(g.sub(0,-.128),l,0x474b4a)
    if(row< -3&&i===1)continue
    let h=g.sub(0,.511)
    h.box(0,1.114,0,.624,.371,.066,alum,M.METAL)
    h.box(0,.839,0,.057,.297,.052,silver,M.METAL)
    h.box(0,.722,0,.251,.023,.191,alum,M.METAL)
    h.front(0,1.112,.037,.593,.333,0x223441,M.GLASS)
    h.box(.019,.726,-.297,.448,.029,.139,0xcaccc7,M.STUCCO)
    if(l===2)h.box(.013,1.094,-.039,.044,.039,.015,silver,M.METAL)
   }
  }
  v.box(0,3.468,0,3.638,.043,.171,0xffefd2,M.GLOW)
  v.box(0,3.559,0,3.651,.14,.198,iron,M.METAL)
  for(let s of [-1,1])v.pole(s*1.434,0,3.624,.451,.011,iron,M.METAL,.013,5)
 }
}
function office(q,l,R){
 let n=pitch-.278,t=3.664
 for(let j=-1;j<2;j++){
  let f=q.sub(j*pitch,0)
  // The center apron hangs over the entrance aisle. Outboard glass
  // returns taper back into the head wall at either side.
  let d=j?.927:-.061
  let v=f.sub(0,d)
  let r=display(v,l,0,n,t,j?0:.002,j?0:2.016,j?'':'541',{depth:.099,sill:j?.741:.276,d:6.719,trim:alum,lower:base,wall:cream,frame:sand,beam:.066,spacing:1.542,cross:2.739,step:.182,paving:0x9c846a,coating:.331})
  v.box(0,3.932,-.101,n,.546,.263,sand,M.STUCCO)
  for(let s of [-1,1]){
   v.box(s*(n/2+.068),2.172,-.272,.144,4.169,.663,cream,M.STUCCO)
   if(j)v.box(s*(n/2+.064),2.157,-.779,.143,4.184,.542,sand,M.STUCCO)
  }
  if(j){
   v.box(0,.716,-.052,n+.128,.096,.422,base,M.STONE)
   v.box(0,.41,-.491,n,.542,1.041,sand,M.STUCCO)
   tables(r,l)
   if(l){
    for(let s of [-1,1])pots(r,s*2.144,-1.307,R,l,1.148)
    for(let k=-1;k<2;k++){
     let v=r.sub(k*1.693,-6.607)
     v.box(0,2.022,0,1.488,1.075,.096,oakTrim,M.PLANK)
     v.front(0,2.027,.051,1.411,.993,R.pick([0x989466,0x8c795c,0x6d8487]),M.FABRIC)
    }
   }
  }else{
   let a=r.sub(0,-2.696)
   counter(a,3.29,1.097,.814,desk,cream)
   tablet(a,-.716,.164,1.107,l)
   if(l){
    for(let s of [-1,1])pots(r,s*2.034,-1.56,R,l,1.44)
    let v=r.sub(0,-6.543)
    for(let j=-9;j<=9;j++)v.box(j*.167,1.923,0,.119,3.446,.139,desk,M.PLANK)
    tracklights(a,0,-.591,3.459,4.571,5,l,alum)
   }
  }
  shade(f,0,4.297,pitch-.096,.006,1.573,blue,l,'','Sans',0,.529,.207)
  f.box(0,3.257,1.579,pitch-.096,.033,.038,deep,M.FABRIC)
  if(l)for(let k=-3;k<=3;k++)f.beam([.774*k,4.297,.011],[.774*k,3.465,1.572],.019,.013,0x376199,M.FABRIC)
 }
 for(let j of [-1.5,-.5,.5,1.5])shadePost(q.sub(j*pitch,1.466),l)
}
function finish(q,l,w,R){
 q.box(0,2.137,-.086,w,4.29,.187,sand,M.STUCCO)
 q.box(0,.366,.053,w,.541,.117,base,M.STONE)
 q.box(0,4.211,.066,w,.212,.314,cream,M.STUCCO)
 q.box(0,4.324,.08,w+.078,.068,.349,oakTrim,M.METAL)
 q.box(0,.242,.788,w-.105,.262,1.377,base,M.STONE)
 q.box(0,.392,.799,w-.185,.074,1.312,0x634838,M.SOIL)
 let n=round(w/.61)
 for(let j=0;j<n;j++)bush(q,(w-.582)*(j/(n-1)-.5),.391,.678,R.b(.386,.589),R.b(.794,1.046),R.pick([0x586e35,0x516128,0x5e6c33]),R,l,j===2?0xd59a96:0)
 if(l)for(let j=0;j<7;j++)tuft(q,R.b(-w*.41,w*.41),.419,1.298,.279,.316,0x969345,R)
}
function envelope(b,r,l){
 let q=new Frame(b),R=rng(543),f=q.sub(face,center,west)
 let a=center-width*.5,bk=center+width*.5
 q.box((face+ext)/2,4.253,(north+south)/2,ext-face,.206,south-north,0xadaba0,M.ROOF)
 q.box(557.774,2.163,104.423,8.117,4.269,4.015,sand,M.STUCCO)
 q.box(557.781,4.328,104.392,8.177,.113,4.171,cream,M.ROOF)
 let e=q.sub(ext,center,east)
 q.box((face+ext)/2,2.062,north+.044,ext-face,4.227,.106,base,M.STUCCO)
 q.box((face+ext)/2,2.082,south-.066,ext-face,4.264,.137,sand,M.STUCCO)
 q.box(ext-.113,2.073,(north+south)/2,.261,4.212,south-north,cream,M.STUCCO)
 for(let h of [f,e]){
  redTile(h,l,width+.586,4.312,-1.342,1.636,1.004,tile)
  h.box(0,4.772,-1.358,width+.534,1.112,.108,base,M.STUCCO)
  for(let s of [-1,1]){
   let t=s*(width/2+.282)
   h.b.tri(h.p(t,4.298,-1.361),h.p(t,5.302,-1.361),h.p(t,4.298,.252),base,M.STUCCO)
  }
 }
 finish(q.sub(face,(a+north)/2,west),l,a-north,R)
 finish(q.sub(face,(bk+south)/2,west),l,south-bk,R)
 office(f,l,R)
 f.box(0,.059,.671,width,.157,2.437,0xae9990,M.BRICKWALK)
 for(let j=-2;j<=2;j++){
  let v=e.sub(4.178*j,.023)
  if(j===-2||j===1)door(v,0,.061,1.553,2.672,alum,l,j===-2?'543':'',false,23,false,.756)
  else pane(v,0,3.351,.892,3.224,3,alum,23,l,.043,2.316,.057)
  v.box(0,3.389,.137,3.714,.107,.419,oakTrim,M.METAL)
  lantern(v,1.884,2.587,.118,l)
 }
 for(let [x,z,w,d]of [[530.773,84.027,1.667,2.913],[534.432,95.318,2.501,2.136],[539.528,92.064,2.486,2.719],[540.584,101.189,2.687,2.537]]){
  let v=q.sub(x,z)
  v.box(0,4.733,0,w,.877,d,base,M.STUCCO)
  v.box(0,5.428,0,w-.087,.553,d-.089,0x6f7876,M.GLASS)
  v.box(0,5.781,0,w+.227,.188,d+.164,0x96988a,M.METAL)
 }
}
export const cowperStudios={59720:envelope}
export function studioWalls(g,r){
 if(r[0]!==59720)return false
 let q=new Frame(null,face,center,west)
 g.poly([face,north,face,south,561.861,south,561.861,102.394,ext,102.394,ext,north],.18)
 for(let s of [-1,1]){
  g.rect(q,s*pitch,.462,pitch-.041,1.036)
  for(let k of [.5,1.5])g.rect(q,s*pitch*k,1.466,.137,.144)
 }
 g.rect(q,(center-width*.5+north)/2-center,.742,center-width*.5-north-.105,1.444)
 g.rect(q,(center+width*.5+south)/2-center,.742,south-center-width*.5-.105,1.444)
 return true
}

