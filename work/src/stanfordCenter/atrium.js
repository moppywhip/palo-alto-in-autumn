// Two parallel flights and an open well with turned screens, fluted
// bronze planters and the polished handrail returns at each landing.
import {M,pi,sin,cos,ceil,atan2,hypot} from '../palette.js'
import {along,site,point,range} from '../stanfordMall/axis.js'
import {sign} from '../atlas.js'
import {glass} from '../display.js'
import {soffitLamp} from '../stanfordMall/shopfront.js'
import {leafPot} from '../stanfordMall/salon.js'
import {bottle} from '../stanfordMall/merch.js'
import {macys,survey} from './anchors.js'
import {block,install} from './structures.js'
export const atrium={x:40.362,z:50.067,dx:4.036,run:9.511,width:1.526,rise:4.928}
const {x,z,dx,run,width,rise}=atrium
const bottom=.162,top=bottom+rise,lower=z+run/2,upper=z-run/2
const metal=0xa8a7a3,iron=0x2e2e30,ash=0x625c56,cream=0xeae6d7,wood=0x875234
const warm=0xffedc7,brass=0xc49a5e,porcelain=0xe8e2d9
function wheel(q,_,l){
 const n=29,h=rise/n,g=run/n,half=width/2
 for(let i=0;i<n;i++){
  const Z=(n*.5-i-.5)*g,H=h*(i+.53)
  q.box(0,H-.171,Z,width+.011,.342,g+.002,ash,M.METAL,51)
  q.flat(0,H+.004,Z+g*.5-.019,width-.056,.034,0xe7bb38,M.WHITELINE)
  if(l===2){
   for(let k=0;k<21;k++)q.flat((k-10)*.067,H+.003,Z,.016,g-.051,0x3e4040,M.METAL)
   for(let s of [-1,1])q.flat(s*(half-.039),H+.005,Z,.031,g,0xeeb943,M.WHITELINE)
  }
 }
 for(let side of [-1,1]){
  const p=q.sub((half+.062)*side,0)
  p.beam([0,-.103,run/2],[0,rise-.103,-run/2],.481,.225,metal,M.METAL)
  p.beam([0,.462,run/2],[0,rise+.462,-run/2],.81,.109,0xa8a39f,M.CHROME)
  p.beam([side*.063,.42,run/2],[side*.063,rise+.42,-run/2],.625,.029,0x945735,M.PLANK)
  p.beam([0,.914,run/2],[0,rise+.914,-run/2],.164,.171,metal,M.CHROME)
  p.beam([0,1.019,run/2],[0,rise+1.019,-run/2],.073,.182,0x1f2121,M.FABRIC)
  if(l)for(let i=1;i<8;i++){
   const t=i/8
   p.box(side*.083,.424+t*rise,(.5-t)*run,.024,.696,.024,sill,M.METAL)
  }
  for(let s of [-1,1]){
   const f=p.sub(0,run*.5*s,s===-1?pi:0,s===-1?rise:0)
   f.box(0,.535,.578,.158,.976,1.169,metal,M.CHROME)
   f.box(0,1.014,.571,.178,.086,1.152,iron,M.FABRIC)
   f.box(0,.054,.609,.186,.091,1.227,iron,M.FABRIC)
   for(let k of [-1,1])f.sub(.079*k,1.156,-k*pi*.5).disk(0,.529,0,.457,.465,metal,M.CHROME,19)
   const grid=l===2?19:10
   for(let j=0;j<grid;j++){
    let v=k=>[0,.53+.484*cos(pi*k/grid),1.153+.484*sin(pi*k/grid)]
    f.beam(v(j),v(j+1),.087,.173,iron,M.FABRIC)
   }
  }
 }
 for(let s of [-1,1]){
  const f=q.sub(0,s*(run*.5+.697),0,s===1?0:rise)
  f.flat(0,.01,0,width,1.395,metal,M.METAL)
  if(l)for(let j=-8;j<=8;j++)f.flat(j*.077,.013,0,.009,1.251,ash,M.METAL)
  f.flat(0,.014,-s*.616,width-.027,.078,brass,M.METAL)
 }
}
const sill=0xbfad92
function urn(q,_,l){
 const shape=[[0,.239],[.125,.332],[.176,.326],[.187,.204],[.359,.367],[.577,.399],[.824,.229],[.904,.188],[.964,.296],[1.057,.32],[1.097,.238]]
 for(let i=1;i<shape.length;i++){
  const [y,r]=shape[i-1],[Y,R]=shape[i]
  q.pole(0,0,y,Y-y,r,0xece6db,M.STONE,R,l===2?24:12)
 }
 q.pole(0,0,1.092,1.782,.142,porcelain,M.STUCCO,.142,10)
 q.pole(0,0,1.091,.087,.248,sill,M.CHROME,.212,14)
}
function galleryRail(plan,U,V){
 const q=along(macys(null,top),U,V)
 block(plan,q,q.len,.143)
 install(plan,q,(f,_,l)=>{
  f.box(0,.986,0,q.len,.058,.084,metal,M.CHROME)
  f.box(0,.331,0,q.len,.526,.036,0x894f31,M.PLANK)
  f.box(0,.622,0,q.len,.033,.059,metal,M.METAL)
  const n=ceil(q.len/1.02)
  for(let j=0;j<=n;j++)f.box(q.len*(j/n-.5),.511,0,.044,1.037,.047,metal,M.METAL)
  if(l)for(let j=1;j<n*3;j++)f.box(q.len*(j/(n*3)-.5),.777,0,.012,.391,.014,ash,M.METAL)
 },null,q.len*.52+.224)
}
function home(q,[w],l){
 q.box(0,1.448,-.323,w,2.893,.078,0xb28861,M.MAPLE)
 for(let x of [-.491,-.25,0,.25,.491])q.box(w*x,1.378,0,.058,2.756,.706,wood,M.MAPLE)
 for(let i=0;i<=5;i++){
  const y=.213+i*.488
  q.box(0,y,0,w,.077,.716,wood,M.MAPLE)
  if(i>0&&l)q.box(0,y-.054,.309,w-.131,.027,.021,warm,M.GLOW)
  if(!l||i===5)continue
  for(let j=0;j<8;j++){
   const f=q.sub(w*((j+.5)/8-.5),.064,0,y+.039)
   const c=[0xd9d5c7,0xeaeaea,0xb5c7ba,0x495968,0x9fa27c][(j+i)%5]
   if(j%3===1){
    for(let k=0;k<4;k++)f.pole(0,0,.061*k,.06,.137,c,M.GLAZE,.201,13)
   }else if((i+j)%2){
    for(let k=0;k<3;k++)f.box(0,k*.105+.054,0,.463,.098,.377,c,M.FABRIC)
   }else{
    f.pole(0,0,0,.189,.118,c,M.GLAZE,.139,14)
    f.pole(0,0,.186,.066,.149,0xa99e8e,M.METAL,.047,13)
    for(let s of [-1,1])f.box(s*.16,.151,0,.101,.022,.039,iron,M.METAL)
   }
  }
 }
}
function court(q,_,l){
 const w=15.963,d=8.332
 q.box(0,-.162,0,w,.304,d,0xac916e,M.PLANK)
 q.box(0,4.637,0,w,.211,d+.194,0xe1dbcd,M.STUCCO)
 q.box(0,2.322,-d/2,w,4.668,.23,porcelain,M.STUCCO)
 for(let s of [-1,1])q.box(s*(w*.5-.082),2.322,0,.193,4.668,d,porcelain,M.STUCCO)
 for(let a of [-1,1]){
  const f=q.sub(a*3.844,-3.627)
  home(f,[7.589],l)
  const p=q.sub(a*7.441,-.185,a*pi/2)
  home(p,[6.11],l)
 }
 sign(q,0,3.342,-4.041,2.511,.299,'HOME',iron,'Sans',470,16)
 if(l)for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++){
  q.pole(2.044*i,2.679*j,4.496,.048,.141,metal,M.METAL,.145,9)
  q.pole(2.044*i,2.679*j,4.487,.017,.109,warm,M.GLOW,.123,10)
 }
}
function landingEdge(p,w,l){
 // The gallery continues behind the rail on the far side of the void.
 const pale=0xe7e0d3
 p.box(0,-.393,-1.925,w,.752,3.853,cream,M.STUCCO)
 p.box(0,2.207,-3.745,w,4.447,.174,0x878076,M.STUCCO)
 p.box(0,4.486,-1.819,w,.197,3.836,pale,M.MATTE)
 p.box(0,.018,-1.891,w,.062,3.783,0xd8c9b6,M.TERRAZZO)
 p.box(0,-.219,.013,w,.507,.094,wood,M.PLANK)
 p.box(0,-.502,.098,w,.052,.237,iron,M.METAL)
 p.box(0,1.071,0,w,.083,.11,wood,M.PLANK)
 if(!l)return
 p.box(0,.117,.015,w,.143,.103,metal,M.CHROME)
 glass(p,0,w,.153,1.057,0,.218)
 const n=ceil(w/1.33)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5)
  p.box(x,.531,0,.05,1.069,.059,metal,M.CHROME)
  if(j%2)soffitLamp(p,x,4.399,-1.539,l,metal,.106)
 }
 for(let s of [-1,1]){
  const g=p.sub(s*w*.238,-3.286,0,.051)
  home(g,[.386*w],l)
  g.box(0,2.809,.13,.389*w,.258,.791,pale,M.STUCCO)
  for(let k=-1;k<=1;k++)soffitLamp(g,k*.121*w,2.722,.41,l,metal,.073)
  g.box(0,2.664,.512,.382*w,.046,.027,brass,M.CHROME)
  leafPot(p.sub(s*(w*.5-.751),-1.134,0,.049),l,1.129,cream)
 }
 p.box(0,2.292,-2.734,.553,4.58,.81,pale,M.STUCCO)
 p.box(0,.19,-2.734,.58,.368,.839,wood,M.MAPLE)
}
function center(q,_,l){
 for(let s of [-1,1]){
  q.box(2.948*s,.564,0,.182,1.117,9.371,wood,M.PLANK)
  q.box(2.948*s,1.149,0,.192,.063,9.371,brass,M.METAL)
  glass(q.sub(2.948*s,0,-s*pi/2),0,9.25,1.156,4.831,0,.32)
 }
 q.box(0,.553,4.898,6.214,1.108,.428,wood,M.PLANK)
 for(let s of [-1,1]){
  q.pole(2.188*s,4.993,0,1.115,.361,metal,M.CHROME,.347,24)
  q.pole(2.188*s,4.993,.068,.049,.379,brass,M.METAL,.366,19)
 }
 q.box(0,1.145,4.897,6.407,.092,.471,sill,M.STONE)
 for(let i of [-1,1]){
  let j=q.sub(2.188*i,4.875,0,1.194)
  urn(j,null,l)
  j.pole(0,0,2.838,5.43,.133,porcelain,M.STUCCO,.132,9)
 }
 q.box(0,2.827,-4.7,6.913,5.652,.298,wood,M.PLANK)
 q.box(0,2.179,-4.464,5.708,2.309,.186,0xf5e7c9,M.MATTE)
 for(let s of [-1,1]){
  q.box(2.526*s,1.57,-.17,.12,3.144,7.704,wood,M.PLANK)
  if(!l)continue
  for(let j=0;j<4;j++){
   const f=q.sub(2.256*s,-.011,s*pi/2,.437+j*.558)
   f.box(0,0,0,7.433,.057,.532,cream,M.LIMESTONE)
   f.box(0,-.055,.234,7.422,.033,.042,warm,M.GLOW)
   for(let k=-7;k<=7;k++){
    const g=f.sub(.472*k,.007,0,.026)
    const c=[0xbe816b,0xeebc7c,0xe9cbcb,0x9d8252,0xd2baa2][(7+k+2*j)%5]
    g.box(.086,.121,0,.197,.237,.167,c,M.MATTE)
    bottle(g.sub(-.133,.017),c,l,1.522,k%2)
   }
  }
 }
 if(l)for(let s of [-1,1])for(let j=-1;j<=1;j++)
  soffitLamp(q,1.322*s,5.558,2.193*j,l,metal,.13)
 if(l){
  for(let s of [-1,1])for(let i=0;i<4;i++){
   const v=q.sub(s*(.479+1.392*(i%2)),-3.724-.641*(i%2),.081*i,1.036+.938*(i>>1))
   v.box(0,.082,0,1.448,.165,.67,cream,M.MAPLE)
   for(let j=-2;j<=2;j++)bottle(v.sub(j*.196,0,0,.167),[0x827565,0xa2a583,0xd2b686,0xe6dcd7,0xaf7957][j+2],l,1.334,i%2)
  }
  sign(q,0,2.897,-4.354,3.402,.242,'FRAGRANCES',iron,'Sans',550,9)
 }
 for(let i=-2;i<=2;i++)q.box(i*1.224,5.639,0,.146,.229,9.819,wood,M.MAPLE)
 // Finish the double-height well. Above the travelators the edge of
 // the slab conceals the ducts below the surrounding display counters.
 q.box(0,9.582,1.171,16.627,.257,12.228,porcelain,M.STUCCO)
 for(let s of [-1,1]){
  const p=q.sub(8.343*s,1.156,s*pi/2,rise)
  landingEdge(p,12.077,l)
  // Close both mitres above the sales floor, including the strip
  // between the narrower stair landing and the side cabinets.
  const f=q.sub(s*8.329,7.126)
  f.box(0,6.833,1.966,.278,5.486,4.044,cream,M.STUCCO)
  f.box(s*1.921,6.861,0,3.908,5.468,.298,cream,M.STUCCO)
  f.box(0,6.738,0,.462,5.301,.462,wood,M.PLANK)
  f.box(s*1.79,6.843,-11.894,4.457,5.489,.272,cream,M.STUCCO)
  f.box(-s*.302,7.113,-11.779,.439,4.854,.393,wood,M.PLANK)
  if(l)for(let d of [-11.744,0])f.box(-s*.253,7.239,d,.152,3.854,.198,brass,M.METAL)
 }
 const south=q.sub(0,7.09,pi,rise)
 landingEdge(south,16.686,l)
 q.box(0,rise-.335,-4.648,16.991,.762,.307,wood,M.PLANK)
 q.box(0,rise-.358,-4.453,16.972,.023,.108,brass,M.METAL)
 if(l){
  for(let s of [-1,1])for(let i=-1;i<=2;i++){
   soffitLamp(q,5.318*s,9.446,i*2.668,l,metal,.115)
  }
  for(let i=-1;i<=1;i++)soffitLamp(q,i*2.238,9.446,5.336,l,metal,.117)
 }

 if(l)for(let i=-1;i<=1;i++){
  q.pole(2.136*i,.977,5.411,2.539,.019,brass,M.METAL)
  q.pole(2.136*i,.977,5.206,.476,.397,warm,M.GLOW,.211,18)
 }
}
export function openCourt(plan){
 const root=macys(null),a=x-7.9815,b=x+7.9815,back=upper-8.332
 const gallery=root.sub(x,upper-4.166,0,rise)
 // Millimetres of overlap keep the exact landing edge on the upper floor
 // when the two survey transforms round to opposite sides of that edge.
 plan.surface(range(a,back,b,upper+.003).map(v=>survey(root,...v)),top,M.TERRAZZO,0xe4dece,2)
 install(plan,gallery,court,null,9.711)
 block(plan,gallery.sub(0,-3.623),15.889,1.186)
 for(let s of [-1,1])block(plan,gallery.sub(s*7.454,0),1.115,8.339)
 galleryRail(plan,[a,back],[b,back])
 galleryRail(plan,[a,back],[a,upper])
 galleryRail(plan,[b,back],[b,upper])
 const t=width/2+.086
 for(let bounds of [[a,x-dx-t],[x-dx+t,x+dx-t],[x+dx+t,b]])galleryRail(plan,[bounds[0],upper],[bounds[1],upper])
 for(let s of [-1,1]){
  const f=root.sub(x+dx*s,z)
  plan.incline(f,width+.06,run,top,bottom,ash,M.METAL,2,-.169)
  install(plan,f,wheel,null,6.643)
  for(let u of [-1,1])block(plan,f.sub(u*t,0),.163,run+2.971)
 }
 install(plan,root.sub(x,z),center,null,16.794)
 block(plan,root.sub(x,z+.072),6.243,10.064)
 // The lower stockroom occupies the strip beneath the home gallery.
 const p=root.sub(x,upper-4.221)
 block(plan,p.sub(0,-3.758),15.903,.454)
 for(let s of [-1,1])block(plan,p.sub(s*7.846,0),.264,8.422)
 install(plan,p,(q,_,l)=>{
  for(let s of [-1,1])q.box(s*7.844,2.413,0,.283,4.826,8.448,wood,M.MAPLE)
  q.box(0,2.413,-4.067,15.966,4.826,.288,wood,M.MAPLE)
  if(l)for(let s of [-1,1])for(let k=0;k<3;k++)
   q.box(s*7.991,1.477,(k-1)*2.666,.071,2.438,2.514,0xa87e55,M.PLANK)
 },null,9.287)
}
