import {pi,M,rng} from './palette.js'
import {glazing,tablet} from './display.js'
import {bottle} from './unionBar.js'
import {bryant,divide,gallery,side,diningEnd,barEnd,end} from './zolaPlan.js'
import {florals} from './zolaArt.js'
import {ink,brass,walnut,stem,votive,sitDown} from './zolaTables.js'
import {sky,blue,teal,reed,dusk,panels,curtain,globe,storeWine,sconce,can,runner,copper} from './zolaWood.js'
import {barRoom} from './zolaBar.js'
import {eastRoom} from './zolaGallery.js'
const top=3.794,cream=0xd9d3c6,sienna=0x9d542c
function shell(f,l){
 const paint=M.EGGSHELL
 function slab(u,U,d,D,y,color,m){
  f.flat((U+u)*.5,y,-(D+d)*.5,U-u,D-d,color,m)
 }
 function roof(u,U,d,D,h,c){
  f.box((U+u)*.5,h+.058,-(D+d)*.5,U-u,.116,D-d,c,paint)
 }
 slab(-8.408,-divide,.289,2.982,.008,0x735743,M.TERRAZZO)
 slab(-8.408,-divide,2.982,diningEnd,.008,0xca975e,M.STRIP_OAK)
 // A short strip of russet pavers remains under the curtained passage.
 slab(-3.818,-divide,2.982,4.411,.010,0x482d24,M.MATTE)
 for(let i=0;i<4;i++)for(let j=0;j<6;j++){
  const u=-divide-i*.2385,d=2.982+j*.238
  slab(u-.236,u-.003,d+.003,d+.236,.012,[0xa66438,0xab6639,0xab6b41,0xa46037,0xae683b][(j*31+i*17)%5],M.MATTE)
 }
 slab(-divide,divide,.314,barEnd,.008,0x995e39,M.PARQUET)
 slab(divide,8.377,.264,end,.008,0xc38c57,M.PARQUET)
 roof(-8.433,-divide,0,3.061,top,sky)
 roof(-8.433,-divide,3.061,diningEnd,top,0x3b3835)
 roof(-divide,divide,.184,3.471,3.773,cream)
 roof(divide,side+.044,.126,gallery,top,reed)
 roof(divide,side+.049,gallery,end,top,0x1c3136)
 // Upper and side returns, seen from within. Retain the glazing and
 // clear openings at each of the four bays, including the corner.
 f.box(-.07,3.487,-.266,16.981,.937,.178,teal,paint)
 for(let [u,w] of [[-8.341,.239],[-2.842,.669],[2.82,.609],[8.246,.261]])
  f.box(u,1.562,-.209,w,3.151,.364,ink,paint)
 f.box(-8.349,1.956,-6.549,.143,3.932,12.855,dusk,paint)
 f.box(-5.55,1.937,-diningEnd,5.556,3.886,.135,dusk,paint)
 f.box(8.349,3.481,-8.473,.105,1.027,16.23,teal,paint)
 for(let [d,D] of [[5.216,8.318],[10.371,13.338],[15.407,end]]){
  f.box(8.332,1.523,-(d+D)*.5,.15,3.109,D-d,0x8d6755,M.BRICK)
 }
 for(let [d,D] of [[8.318,10.371],[13.338,15.407]]){
  f.box(8.351,.217,-(d+D)*.5,.127,.471,D-d,dusk,paint)
  f.box(8.337,2.931,-(d+D)*.5,.128,.227,D-d,teal,paint)
 }
 f.box(5.611,1.928,-end,5.612,3.873,.128,teal,paint)
 // Open passages between the three spaces.
 for(let [u,d,D,t,c,back] of [[-divide,2.867,4.392,2.913,sky,barEnd],[divide,1.632,3.831,2.79,reed,end]]){
  for(let [y,Y,a,A] of [[0,3.911,.287,d],[0,3.911,D,back],[t,3.911,d,D]]){
   f.box(u,(y+Y)*.5,-(a+A)*.5,.179,Y-y,A-a,c,paint)
  }
  const v=f.sub(u,-(d+D)*.5,-pi/2)
  for(let s of [-1,1])v.box(s*((D-d)*.5+.044),t*.5,0,.126,t,.316,teal,M.MAPLE)
  v.box(0,t+.047,0,D-d+.323,.158,.318,teal,M.MAPLE)
 }
 const pass=f.sub(-divide,-3.631,-pi/2)
 for(let s of [-1,1])curtain(pass.sub(.815*s,-.197),l,.242,3.008,0x95706c,.025*s)
 if(l){
  let wrap=f.sub(-3.015,-1.62,pi/2)
  florals(wrap,2.534,top)
  wrap.box(0,2.612,.009,2.524,.128,.062,dusk,M.MAPLE)
  curtain(f.sub(2.735,-3.946,pi/2),l,.39,2.938,0x8d6a66,-.088)
 }
}
function wineDesk(f,l){
 const r=rng(1236),c=0x704229
 const v=f.sub(-7.683,-2.536,-pi/2)
 panels(v,l,1.109,.994,c,.628,2)
 v.box(0,1.041,0,1.19,.077,.699,0xb67845,M.MAPLE)
 if(!l)return
 tablet(v,.191,-.068,1.078,l)
 let q=v.sub(-.292,-.027,0,1.079)
 runner(q,l,4)
 const p=f.sub(-6.954,-11.939)
 panels(p,l,2.031,.873,dusk,.639,4)
 p.box(0,.923,0,2.061,.058,.732,walnut,M.MAPLE)
 const t=p.sub(0,0,0,.952)
 for(let [i,x] of [-.598,.632].entries()){
  copper(t.sub(x,0),l,.176)
  for(let j=0;j<3;j++)bottle(t,x+.086*(j-1),.149,j%2?.072:-.034,r,l,i+4*j)
 }
 for(let x of [-.245,-.113,.019,.151,.283])for(let z of [-.187,-.039,.109])stem(t,l,x,z)
}
function southDining(f,l){
 const c=0x273951
 const q=f.sub(-8.268,-7.814,-pi/2),r=f.sub(-2.971,-8.644,pi/2)
 panels(q,l,9.892,.854,c,.082,14)
 panels(r,l,8.476,1.014,c,.096,12)
 panels(f.sub(-4.664,-.754,pi),l,1.852,.997,teal,.372,3)
 f.box(-5.641,.512,-.827,3.771,1.028,.596,dusk,M.MAPLE)
 f.box(-5.641,1.053,-.833,3.869,.061,.661,0xc4874b,M.MAPLE)
 f.box(-5.622,1.907,-12.721,5.304,3.813,.143,dusk,M.EGGSHELL)
 storeWine(f.sub(-6.808,-12.564),l,2.212,2.935,5,teal)
 storeWine(f.sub(-3.988,-12.477),l,1.275,2.418,4,c)
 wineDesk(f,l)
 if(!l)return
 // Square acoustic tiles on the dropped ceiling, spherical lights
 // and light woven sound panels over the blue panelling.
 for(let i=0;i<=9;i++){
  f.box(-8.219+i*.576,top-.007,-7.887,.018,.021,9.627,ink,M.METAL)
  if(l===2&&i<9)for(let k=0;k<16;k++)for(let n=0;n<5;n++){
   const x=-7.941+i*.576,z=-(3.441+.591*k),u=(n-2)*.044
   const b=(i+k)%2
   f.flat(x+(b?u:0),top-.014,z+(b?0:u),b?.012:.308,b?.308:.012,ink,M.MATTE)
  }
 }
 for(let i=0;i<=16;i++)f.box(-5.633,top-.015,-(3.151+.591*i),5.288,.016,.016,ink,M.METAL)
 for(let x of [-6.802,-4.323])for(let d of [4.452,7.492,10.535])globe(f,l,x,d,top,3.424,.223)
 for(let [x,d] of [[-5.571,4.424],[-5.571,8.693],[-5.571,11.794]])can(f,l,x,d,top,.532)
 for(let [i,d] of [4.722,7.533,10.344].entries()){
  q.box(d-7.814,2.235,.072,1.948,1.362,.102,0x857665,M.FABRIC)
  sconce(q,l,d-7.814+1.389,2.127,1)
  sconce(r,l,8.644-d+.453,2.186,1)
 }
 sconce(q,l,-4.482,2.127,1)
 const a=f.sub(-3.127,-12.685)
 florals(a.sub(-1.032,0),2.071,top)
 florals(f.sub(-2.954,-12.267,pi/2),1.056,top)
 for(let i=0;i<4;i++)votive(f.sub(-6.875+i*.757,-.699,0,1.086),l)
 let bar=f.sub(-7.919,-3.966,-pi/2)
 bar.pole(0,0,0,1.027,.056,ink,M.METAL)
 bar.box(0,1.025,0,.692,.061,.561,walnut,M.MAPLE)
 bar.pole(0,0,0,.036,.221,ink,M.METAL,.192,12)
 const z=f.sub(-5.514,-12.618)
 z.box(0,1.262,0,.939,2.517,.199,0x202825,M.MAPLE)
 z.box(0,1.236,.09,.811,2.402,.059,0x646561,M.METAL)
 z.pole(.31,.15,.742,.427,.017,brass,M.METAL,.017,9)
}
export function restaurant(b,l){
 const f=bryant(b)
 shell(f,l)
 southDining(f,l)
 barRoom(f,l)
 eastRoom(f,l)
 sitDown(b,l)
}
