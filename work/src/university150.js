// The L-shaped corner at High, 150–164 University. Distances follow
// the two ridges on the laser scan. Positive longitudinal distance goes
// behind the face. Local +Z points out from each glazed gable.
import {Frame} from './mesh.js'
import {M,pi,TAU,cos,sin,abs,tint,min,max,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {door,pane,silver,bronze,paper,iron} from './millwork.js'
import {glazing,glass,entry,room,counter,tablet,tracklights} from './display.js'
import {verve,verveWalls,vervePeople} from './verve.js'
import {sweet,mapleWalls,maplePeople} from './sweetmaple.js'

const X=-55.029,Z=11.445,A=3.014,U=7.839,V=7.901,H=12.752,Y=15.859,F=.162
const highX=-77.236,highZ=38.694
const avenue=b=>new Frame(b,X,Z,pi)
const high=b=>new Frame(b,highX,highZ,pi/2)
const stone=0xe4dbd3,putty=0xc0b6ae,join=0x82756b,limestone=0xd4c6b9,cream=0xe3d7c8
const metal=0x514747,sheet=0x9a8b84,alum=0x807879,brown=0x4c3325,oak=0xb57848
const slab=0xa79c8c,coal=0x363334,blue=0x4797c1,sky=0x66adca,slate=0x594c48
const strip=0x452c24,white=0xf5f2ed,lamp=0xffdea6
function roof(f,Z1,Z2,dormers){
 const peak=x=>Y-.497*abs(x)
 for(let s of [-1,1]){
  // Corrugated roofing runs over the second office tier. Truncate
  // hidden sides of the elevated front and rear gables along the pitch.
  let [z,t]=[Z1,Z2]
  const edge=7.42*s
  const a=f.p(0,Y,-z),b=f.p(0,Y,-t),c=f.p(edge,peak(edge),-t),d=f.p(edge,peak(edge),-z)
  if(s===1)f.b.quad(d,c,b,a,sheet,17)
  else f.b.quad(a,b,c,d,sheet,17)
  for(let i=0;i<(t-z)/.478;i++){
   let u=z+.478*i
   f.beam([0,Y+.044,-u],[edge,peak(edge)+.044,-u],.038,.056,alum,17)
  }
  for(let z of dormers){
   let q=f.sub(0,-z,-s*pi/2)
   // Small hipped dormers parallel the gabled end.
   q.box(0,14.576,3.113,2.156,1.148,.193,putty,17)
   pane(q,0,1.816,14.041,15.034,3,silver,16,1,3.215,0,.051,blue)
   q.b.quad(q.p(-1.296,15.174,3.31),q.p(1.296,15.174,3.31),q.p(1.223,15.547,.612),q.p(-1.223,15.547,.612),sheet,17)
   for(let d of [-1,1]){
    q.b.tri(q.p(1.178*d,15.201,3.25),q.p(1.178*d,14.139,3.25),q.p(1.178*d,15.599,.519),putty,17)
    q.beam([1.173*d,15.215,3.251],[1.173*d,15.586,.597],.082,.118,sheet,17)
   }
   q.box(0,15.167,3.298,2.578,.111,.112,sheet,17)
  }
 }
 f.box(0,Y,-(Z1+Z2)*.5,.225,.139,Z2-Z1,sheet,17)
}
function glazingBar(q,h,z,w,d,deep=false){
 q.box(0,h,z,w,d,deep?.281:.189,deep?alum:silver,17)
 if(deep)q.box(0,h,z+.151,w,.061,.031,cream,17)
}
function glassGable(f,l){
 // Glass bridge behind the two stone panels. A pair of rectilinear
 // metal frames at level two stands off from the darker glass.
 let q=f.sub(0,-1.151)
 const peak=x=>15.771-abs(x)*.463
 const height=peak(A)
 q.front(0,9.476,-.072,A*2+.104,9.842,sky,16)
 for(let s of [-1,1]){
  let a=q.p(s*A,14.396,-.072),b=q.p(0,14.396,-.072),c=q.p(0,15.793,-.072)
  f.b.tri(s>0?b:a,s>0?a:b,c,sky,16)
  q.beam([s*(A+.107),height,.038],[0,15.832,.038],.124,.159,stone,17)
  q.box(3.013*s,9.346,-.052,.149,10.019,.263,silver,17)
  // Return of the recessed curtain wall, above the recessed lobby.
  let r=q.sub(s*A,.586,s*pi/2)
  r.box(0,8.995,-.147,1.239,8.129,.229,stone,M.AGGREGATE)
  r.box(0,13.437,-.061,1.212,1.355,.156,stone,17)
  if(l){
   r.box(0,11.133,.019,1.222,.044,.041,join,17)
   r.box(0,9.154,.019,1.222,.031,.029,join,17)
  }
 }
 for(let j=-3;j<=3;j++){
  let x=A*j/4,h=peak(x)
  q.box(x,(h+4.507)*.5,.005,j%2?.043:.061,h-4.507,.107,alum,17)
 }
 for(let y of [4.629,6.2,7.736,9.293,10.836,12.397,13.939])
  glazingBar(q,y,.007,A*2+.072,.062,y===7.736||y===12.397)
 if(l)for(let side of [-1,1]){
  let v=q.sub(1.504*side,.071)
  for(let j=0;j<3;j++){
   let x=1.352-j*.179,h=7.751-j*.174
   for(let d of [-1,1]){
    v.box(x*d,(h+4.317)*.5,.148,.046,h-4.317,.18,metal,17)
    v.box(x*d,(h+4.329)*.5,.241,.028,h-4.328,.035,silver,17)
   }
   v.box(0,h,.148,x*2+.044,.075,.18,metal,17)
   v.box(0,h,.239,x*2+.045,.036,.041,silver,17)
  }
  v.box(-side*1.334,5.935,.389,.158,4.248,.355,metal,17)
  v.box(-side*1.334,5.957,.588,.111,4.204,.063,sheet,17)
 }
}
function bays(f,n,w,l,all=false){
 const k=w/n
 // Vertical panel seams and deep three-light aluminum windows with
 // separate transoms. The upper tone is cooled by a shallow awning.
 f.box(w*.5,8.347,-.483,w,8.887,.38,putty,M.AGGREGATE)
 for(let j=0;j<n;j++){
  const q=f.sub((j+.5)*k,0)
  const span=all?k-.776:min(2.874,k-.91)
  const a=(k-span)/2
  for(let s of [-1,1]){
   q.box(s*(span*.5+a*.5),8.311,-.121,a,8.855,.254,stone,M.AGGREGATE)
   if(l){
    q.box(s*(span*.5+.076),8.312,.016,.028,8.86,.031,putty,17)
    q.box(s*(k*.5-.009),8.331,.018,.018,8.784,.029,join,17)
   }
  }
  q.box(0,4.516,-.146,span,1.408,.311,stone,M.AGGREGATE)
  q.box(0,8.336,-.149,span,1.629,.314,stone,M.AGGREGATE)
  q.box(0,12.099,-.146,span,1.352,.313,stone,M.AGGREGATE)
  for(let base of [5.206,9.151]){
   q.box(0,base-.026,-.077,span+.056,.104,.279,silver,17)
   pane(q,0,span,base,base+2.321,3,silver,16,l,-.089,base+1.76,.049,base>8?0x95bad2:0x778f98)
   if(l){
    q.box(0,base+1.798,.079,span+.233,.051,.349,cream,17)
    q.box(0,base+2.307,-.034,span+.117,.082,.237,alum,17)
    for(let a of [-1,1])q.box(a*span*.139,base+1.982,-.021,.031,.55,.079,metal,17)
   }
  }
  if(l)for(let y of [4.22,5.184,7.551,8.482,9.119,11.512,12.665]){
   q.box(0,y,.021,k,.016,.017,join,17)
  }
  if(!all){
   q.box(0,11.953,.046,.184,.165,.072,putty,17)
   q.ball(0,11.953,.137,.043,silver,19)
  }
 }
 f.box(w*.5,H,-.117,w+.056,.098,.32,slate,17)
 f.box(w*.5,3.981,-.117,w,.24,.282,stone,M.AGGREGATE)
}
function entrance(f,l){
 glassGable(f,l)
 bays(f.sub(-U,0),1,U-A,l)
 bays(f.sub(A,0),1,V-A,l)
 // Suspended canopy over the recessed pair of shops.
 f.box(0,4.445,-.627,A*2+.038,1.103,.949,stone,M.AGGREGATE)
 f.box(0,4.836,-.138,A*2+.071,.052,.069,join,17)
 f.box(0,3.81,-.271,6.667,.127,2.381,metal,17)
 f.box(0,3.829,.942,6.782,.223,.16,slate,17)
 for(let s of [-1,1]){
  const q=f.sub(s*(A+.412),0)
  q.box(0,1.937,-.548,.841,3.889,1.153,stone,M.AGGREGATE)
  q.box(0,.455,-.531,.882,.631,1.206,slab,M.AGGREGATE)
  for(let y of [.795,1.893,3.011])q.box(0,y,-.522,.844,.019,1.181,join,17)
  f.box(3.105*s,3.816,-.162,.079,.165,2.32,strip,17)
  if(l){
   f.pipe([s*2.705,3.896,.876],[s*2.705,4.812,-.263],.024,metal,17,.024,6)
   f.pole(s*1.448,.383,3.709,.053,.117,white,20,.117,10)
  }
 }
}


function mainBlock(b,l){
 const f=avenue(b),h=high(b)
 roof(f,1.19,38.05,l?[4.432,10.156,15.693,21.331,27.052,32.748]:[])
 roof(h,1.158,22.2,l?[4.543,10.218,15.763]:[])
 entrance(f,l);entrance(h,l)
 f.box(0,11.75,-18.436,15.148,1.175,33.666,sheet,17)
 f.box(0,11.772,-36.216,5.752,.891,3.716,sheet,17)
 h.box(0,11.821,-11.851,15.039,.917,20.312,sheet,17)
 bays(f.sub(V,0,-pi/2),3,16.301,l,true)
 bays(h.sub(-7.793,-10.264,pi/2),2,10.264,l,true)
 // This return steps out above the connected courtyard to form a
 // narrow blue-glazed stair tower.
 let q=f.sub(V+2.021,-16.299)
 for(let p of [q,q.sub(2.021,-1.577,-pi/2)]){
  let w=p===q?4.042:3.155
  p.box(0,7.211,-.221,w,10.681,.255,stone,M.AGGREGATE)
  pane(p,0,w-.263,4.051,12.314,4,alum,16,l,-.046,8.081,.048,0x568eaf)
  for(let y=4.281;y<12.49;y+=1.312)glazingBar(p,y,0,w-.109,.061,false)
  p.box(0,12.516,0,w,.252,.241,stone,M.AGGREGATE)
 }
 q.box(0,12.471,-1.626,4.025,.101,3.221,stone,M.AGGREGATE)
 // Rear offices, loading dock and the alley side of the street block.
 q=f.sub(-U,-35.142,pi/2)
 bays(q,7,35.142,l)
 q.box(17.571,1.979,-.127,35.142,4.014,.248,slab,M.AGGREGATE)
 const alley=new Frame(b,-77.236,46.587)
 for(let [a,w,k] of [[0,19.193,4],[25.221,4.825,1]]){
  let s=alley.sub(a,0)
  bays(s,k,w,l)
  s.box(w/2,2.11,-.149,w,4.302,.277,stone,M.AGGREGATE)
  if(!l)continue
  for(let i=0;i<k;i++){
   let g=s.sub((i+.5)*w/k,0)
   if(!a&&(i===0||i===2))door(g,0,.093,1.44,2.643,metal,l)
   else{
    g.box(0,1.433,.017,w/k-.953,2.641,.121,0x79716b,17)
    for(let j=0;j<17;j++)g.box(0,.247+j*.152,.079,w/k-.931,.026,.037,metal,17)
   }
   if(l===2){
    g.box(0,2.951,.166,.614,.177,.311,metal,17)
    g.box(0,2.846,.221,.502,.036,.195,lamp,20)
    g.pole(-w/(2*k)+.151,.065,.161,3.791,.059,alum,17,.058,7)
   }
  }
 }
 let p=alley.sub(22.207,2.929)
 p.box(0,6.352,-1.442,6.053,12.642,2.996,putty,M.AGGREGATE)
 p.b.tri(p.p(-3.02,12.651,.036),p.p(3.02,12.651,.036),p.p(0,Y,.036),putty,M.AGGREGATE)
 for(let s of [-1,1]){
  p.b.tri(p.p(-3.02,12.645,.032),p.p(3.021*s,Y-1.436,.032),p.p(3.021*s,12.641,.032),stone,M.AGGREGATE)
  p.box(s*2.963,13.356,-1.415,.131,1.757,3.034,stone,M.AGGREGATE)
  p.box(s*2.876,1.509,.062,.192,3.028,.226,slate,17)
 }
 p.box(0,13.487,-.107,6.032,1.809,.326,stone,M.AGGREGATE)
 p.box(0,1.739,.109,5.549,3.311,.227,shadow,17)
 if(l){
  for(let i=0;i<22;i++)p.box(0,.239+i*.14,.227,5.276,.098,.079,alum,17)
  for(let s of [-1,1])p.pole(2.757*s,.576,.113,1.079,.087,0xb7953c,17)
  for(let y of [5.188,9.097])pane(p,0,4.628,y,y+2.298,4,metal,16,l,.099,y+1.846,.052,0x6493ac)
 }
}
const shadow=0x302f30
const oniGreen=0x9bcc4f,oniDark=0x345038,oniWood=0x956349
const onigillyBadge=()=>pic('rice seal',128,130,(g,w,h)=>{
 g.fillStyle='#f3f9e7';g.beginPath();g.arc(64,65,63,0,TAU);g.fill()
 g.lineCap=g.lineJoin='round';g.lineWidth=16
 g.strokeStyle='#8cc44c';g.beginPath();g.moveTo(64,22);g.lineTo(42,54);g.lineTo(86,54);g.closePath();g.stroke()
 textFit(g,'ONIGILLY',64,81,110,24,'Sans',798,'#619b3a',1)
 textFit(g,'Japanese Rice Balls',64,98,82,9,'Sans',582,'#619b3a',.5)
})
function cafeSet(q,l){
 for(let s of [-1,1]){
  let f=q.sub(s*.537,0,s*pi/2)
  f.box(0,.437,0,.371,.032,.376,oniGreen,17)
  f.box(0,.773,-.224,.382,.139,.038,oniGreen,17)
  if(l)for(let t of [-.162,.162]){
   f.beam([t,0,.184],[t,.808,-.228],.023,.022,oniGreen,17)
   f.beam([t,0,-.219],[t,.409,.169],.022,.022,oniDark,17)
   f.beam([t,.034,.161],[t,.711,-.265],.021,.019,oniGreen,17)
   f.beam([t,.011,-.204],[t,.711,.186],.021,.018,oniGreen,17)
  }
 }
 q.box(0,.739,0,.543,.035,.543,oniGreen,17)
}
function onigilly(f,l){
 let q=f.sub(-U,0)
 // Single picture window, two folding tables and the low wood blade.
 for(let side of [0,1]){
  let a=q.sub(.367+3.596*side,0)
  a.box(0,2.065,-.246,.791,3.979,.531,stone,M.AGGREGATE)
  a.box(0,.366,-.216,.817,.573,.612,slab,M.AGGREGATE)
 }
 q=q.sub(2.155,0)
 glazing(q,0,2.871,.681,4.11,3,0x938f84,l,-.097,3.125,.049,.283)
 q.box(0,.417,-.118,3.013,.523,.284,slab,M.AGGREGATE)
 sign(q,0,1.835,-.086,1.228,1.246,onigillyBadge())
 if(l)sign(q,0,1.103,-.083,2.436,.107,'HANDY  •  HEALTHY  •  YUMMY',paper,'Sans',715,3)
 for(let x of [-.962,.964])cafeSet(q.sub(x,.681,0,.147),l)
 let d=f.sub(-1.551,-1.158)
 entry(d,0,-.001,1.976,3.853,alum,l,'164',true,2.544)
 for(let s of [-1,1])glazing(d,1.235*s,.514,.218,3.853,1,alum,l,0,2.546,.048,.274)
 if(l){
  sign(d,-.468,1.782,.04,.388,.388,onigillyBadge())
  d.box(.796,1.043,.093,.286,.254,.042,0x617080,17)
  sign(d,.796,1.05,.119,.22,.115,'PULL',paper,'Sans',682,1)
 }
 for(let s of [-1,1]){
  let a=f.sub(-4.021,.689,s*pi*.5)
  a.box(0,3.182,0,1.473,.337,.093,oniWood,12)
  sign(a,0,3.181,.054,1.346,.261,'ONIGILLY',oniGreen,'Sans',790,3)
  a.box(0,3.358,.046,1.527,.044,.058,iron,17)
  a.box(0,3.026,.046,1.527,.04,.049,iron,17)
 }
 for(let z of [.183,1.226])f.pole(-4.023,z,3.347,.56,.014,iron,17)
 let inner=f.sub(-4.031,0)
 inner.box(0,.1,-5.442,7.747,.126,10.897,0x7f796f,M.STAINED)
 inner.box(0,3.951,-5.483,7.601,.174,10.988,white,1)
 inner.box(0,2.039,-10.678,7.835,4.066,.181,white,1)
 inner.box(-3.719,2.066,-5.324,.133,4.131,10.595,white,1)
 inner.box(3.94,2.068,-5.988,.137,4.134,9.935,white,1)
 let v=inner.sub(-.112,-6.73)
 counter(v,6.748,1.111,.841,oniWood,white)
 for(let j=0;j<6;j++){
  let p=v.sub((j-2.5)*.891,-1.053)
  p.box(0,2.557,0,.875,.672,.079,coal,17)
  p.box(0,2.553,.041,.831,.616,.023,0xb0ddec,20)
  if(!l)continue
  for(let k=0;k<3;k++){
   let t=p.sub((k-1)*.255,.058)
   t.disk(0,2.588,0,.113,.111,white,0,10)
   t.disk(0,2.581,.003,.079,.08,[oniDark,0xb1794a,0xd2774d][(j+k)%3],0,10)
   for(let h=0;h<3;h++)t.box(0,2.451-.033*h,.004,.159,.017,.005,coal,17)
  }
 }
 if(!l)return
 counter(v.sub(0,-3.122),6.473,1.13,.937,paper,alum)
 for(let i=0;i<3;i++)tracklights(inner,0,-2.261-i*3.134,3.693,6.617,6,l,silver)
 tablet(v,-.862,.131,1.121,l)
 for(let x of [-2.331,-1.618,.723,1.379,2.193]){
  let q=v.sub(x,-.13)
  q.box(0,1.179,0,.551,.081,.47,slate,17)
  for(let j=-1;j<=1;j++){
   let a=q.sub(.148*j,0)
   a.b.tri(a.p(-.058,1.221,.027),a.p(.058,1.221,.027),a.p(0,1.329,.027),white)
   a.box(0,1.249,.021,.058,.059,.018,oniDark,1)
  }
 }
 for(let x of [-2.466,-.543,2.333])for(let z of [-1.473,-4.056]){
  let p=inner.sub(x,z,0,.16)
  p.pole(0,0,.703,.043,.346,white,0,.348,15)
  p.pole(0,0,.019,.709,.033,alum,17,.036,6)
  for(let s of [-1,1]){
   let g=p.sub(s*.576,0,s*pi*.5)
   g.box(0,.417,0,.422,.048,.42,white)
   for(let j=-1;j<=1;j++)g.box(.135*j,.642,-.215,.053,.471,.042,white,17)
   g.box(0,.874,-.221,.433,.065,.04,white)
   for(let u of [-.169,.169])for(let d of [-.169,.169])g.box(u,.206,d,.032,.413,.032,alum,17)
  }
 }
}


export function university150(b,r,l){
 let f=avenue(b)
 mainBlock(b,l)
 onigilly(f,l)
 verve(f,l)
 sweet(f,high(b),l)
}
export function walls150(g){
 const a=avenue(null)
 g.rect(a,-U+.376,-5.803,.753,11.603)
 g.rect(a,-5.775,-5.51,3.562,10.967)
 g.rect(a,-3.442,-.558,.811,1.158)
 g.rect(a,-1.998,-5.973,3.796,9.871)
 g.rect(a,-3.976,-13.538,7.721,5.461)
 for(let x of [-.962,.964])g.rect(a,2.155-U+x,.671,1.563,.617)
 verveWalls(g,a)
 mapleWalls(g,a,high(null))
}
export function people150(at,out){
 let f=avenue(null).sub(0,0,0,F)
 if(out){
  for(let [x,d] of [[-.962,1],[.964,-1]])at(f,2.155-U+x+d*.537,.681,d===1?pi:0,0,d===1?26:21)
 }else{
  let q=f.sub(-4.031,0)
  for(let [x,z,d,k] of [[-2.466,-1.473,1,33],[-2.466,-1.473,-1,22],[2.333,-4.056,-1,30],[-.543,-4.056,1,27]]){
   at(q,x+d*.576,z,d===1?pi:0,0,k)
  }
  at(q,-.768,-7.861,1.452,1,45)
  at(q,2.531,-7.816,1.171,1,47)
  at(q,1.715,-5.667,-1.366,2,27)
 }
 vervePeople(at,f,out)
 maplePeople(at,f,out)
}

