// Oxford side of the Staunton corner. The two small cross gables sit
// over the entrances, either side of the deep low canopy and garages.
import {pi,M} from './palette.js'
import {site} from './calAshPlan.js'
import {facet} from './willowApproachCraft.js'
import {pane,downpipe} from './calAshMasonry.js'
import {oxfordWalk,planting,cornerCars,homeFrame} from './calCollegeWestBeds.js'

const mortar=0xe0dbce,stucco=0xf2ede0,trim=0xf5f0e8,iron=0x3f403c
const dark=0x262a2b,shingle=0x454545,stone=0x8a8375
const center=-5.435,eaves=5.711,crown=7.59,depth=-9.101
const east=-11.911,west=10.846
function lamp(p,l,x,y,z){
 const q=p.sub(x,z)
 q.box(0,y+.068,.084,.086,.217,.074,iron,M.METAL)
 q.pipe([0,y+.156,.103],[0,y+.149,.309],.018,iron,M.METAL)
 q.pole(0,.284,y+.003,.154,.164,dark,M.METAL,.049,9)
 q.ball(0,y-.02,.275,.087,0xffdead,M.GLOW,.091,.077,7)
 if(l)q.pole(0,.284,y-.011,.033,.177,0x484544,M.METAL,.178,10)
}
function reveal(q,l,x,y,w,h,z,n=2,blind=false){
 q.box(x,y,z,w+.153,h+.158,.124,mortar,M.STUCCO,29)
 pane(q,l,x,y,z+.051,w,h,dark,0x414d4e,1,n,blind,.067)
 if(l===2)q.box(x,y+h/2+.105,z+.049,w+.213,.091,.164,trim,M.PLANK,29)
}
function gableCap(q,w,y,t,z,Z,c){
 const H=a=>y+(t-y)*(1-a/w)
 for(let s of [-1,1]){
  facet(q,[0,z,w*s,z,w*s,Z,0,Z],x=>H(x*s),shingle,M.SHAKE,.107,c)
  q.beam([w*s,y-.079,z+s*.009],[0,t-.076,z+s*.009],.165,.137,c,M.PLANK)
  q.box(w*s,y-.056,(z+Z)/2,.097,.136,z-Z+.064,c,M.PLANK)
  q.box(w*s*.718,H(w*.718)-.16,z-.329,.114,.145,.603,c,M.PLANK)
 }
 q.box(0,t+.015,(z+Z)*.5,.152,.073,z-Z+.04,shingle,M.SHAKE)
 const X=w-.282
 q.b.tri(q.p(-X,y-.061,z-.408),q.p(X,y-.061,z-.408),q.p(0,t-.119,z-.408),stucco,M.STUCCO)
}
function roof(q,l){
 const a=east-.407,b=west+.411,z=-1.783,Z=depth-.361
 for(let v of [z,Z]){
  const Y=(x,u)=>crown-(crown-eaves)*(u-center)/(v-center)
  facet(q,[a,v,b,v,b,center,a,center],Y,shingle,M.SHAKE,.124,trim)
  q.box((a+b)/2,eaves-.059,v,b-a+.073,.151,.134,trim,M.PLANK)
  for(let x of [a,b]){
   q.beam([x,eaves-.065,v],[x,crown-.054,center],.189,.127,trim,M.PLANK)
   if(l)for(let i=1;i<=3;i++){
    const t=v+(center-v)*i/4
    q.box(x+.227*(x<0?1:-1),Y(x,t)-.162,t,.532,.134,.154,trim,M.PLANK)
   }
  }
 }
 q.box((a+b)/2,crown+.022,center,b-a+.118,.085,.143,shingle,M.SHAKE)
 // The elevated middle band on the rear slope follows the rise in
 // the scan over the centre bays, stopping before the side gables.
 const H=(x,w)=>7.918-.49*(center-w)
 facet(q,[-4.845,-5.827,4.85,-5.827,4.85,-9.202,-4.845,-9.202],H,0x464b4d,M.SLATE,.07,iron)
 for(let s of [-1,1]){
  const p=q.sub(s<0?east:west,0,-s*pi/2)
  const P=(v,y)=>p.p(-s*v,y,.02)
  let A=[P(z-.343,eaves-.098),P(Z+.351,eaves-.098),P(center,crown-.081)]
  if(s<0)A.reverse()
  q.b.tri(...A,stucco,M.STUCCO)
  const r=q.sub(s*5.244,0)
  r.box(0,4.581,-2.174,2.851,2.491,1.155,stucco,M.STUCCO,15)
  gableCap(r,1.641,5.794,6.841,-1.174,-4.651,trim)
  reveal(r,l,0,4.839,.826,1.248,-1.532,1,true)
  lamp(q,l,1.95*s,2.776,.052)
  q.pole(s*6.812,-7.687,6.152,1.036,.062,iron,M.METAL,.053,7)
  q.pole(s*6.812,-7.687,7.17,.082,.089,stone,M.METAL,.089,7)
 }
}
function garage(q,l,s){
 const k=q.sub(s*1.965,.057),w=2.718
 k.box(0,1.326,.031,w+.177,2.436,.186,mortar,M.STUCCO,29)
 k.box(0,1.281,.102,w,2.239,.074,iron,M.PLANK,29)
 for(let y of [.709,1.291,1.872])k.front(0,y,.142,w-.052,.018,dark,M.MATTE)
 for(let i=-2;i<=2;i++){
  const x=.497*i
  k.front(x,2.151,.149,.448,.317,0x45545a,M.WINDOW)
  if(l)for(let y of [.428,1.009,1.58])k.box(x,y,.148,.421,.403,.037,0x484944,M.PLANK,29)
 }
 if(!l)return
 k.box(0,1.046,.193,.202,.031,.039,dark,M.METAL)
 for(let i of [-1,1])for(let j of [-1,1])k.box(i*1.178,1.313+j*.635,.174,.258,.064,.058,dark,M.METAL)
}
function porch(q,l,s){
 const k=q.sub(5.228*s,0),timber=0x513d32
 k.box(0,1.341,-.069,1.304,2.373,.141,trim,M.PLANK,29)
 k.box(0,1.316,.019,1.046,2.215,.092,timber,M.PLANK,29)
 k.box(0,1.834,.061,.773,.837,.048,iron,M.METAL,29)
 k.front(0,1.844,.092,.707,.764,0x393b3a,M.WINDOW)
 k.box(0,.808,.078,.777,.84,.071,0x4e3a31,M.PLANK,29)
 k.flat(0,.342,.411,.887,.516,0x51483a,M.FABRIC)
 if(!l)return
 k.box(-.424*s,1.237,.098,.079,.248,.046,0x81796d,M.METAL)
 k.ball(-s*.423,1.213,.158,.054,iron,M.METAL,.061,.048,7)
 k.box(s*.734,1.462,.056,.091,.17,.073,iron,M.METAL)
 for(let x of [-.113,.113])k.front(x,1.844,.096,.033,.747,iron,M.METAL)
 for(let y of [1.721,1.954])k.front(0,y,.098,.722,.034,iron,M.METAL)
}
function eastRoom(q,l){
 const a=q.sub(east,-5.036,pi/2)
 a.box(0,1.512,.382,4.894,3.108,.981,stucco,M.STUCCO,13)
 gableCap(a,2.751,2.961,4.047,1.282,-.731,trim)
 reveal(a,l,0,1.502,1.973,1.418,.902,2,true)
 lamp(a,l,0,2.754,.918)
 // Small cantilevered hood at the high side window.
 reveal(a,l,-.121,5.246,1.638,.663,.066,2)
 reveal(a,l,-2.749,5.252,.586,.512,.073,1,true)
 const Y=(x,z)=>6.016-.397*z
 facet(a,[-1.313,-.026,1.087,-.026,1.087,.747,-1.313,.747],Y,shingle,M.SHAKE,.11,trim)
 a.box(-.113,5.716,.723,2.431,.132,.105,trim,M.PLANK)
 for(let x of [-.979,.786])a.beam([x,5.563,.064],[x,5.704,.578],.091,.077,trim,M.PLANK)
}
function building(q,l){
 q.box((east+west)/2,1.509,(depth+.023)*.5,west-east,3.089,.023-depth,stucco,M.STUCCO,15)
 q.box((east+west)*.5,4.42275,(depth-2.124)/2,west-east,2.7385,-2.124-depth,stucco,M.STUCCO,15)
 const soffit=(x,z)=>3.001-.357*(z-.547)
 facet(q,[east-.205,.547,west+.291,.547,west+.291,-2.329,east-.205,-2.329],soffit,shingle,M.SHAKE,.131,trim)
 q.box((east+west)*.5,2.932,.547,west-east+.623,.158,.132,trim,M.PLANK)
 for(let x of [east-.19,west+.269])q.beam([x,2.938,.55],[x,3.942,-2.31],.139,.114,trim,M.PLANK)
 roof(q,l)
 eastRoom(q,l)
 for(let s of [-1,1]){
  garage(q,l,s)
  porch(q,l,s)
  reveal(q,l,1.906*s,4.681,1.768,1.17,-2.068)
  reveal(q,l,8.846*s,4.661,1.726,1.181,-2.073,2,s>0)
  const t=q.sub(s*8.682,0)
  t.box(0,1.55,.32,4.013,3.075,.846,stucco,M.STUCCO,13)
  gableCap(t,2.397,3.026,3.85,1.153,-1.822,trim)
  reveal(t,l,0,1.651,1.914,1.893,.798,2,s<0)
  lamp(t,l,s*1.594,2.596,.791)
  downpipe(q,l,s*10.861,2.911,.203,0xb5a991)
 }
 const back=q.sub(0,depth,pi)
 for(let x of [-8.152,-4.752,-1.896,2.065,5.162,9.076]){
  reveal(back,l,x,4.526,1.826,1.118,.047,2,x>0)
  reveal(back,l,x,1.81,1.702,1.523,.082,2,x<0)
 }
}
function corner(f,l,g){
 const q=homeFrame(f)
 if(g){
  g.rect(q,(east+west)/2,depth*.5,west-east,-depth,.052)
  g.rect(q,east-.461,-5.036,.941,4.908,.044)
  for(let s of [-1,1])g.rect(q,8.682*s,.37,4.016,.82,.069)
 }else building(q,l)
 planting(f,l,g)
}
export const oxfordPair={...site(65722,corner,(f,g)=>corner(f,0,g),oxfordWalk),extra:cornerCars}
