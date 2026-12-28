// Everett House, 360 Everett Avenue. Five floors behind the brise-soleil,
// a taller south wing and a sixth-floor home opening onto the roof deck.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {pots} from './garden.js'
import {pair} from './eastHomeParts.js'
import {slider,bars,bistro,gardenChair} from './eastEverettParts.js'
import {cx,lobby,ground,gate,walls360} from './eastEverett360Plan.js'
import {everettBeds,everettDrive,rearCourt} from './eastEverett360Garden.js'

const shell=0xe6dfcb,stucco=0xf1e9d6,slab=0xe8e2d1,gray=0xb3b3a5,light=0xf2eee4
const oak=0x865030,bronze=0x574c42,shade=0x72533d,rails=0x353638,ash=0x736956
const h=pi/2,m=M.METAL,deck=0xb8ac9c,trim=0xa9a99d,stone=0xe5dbc9
const step=2.598,base=i=>ground+i*step
const south=271.4745,front=-266.557,back=-229.346,northEave=14.374,southEave=17.147
const frontLeft=261.353
const ext=(f,x,X,z,Z,b,t,c,mat=M.STUCCO,faces=15)=>f.box((x+X)/2,(b+t)/2,(z+Z)/2,X-x,t-b,Z-z,c,mat,faces)

function block(f){
 // The three residences on a typical floor meet around a service core.
 // Leave a break in the street-facing wall for the entry under the shade.
 ext(f,frontLeft,gate,front,-247.596,.089,northEave,shell,M.STUCCO,13)
 const north=f.sub(cx,front,pi)
 for(let [x,X] of [[frontLeft,270.011],[273.051,gate]])
  north.front(cx-(x+X)/2,7.23,0,X-x,14.289,stucco,M.STUCCO)
 north.front(0,9.068,0,3.044,10.562,stucco,M.STUCCO)
 ext(f,265.832,277.117,-247.593,back,.113,southEave,shell,M.STUCCO)
 ext(f,265.831,277.118,-253.222,-247.592,14.316,southEave,stucco)
 // Thin slabs cantilever beyond the pale walls. The roof terrace and
 // elevator cap project above the front wing, behind its flush parapet.
 ext(f,260.817,282.163,-267.041,-255.489,northEave-.152,northEave+.061,slab,M.STUCCO,63)
 ext(f,259.817,283.226,-255.491,-247.273,northEave-.148,northEave+.058,slab,M.STUCCO,63)
 ext(f,268.207,274.862,-268.226,-266.248,northEave-.183,northEave+.069,slab,M.STUCCO,63)
 ext(f,264.901,278.029,-253.414,-229.296,southEave-.16,southEave+.111,slab,M.STUCCO,63)
 ext(f,265.283,277.561,-229.381,-226.969,southEave-.151,southEave+.109,slab,M.STUCCO,63)
}
function lantern(q,l){
 q.box(0,.127,.042,.135,.256,.083,bronze,m)
 q.box(0,.098,.086,.114,.176,.062,0xffdfa3,M.GLOW)
 if(l>1)for(let y of [.026,.118,.214])q.box(0,y,.131,.119,.014,.098,bronze,m,29)
}
function entrance(f,l){
 const w=3.038,p=f.sub(cx,lobby,pi),b=ground,t=base(1)-.258
 const H=t-b
 // Dim vestibule, lamps and a grille of wooden slats behind the glass.
 p.box(0,b-.124,-1.604,w+.006,.239,3.295,0x99806a,M.TRAVERTINE)
 p.box(0,t-.017,-1.616,w+.023,.081,3.281,0xb6875b,M.PLANK)
 p.box(0,b+H/2,-3.123,w,H,.175,0x63402e,M.PLANK)
 p.front(-.523,b+1.043,-3.027,1.393,1.948,0x443427,M.METAL)
 p.front(-.521,b+1.038,-3.018,1.297,1.854,0xa99a83,M.METAL)
 p.box(-.524,b+.515,-1.425,.811,.943,.459,0x5a4330,M.PLANK)
 p.box(-.526,b+.973,-1.427,.939,.063,.511,0xd4c7ab,M.STONE)
 if(l){
  p.box(-.516,b+.526,-1.189,.707,.692,.046,0xab926b,M.PLANK,29)
  p.front(-.529,b+.703,-1.163,.469,.041,0xe3d8ab,M.METAL)
  for(let i=0;i<3;i++)p.box(-.613,b+1.027+i*.023,-1.298,.291,.021,.166,0xe3dab9,M.MATTE)
  p.pole(.778,-1.471,t-.317,.294,.012,0x46392a,m)
  p.pole(.778,-1.471,t-.604,.321,.188,0xffdd99,M.GLOW,.168,14)
  p.front(-.521,b+1.048,-3.013,.012,1.83,bronze,m)
  pots(p,1.073,-2.413,rng(601),l,.998,0xe8c882,b+.016)
 }
 const c=0x604131,gold=0xb69b5c
 for(let s of pair){
  const q=p.sub(s*1.519,.426,s*h)
  q.front(0,b+H/2,0,1.931,H,oak,M.PLANK)
  p.box(s*1.624,b+H/2,-1.476,.226,H,3.086,c,M.PLANK,15)
  p.box(s*.49,b+H/2,.016,.062,H,.071,bronze,m)
  p.box(s*1.447,b+H/2,.028,.084,H,.097,gold,m,29)
  p.box(s*1.138,b+H/2,-.012,.576,H,.082,c,M.PLANK,29)
  if(l){
   p.box(s*.967,b+1.126,.071,.183,.348,.086,0x362b22,m)
   p.front(s*.967,b+1.176,.118,.147,.084,0x988b61,m)
   for(let i=0;i<6;i++)p.front(s*.967,b+.998+i*.019,.117,.113,.012,0x66573f,m)
   for(let i=0;i<11;i++)p.box(s*1.507,b+H*.49,.127*i,.072,H-.044,.115,i%2?c:oak,M.PLANK,29)
  }
 }
 for(let [x,W] of [[-.661,.291],[0,.933],[.661,.291]]){
  glass(p,x,W,b+.008,t-.01,-.014,.52)
  p.box(x,b+.089,.002,W,.155,.074,c,m)
  p.box(x,t-.042,.011,W,.096,.062,c,m)
 }
 p.box(.397,b+1.032,.091,.038,.661,.052,gold,m)
 for(let y of [.739,1.327])p.box(.397,b+y,.058,.049,.046,.105,gold,m)
 p.flat(0,b+.009,.507,1.741,.876,0x583f30,M.FABRIC)
 // Each limestone jamb has horizontal joints only. The house number
 // sits on the upper left slab, not on the glass.
 for(let s of pair){
  const q=f.sub(cx+2.417*s,-266.904,pi)
  q.box(0,b+.96,-.599,1.793,2.674,1.198,stone,M.TRAVERTINE,29)
  for(let i=1;i<5;i++)q.front(0,b-.283+i*.557,.007,1.791,.011,0x9c8f7d,m)
  if(s===1){
   sign(q,0,b+1.692,.018,.644,.253,'360',0x41352e,'Sans',641,1.03)
   if(l===2)sign(q,.009,b+1.68,.01,.645,.254,'360',0x9b876f,'Sans',641,1.03)
  }
 }
 const beam=base(1)-.266
 f.box(cx,beam,-266.517,6.755,.182,3.253,0xad613a,M.STUCCO)
 f.box(cx,beam+.093,-266.737,6.812,.135,3.122,slab,M.STUCCO)
 if(l)for(let j=-2;j<=2;j++){
  const x=cx+1.079*j
  f.pole(x,-267.351,beam-.123,.061,.117,ash,m,.122,9)
  f.pole(x,-267.351,beam-.13,.017,.087,0xffe4ab,M.GLOW,.094,9)
 }
}
function frontal(f,l){
 const screen=f.sub(cx,front,pi)
 for(let i=0;i<5;i++){
  const b=base(i),t=b+step
  for(let s of pair){
   const x=s===1?279.341:263.607
   const q=f.sub(x,front,pi)
   slider(q,l,3.917,b+.077,t-.281,3,1700+i+100*s,gray,.708)
   q.box(0,t-.183,.221,4.138,.098,.487,slab,M.STUCCO,63)
   q.box(0,b+.041,.087,4.038,.109,.231,trim,m)
   if(l){
    for(let u of pair)q.box(u*1.983,b+1.189,.146,.073,2.214,.251,slab,m,29)
    const v=screen.sub(s*4.335,0)
    slider(v,l,1.142,b+.242,t-.133,1,2800+i+181*s,gray)
    v.box(0,b+1.204,.207,1.207,2.331,.054,0xc4bba7,M.BLINDS)
    for(let j=0;j<12;j++)v.box(0,b+.224+j*.176,.269,1.133,.042,.096,light,M.METAL,61)
    for(let u of pair)v.box(.616*u,b+1.24,.147,.045,2.489,.297,slab,m,29)
   }
  }
  if(i===0)continue
  screen.box(0,b-.092,.655,6.489,.151,1.484,slab,M.STUCCO)
  slider(screen.sub(-1.579,.134),l,2.648,b+.048,t-.209,2,2600+i,trim,0,true)
  slider(screen.sub(1.579,.138),l,2.642,b+.048,t-.207,2,2605+i,trim,0,true)
  if(l===2&&i===2)pots(screen,2.684,.732,rng(1041),l,.847,0xcc6756,b+.004)
 }
 // One continuous bank of gray-bronze sun blades, returning along
 // the two sides. Narrower, lighter blades flank it on both sides.
 for(let s of pair){
  screen.box(s*3.002,9.173,1.352,.057,10.148,.089,bronze,m,31)
  screen.box(s*.071,9.198,1.299,.058,10.167,.073,bronze,m,31)
  if(l)screen.box(s*1.641,9.184,1.321,.048,10.212,.082,gray,m,31)
 }
 for(let j=0;j<40;j++){
  const y=4.142+j*.2548
  screen.box(0,y,1.476,6.289,.069,.207,tint(ash,1.016),m)
  if(!l)continue
  for(let s of pair)screen.box(s*3.057,y,.779,.174,.066,1.299,ash,m,63)
  if(l===2)screen.box(0,y+.027,1.578,6.257,.023,.014,tint(ash,1.197),m,31)
 }
 for(let s of pair){
  const q=screen.sub(s*4.776,.016)
  q.box(0,.846,.01,3.85,1.199,.104,0x675e4e,M.SPLITFACE,29)
  if(l)for(let i=0;i<17;i++)q.box((i-8)*.216,.797,.076,.053,.999,.033,gray,m,29)
 }
}

// Shallow end terraces sit above the garage. High, narrow casements
// admit daylight to the rooms between those terraces and the street.
function frontSide(f,l,s){
 const x=s===1?gate:frontLeft,p=f.sub(x,-260.393,-s*h)
 for(let i=0;i<5;i++){
  const b=base(i)
  for(let [z,w] of [[-262.971,1.356],[-259.092,2.279],[-256.665,.792]]){
   const q=p.sub((-260.393-z)*s,0)
   slider(q,l,w,b+1.064,b+2.162,w>1?2:1,i*61+Math.round(w*10)+s*5,trim)
  }
  if(l){
   p.front(.722*s,b-.073,.009,10.619,.009,gray,m)
   p.box(s*5.977,b+1.117,.023,.075,2.548,.113,slab,M.STUCCO,29)
  }
 }
 // The broad gate faces the narrow drive. One end wraps out over the
 // side passage. The first full-depth balcony is on the floor above.
 const z=-251.532,q=f.sub(x,z,-s*h)
 const y0=s===1?1:0,w=7.615,depth=1.612
 for(let i=y0;i<5;i++){
  const b=base(i)
  q.box(0,b-.087,.811,w+.064,.192,depth+.102,slab,M.STUCCO)
  q.flat(0,b+.013,.855,w-.106,depth-.044,deck,M.STONE)
  slider(q.sub(-1.671,0),l,3.601,b+.044,b+2.285,3,1100+s*80+i,trim,0,true)
  slider(q.sub(2.096,0),l,2.794,b+.086,b+2.276,2,1750+s*30+i,gray,.573)
  bars(q.sub(0,depth,0,b+.011),l,w,1.023,rails,.114)
  for(let k of pair)bars(q.sub(k*w*.5,.879,h,b+.013),l,depth-.2,1.024,rails,.112)
  if(!l)continue
  if((i+4*s)%3===0)gardenChair(q.sub(.631,.72,.311,b+.023),l,bronze,0x9eac94)
  if(i===2&&s<0)bistro(q.sub(-2.516,.855,0,b+.028),l,oak,bronze)
  if(l===2&&(i+s)%3!==0)pots(q,-3.186,.839,rng(i*14+39),l,.913,0xe6bf76,b+.018)
 }
 if(s===1)return
 const t=q.sub(0,-.103)
 t.box(0,.78,.881,w,1.297,1.693,0x967356,M.SPLITFACE,29)
 if(l)for(let j=-13;j<=13;j++){
  const u=.254*j
  t.box(u,.835,1.749,.142,.582,.083,gray,m,29)
  t.box(u,.848,1.797,.056,.509,.019,rails,m,29)
 }
}
function rearRooms(f,l){
 const rear=f.sub(south,back)
 for(let s of pair){
  // The solid spine of the rear wing separates two short side decks.
  const q=f.sub(s===1?277.117:265.832,-238.518,-s*h)
  for(let i=0;i<6;i++){
   const b=base(i),H=b+2.196
   for(let [u,w]of [[-3.623,2.291],[1.248,2.736]])
    slider(q.sub(u*s,0),l,w,b+1.032,H,2,1000+Math.round(u*35)+i+s*241,gray)
   for(let k of pair){
    const v=q.sub(k===1?7.487:-7.183,0)
    slider(v,l,k===1?2.516:3.341,b+.093,H,2,2105+i+23*k+57*s,gray,0,true)
    const w=k===1?2.907:3.742
    v.box(0,b-.089,.358,w,.167,.929,slab,M.STUCCO)
    bars(v.sub(0,.786,0,b),l,w-.094,1.022,rails,.122)
    if(l)for(let sg of pair)bars(v.sub(sg*(w*.5-.045),.396,h,b),l,.718,1.022,rails,.118)
   }
   if(l){
    q.front(0,b-.093,.003,18.109,.015,trim,m)
    q.box(.501*s,b+1.143,.035,.137,2.568,.119,slab,M.STUCCO,29)
    q.box(-5.006*s,b+1.141,.046,.133,2.571,.121,slab,M.STUCCO,29)
   }
  }
  const u=f.sub(south+s*3.381,-247.596)
  for(let i=0;i<5;i++){
   const b=base(i)
   slider(u.sub(4.076*s,0),l,2.923,b+.469,b+2.131,3,1776+s*11+i,gray,.533)
  }
 }
 for(let i=0;i<6;i++){
  // Broad south-facing living room terrace looking over the pool.
  const b=base(i),q=rear.sub(0,0,0,b)
  q.box(0,-.092,1.038,11.449,.16,2.646,slab,M.STUCCO)
  q.flat(0,-.006,1.17,11.313,2.295,deck,M.TILE)
  for(let s of pair)slider(q.sub(2.817*s,0),l,5.317,.074,2.327,4,2041+i+61*s,trim,0,true)
  if(i>0){
   bars(q.sub(0,2.319),l,11.267,.985,rails,.119)
   for(let s of pair)bars(q.sub(s*5.634,1.073,h),l,2.416,.982,rails,.121)
  }else{
   // A masonry garden wall screens the unit immediately above the water.
   q.box(0,.236,2.268,11.413,.521,.217,stone,M.SPLITFACE,63)
   q.box(0,.511,2.267,11.493,.05,.266,light,M.STONE)
   bars(q.sub(0,2.26,0,.535),l,11.181,.532,rails,.106)
  }
  if(!l)continue
  const R=rng(6831+i*144),s=i%2?-1:1
  const x=s*R.b(1.624,3.414)
  bistro(q.sub(x,1.215),l,i%3?oak:0xd3c5a5,bronze,.711,.429)
  for(let a of pair)gardenChair(q.sub(x+.851*a,1.049,a*1.104),l,bronze,i%3?0xbbc4b7:0x778972)
  for(let j=0;j<3;j++){
   if(l===1&&j!==0)continue
   const k=j===0?1:-1
   pots(q,-s*k*(5.049-j*.207),R.b(.427,1.717),R,l,R.b(.62,1.14),j%2?0xc56139:0xdfc689,.013)
  }
  lantern(q.sub(0,.172,0,1.61),l)
 }
}
function roofHouse(f,l){
 const y=14.486,p=f.sub(south,-253.222,pi)
 // A rectangular outdoor room sits forward of the penthouse glazing.
 // The inner edge of its guardrail turns at the corner of the lift box.
 f.box(271.561,y-.019,-256.403,11.491,.053,6.381,0x9d8b74,M.SLATE,31)
 for(let j=0;j<2;j++){
  const q=p.sub(j?-3.952:3.945,0)
  slider(q,l,3.308,y+.113,southEave-.141,3,6314+j,trim,.0,true)
 }
 f.box(271.438,y+1.368,-254.694,2.198,2.627,2.968,slab,M.STUCCO,31)
 f.box(271.439,17.161,-254.715,2.445,.14,3.312,light,m)
 f.box(272.112,17.306,-253.083,1.244,.22,1.211,gray,m)
 const cap=f.sub(274.141,-246.226)
 cap.box(0,17.978,0,5.289,1.487,5.138,0xdcd6be,M.STUCCO,31)
 cap.box(0,18.723,0,5.415,.096,5.211,slab,m)
 cap.box(.369,18.917,-.457,1.21,.307,1.301,0xa8a292,m,31)
 if(!l)return
 for(let s of pair)bars(p.sub(s*5.633,3.131,h,y+.031),l,6.12,1.06,gray,.131)
 bars(p.sub(0,6.214,0,y+.02),l,11.237,1.077,gray,.129)
 bistro(p.sub(3.014,3.441,0,y+.061),l,slab,bronze,.747,.573)
 for(let k=0;k<4;k++){
  const a=k*h
  gardenChair(p.sub(3.014+Math.sin(a),3.441-Math.cos(a),a,y+.062),l,gray,0xa99672)
 }
 for(let x of [266.423,268.018,273.856,276.632])
  pots(f,x,-259.071,rng(x*51),l,1.13,0xb68f4c,y+.011)
 // Retain the isolated vents and the roof fans seen above the taller wing.
 for(let [x,z]of [[269.697,-251.928],[275.661,-235.78],[268.515,-243.167]]){
  f.box(x,17.427,z,1.156,.393,1.134,0xe0ddcc,m,31)
  f.pole(x,z,17.621,.074,.479,ash,m,.436,13)
  if(l===2)for(let j=-4;j<=4;j++)f.box(x+j*.096,17.703,z,.021,.035,.773,gray,m)
 }
}
export function everett360(b,r,l,g){
 const f=new Frame(b)
 if(g)return walls360(f,g)
 block(f)
 entrance(f,l)
 frontal(f,l)
 for(let s of pair)frontSide(f,l,s)
 rearRooms(f,l)
 roofHouse(f,l)
 everettBeds(f,l)
 everettDrive(f,l)
 rearCourt(f,l)
}
