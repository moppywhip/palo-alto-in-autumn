// The south side of University, between Centennial Walk and Bryant.
// Local measurements follow the street grid. Building heights and terraces
// use the first-return roof survey and the elevations of 270 and 278.
import {lenses} from './flagship270.js'
import {garageRoom} from './garageFloor.js'
import {side278,rear278} from './garageBryant.js'
import {keenMark} from './keenFootwear.js'
import {Frame} from './mesh.js'
import {pi,max,round,ceil,floor,tint,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,pane,shade,blade} from './millwork.js'
import {glazing,entry,room} from './display.js'
import {ettan} from './ettan.js'
const graphite=0x393d40,steel=0x6b7479,plaster=0xe6e1d5,serena=0xb2aca5,base=0x514c48
const uni=(b,x,z=11.47)=>new Frame(b,x,z,pi)
const N=(b,x,z)=>new Frame(b,x,z,0)
const E=(b,x,z)=>new Frame(b,x,z,-pi/2)
function midrail(f,x,y,w,l,z=0){
 f.box(x,y+.984,z,w,.064,.084,steel,M.METAL)
 f.box(x,y+.119,z,w,.053,.078,graphite,M.METAL)
 if(!l)return
 let n=ceil(w/1.343)
 for(let i=0;i<=n;i++)f.box(x+w*(i/n-.5),y+.496,z,.037,.958,.054,graphite,M.METAL)
 if(l===2)for(let i=0;i<n;i++){
  for(let j=1;j<=5;j++)f.box(x+w*((i+j/6)/n-.5),y+.552,z,.014,.835,.029,steel,M.METAL)
 }
}
export const centennial={59401:lenses,59404:keen,59687:ettan}

function ashlar(f,x,b,w,h,l,c=serena,foot=false){
 let q=f.sub(x,0)
 q.box(0,b+h*.5,-.194,w,h,.388,c,M.STONE)
 if(foot){
  q.box(0,.542,-.166,w+.015,1.054,.389,base,M.STONE)
  q.box(0,1.064,-.157,w+.018,.039,.417,graphite,M.METAL)
 }
 if(!l)return
 let n=max(1,round(w/.884)),m=max(1,round(h/.5))
 for(let i=1;i<n;i++)q.front(w*(i/n-.5),b+h*.5,.003,.007,h,tint(c,.64))
 for(let i=1;i<m;i++)q.front(0,b+h*i/m,.004,w,.009,tint(c,.701))
}
function loft(f,w,l,side=false){
 // Balcony at the third floor and the recessed glass penthouse above.
 let r=f.sub(0,-2.337),n=max(2,round(w/3.363))
 f.box(0,8.965,-1.28,w,.213,2.627,serena,M.STONE)
 for(let j=0;j<n;j++){
  let a=w/n,x=a*(j+.5-n/2)
  pane(r,x,a-.06,8.916,12.171,2,graphite,23,l,-.115,11.464,.071)
  pane(r,x,a-.056,12.242,15.126,2,steel,23,l,-.117,14.441,.061,0xb9c2c5)
  r.box(x+a/2,12.027,-.011,.136,6.243,.176,steel,M.METAL)
 }
 r.box(0,12.114,.132,w,.263,.546,graphite,M.METAL)
 r.box(0,14.996,.326,w+.262,.193,1.162,graphite,M.METAL)
 if(l)for(let j=0;j<4;j++)r.box(0,15.114+.068*j,.797,w+.401,.042,.163,steel,M.METAL)
 midrail(f,0,8.962,w,l,-.041)
 f.box(0,9.109,-.057,w,.398,.211,0xcbc4bf,M.STONE)
 if(!side){
  for(let s of [-1,1])f.box(s*(w/2-1.273),10.672,-1.193,2.546,3.337,2.306,plaster,stone)
 }
}
const stone=M.STUCCO
function thirdFloor(f,w,l){
 // Two opaque corner boxes bookend the recessed balconies.
 for(let s of [-1,1]){
  let q=f.sub(s*(w/2-2.236),0)
  q.box(0,10.52,-1.971,4.47,3.277,3.854,plaster,stone)
  q.box(0,12.186,-1.812,4.628,.171,4.167,0xdad3c9,M.CONCRETE)
  pane(q,0,2.595,9.368,11.588,2,steel,23,l,.027,10.876,.061,0xafbdc5)
  q.box(0,9.326,.042,2.771,.076,.136,0xc7bcae,M.STONE)
  if(l)for(let k=0;k<3;k++)q.box(0,11.642+.084*k,.035,2.829,.044,.126,graphite,M.METAL)
 }
}
function signBand(f,w,l,logo=true){
 let c=0x3a2e31
 f.box(0,4.068,-.011,w,.809,.511,c,M.METAL)
 if(logo)sign(f,0,4.067,.251,1.724,.506,keenMark(),0xfed98a,'Sans',700,0,true,true)
 if(!l)return
 for(let i=0;i<round(w/.634);i++){
  let x=w*((i+.5)/round(w/.634)-.5)
  f.pole(x,.114,3.653,.035,.043,0xffdfa2,M.GLOW,.043,7)
 }
}
function clerestory(q,w,l){
 q.box(0,4.918,-.152,w,.897,.117,0x4d5255,M.METAL)
 pane(q,0,w,5.298,7.899,round(w/1.59),graphite,23,l,-.193,6.688,.061,0xb6c1c1)
 if(!l)return
 for(let y of [5.977,7.316])q.box(0,y,-.135,w,.042,.073,graphite,M.METAL)
 q.box(0,5.248,-.077,w,.086,.144,graphite,M.METAL)
 q.box(0,7.902,-.068,w,.107,.197,graphite,M.METAL)
}
function lobby(f,l){
 const q=f.sub(5.886,0)
 room(q,3.435,7.962,6.726,0xeee3ca,0xb5aba0,0xf2eadc)
 q.box(0,2.967,.004,2.686,.825,.61,0x564e4d,M.METAL)
 sign(q,0,2.956,.318,.901,.344,'278',paper,'Sans',520,14,true,true)
 entry(q,0,-.697,2.686,2.588,0x786e60,l,'',true,2.49,.152,true)
 for(let s of [-1,1])q.box(s*1.367,1.426,-.674,.134,2.77,1.33,base,M.STONE)
 glazing(q,0,2.674,3.376,7.801,2,graphite,l,-.189,0,.048,.388)
 for(let y=3.991;y<7.8;y+=.647)q.box(0,y,-.164,2.666,.038,.104,graphite,M.METAL)
 for(let j=0;j<2;j++){
  let p=q.sub(-.698+j*1.424,-6.631)
  p.front(0,1.423,.006,1.316,2.64,0x564b40,M.METAL)
  for(let s of [-1,1])p.front(s*.287,1.429,.036,.567,2.424,0xad9e87,M.METAL)
 }
 if(!l)return
 q.box(0,6.987,-1.396,2.932,.086,.158,0xffdcad,M.GLOW)
 q.box(0,2.75,-3.124,2.941,.091,5.406,0xfceaca,M.STONE)
 for(let k=0;k<4;k++){
  q.pole(.494*jitter(k),-1.227-k*1.138,2.656,.06,.099,0xffe3b8,M.GLOW,.097,8)
  q.box(0,4.442+k*.732,-4.143,2.791,.082,.516,0xffefb9,M.GLOW)
 }
 for(let x of [-1,1]){
  q.box(x*1.187,4.349,-2.601,.117,2.147,3.135,0xffc474,M.GLOW)
  q.box(x*1.349,1.281,-.266,.099,.334,.127,graphite,M.METAL)
  q.front(x*1.349,1.296,-.201,.061,.061,0x6cb3b4,M.GLOW)
 }
}
const jitter=k=>k%2?1:-1
function keen(b,r,l){
 let f=uni(b,151.34),w=16.54
 garageRoom(b,l)
 lobby(f,l)
 let bands=[[-8.27,-6.981],[-3.445,-2.119],[2.859,4.543],[7.229,8.27]]
 for(let [a,c]of bands)ashlar(f,(a+c)/2,0,c-a,7.846,l,serena,true)
 ashlar(f,0,7.846,w,1.103,l)
 signBand(f.sub(.37,0),4.978,l)
 signBand(f.sub(-5.213,0),3.536,l,false)
 for(let [x,m] of [[.37,4.978],[-5.213,3.536]])clerestory(f.sub(x,0),m,l)
 if(l)blade(f,-2.807,3.518,.02,.822,.618,.651,0x30302d,keenMark(),0xfbe1a4,l,'Sans',true)
 if(l===2)for(let [a,c]of bands){
  let x=(a+c)/2
  f.box(x,.226,.116,.278,.196,.209,graphite,M.METAL)
  f.flat(x,.33,.13,.196,.063,0xffddaa,M.GLOW)
 }
 loft(f,w,l,true)
 thirdFloor(f,w,l)
 let k=E(b,159.61,26.49)
 // Five tall windows facing Bryant. Their awnings return around both corners.
 const d=30.04,step=(d-1.227)/5,open=step-1.227
 for(let j=0;j<=5;j++)ashlar(k,(j-2.5)*step,0,1.227,7.846,l,serena,true)
 ashlar(k,0,7.846,d,1.103,l)
 for(let j=0;j<5;j++){
  let a=k.sub((j-2)*step,0)
  clerestory(a,open,l)
  signBand(a,open,l,j===3)
  side278(a,j,open,l)
  shade(a,0,3.662,open+.065,.177,.97,0x463e39,l,'','Sans',0,.243,.105)
  if(l){
   for(let s of [-1,1])a.pipe([s*(open/2-.218),3.433,1.098],[s*(open/2-.218),4.769,-.059],.019,steel,M.METAL)
  }
 }
 loft(k,d,l,true);thirdFloor(k,d,l)
 let rear=N(b,151.34,41.51)
 for(let i=-2;i<=2;i++){
  let q=rear.sub(3.308*i,0)
  if(i===-2)ashlar(q,-1.431,0,.447,7.886,l,serena,true)
  ashlar(q,i===2?1.432:1.654,0,i===2?.447:.899,7.886,l,serena,true)
  ashlar(q,0,7.892,3.308,1.067,l)
  clerestory(q,2.437,l)
  rear278(q,i,l)
  q.box(0,4.135,-.037,2.458,.938,.401,graphite,M.METAL)
  if(l){
   q.box(0,4.716,.071,2.476,1.286,.11,graphite,M.METAL)
   shade(q,0,3.997,2.576,.103,.893,0x433e3b,l,'','Sans',0,.33,.184)
  }
 }
 loft(rear,w,l,true);thirdFloor(rear,w,l)
 const a=N(b,151.34,26.49)
 a.box(-8.127,11.481,0,.278,7.02,d,0xc9c5bc,M.STONE)
 a.box(0,8.955,0,w,.034,d,0x8b867f,M.GRAVEL)
 a.box(-.318,12.06,0,15.603,.163,27.268,graphite,M.GRAVEL)
 a.box(-.817,15.068,0,14.841,.171,26.212,steel,M.METAL)
 for(let i of [-1,1]){
  a.box(-8.111,13.511,i*13.845,.268,3.183,2.329,plaster,stone)
  a.box(.084,12.172,i*13.999,w-.149,.192,2.028,steel,M.METAL)
  a.box(5.939,13.247,i*12.538,.328,3.392,.388,graphite,M.METAL)
 }
}
