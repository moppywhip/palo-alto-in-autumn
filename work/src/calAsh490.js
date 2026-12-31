// 490 California. Each vertical runs through the two office levels.
// The lower courtyard is open through the first flight and around the
// bend to a recessed upstairs door. One plan drives steps and walking.
import {M,pi,tint,rng,sin,cos} from './palette.js'
import {sign,pic} from './atlas.js'
import {room,entry,glazing,counter,tablet} from './display.js'
import {bush,tuft} from './garden.js'
import {square} from './willowApproachCraft.js'
import {ash,apron,site,solids,wall,outline} from './calAshPlan.js'
import {service,shutter,downpipe,pane,units,ink,aluminum,sash,cedar,enamel} from './calAshMasonry.js'
import {bay,edgeLights,counterSign} from './calAshShop.js'
import {chair} from './calAshPatios.js'
import {northbound} from './calYaleTransit.js'

const W=30.963,D=21.604,post=.544,Q=(W-post)/9,axis=i=>post*.5+i*Q
const front=f=>f.sub(-177.549,-13.945,.0076)
const terra=0xb76245,recess=0x974c38,top=0xc1734f,grout=0xd89c7b,clay=0xa85b42,beige=0xd5bf9f
const steel=0x7b8282,pale=0xe6daca,sky=0x4d626c,slate=0x393d42,trim=0x555351
const sill=.159,y1=1.241,y2=4.309,run=1.735,run2=5.379,N=6,M2=18
const bottomX=8.182,leg=bottomX+run,side=11.422,lip=-.548,bend=-2.217,high=bend-run2,end=-9.21
const floor=apron(),k=front(ash(null))
function slab(x,X,z,Z,y,c=beige,m=M.TRAVERTINE,base=.042){
 floor.put(k,square((x+X)/2,(z+Z)/2,X-x,Math.abs(Z-z)),y,c,m,base)
}
slab(.027,W-.062,.129,-.751,sill)
// Infill between the back edge of the El Camino sidewalk and the
// terrace wall. Existing through pavement is at .139 m.
slab(-1.698,.179,-.277,-D-.506,.143,0xbbb4a3,M.CONCRETE)
floor.slab(-179.203,-178.111,-30.177,-28.965,0x6a513d,M.SOIL,.152)
slab(7.113,13.953,.126,end-.028,sill+.004)
slab(W-3.557,W-.318,-.73,-1.773,sill+.002)
slab(.136,W+.057,-D,-D-.561,.154,0xb9a992,M.CONCRETE)
slab(-.032,2.269,-D+3.717,-D-.034,.157,0xa46553,M.BRICK)
slab(W+.046,W+.713,-D-.541,-.747,.151,0xcbbcad,M.CONCRETE)
for(let i=0;i<N;i++)
 slab(bottomX+i*run/N,bottomX+(i+1)*run/N,lip,bend,sill+(y1-sill)*(i+1)/N,beige,M.TRAVERTINE,.152)
slab(leg,side,lip,bend,y1,beige,M.TRAVERTINE,.151)
for(let i=0;i<M2;i++)
 slab(leg,side,bend-run2*i/M2,bend-run2*(i+1)/M2,y1+(y2-y1)*(i+1)/M2,beige,M.TRAVERTINE,.151)
slab(leg,side,high,end,y2,beige,M.TRAVERTINE,.155)

function rail(q,l,a,b,h=1.006,n=3,c=steel){
 const at=(t,u)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])+u,a[2]+t*(b[2]-a[2])]
 const line=(p,P,r)=>q.pipe(p,P,r,c,M.METAL,r,l===2?6:4,false)
 for(let i=0;i<=n;i++)line(at(i/n,-.091),at(i/n,h),.032)
 line(at(0,h),at(1,h),.034)
 if(l)for(let i=1;i<(l===2?5:3);i++)line(at(0,h*i/(l===2?5:3)),at(1,h*i/(l===2?5:3)),.013)
}
function stairs(q,l){
 const step=0xa6937c,x1=axis(2)+post*.5,x2=axis(4)-post*.5
 q.box((x1+x2)/2,5.809,end-.121,x2-x1,11.612,.268,clay,M.STUCCO,13)
 q.box(x1-.121,5.814,end/2,.249,11.667,-end,recess,M.STUCCO,5)
 q.box(x2+.103,5.817,end/2,.232,11.676,-end,recess,M.STUCCO,8)
 q.box((x2+side)/2,1.601,-3.614,x2-side,3.217,.17,recess,M.STUCCO,13)
 q.box((x2+side)/2,3.856,-5.316,x2-side,1.352,7.821,recess,M.STUCCO,61)
 q.box((side+leg)/2,6.134,end-1.283,1.918,3.901,2.253,0x674635,M.PLANK,1)
 q.box(9.016,7.975,-1.529,3.611,.297,2.248,clay,M.STUCCO,63)
 if(!l)return
 for(let i=0;i<N;i++){
  const x=bottomX+run*i/N,y=sill+(y1-sill)*(i+1)/N
  q.box(x+.019,y+.003,(lip+bend)/2,.043,.016,lip-bend,step,M.STONE,29)
 }
 for(let i=0;i<M2;i++){
  const z=bend-run2*i/M2,y=y1+(y2-y1)*(i+1)/M2
  q.box((leg+side)/2,y+.009,z-.02,side-leg,.023,.042,step,M.STONE,29)
 }
 // A modest raised cheek under the landing sign, with a brushed rail
 // on each of the stair runs and anchor posts at the bend.
 q.box((side+leg)/2,.693,lip+.034,side-leg,1.098,.087,terra,M.STUCCO,29)
 for(let z of [lip+.037,bend])rail(q,l,[bottomX,sill+.15,z],[leg,y1,z],.987,2)
 rail(q,l,[leg,y1,lip+.036],[side,y1,lip+.036],.987,1)
 rail(q,l,[side,y1,lip+.031],[side,y1,bend],.987,1)
 for(let x of [side,leg]){
  rail(q,l,[x,y1,bend-.061],[x,y2,high],1.01,4)
  rail(q,l,[x,y2,high-.042],[x,y2,end],1.01,1)
 }
 // A second flight two storeys up can be seen through the open
 // front grid and from the landing. It is behind the guard rail.
 for(let i=0;i<20;i++){
  const z=high+i*.267,y=y2+.192*(i+1)
  q.box(8.422,y-.087,z,1.774,.207,.298,0xa8846a,M.TRAVERTINE,47)
 }
 for(let x of [7.608,9.257])rail(q,l,[x,y2,high],[x,8.131,-2.369],.99,4)
 rail(q,l,[7.355,8.128,-.547],[10.822,8.128,-.547],.95,3)
 const a=q.sub((side+leg)/2,end+.023,0,y2-.157)
 service(a,l,0,.024,0x57544b,1.24,2.392)
 pane(a,l,0,1.683,.083,.654,1.096,steel,0x404f54)
 const lobby=q.sub((x2+side)/2,-3.478)
 entry(lobby,0,0,1.827,3.15,slate,l,'490',true,2.434,.164,true)
 q.box(12.514,3.156,-1.973,1.978,.088,2.909,0x9f836c,M.STUCCO,33)
 for(let [x,z,y]of [[12.573,-2.19,3.09],[8.417,-1.837,7.778],[10.508,-7.222,8.994]]){
  q.box(x,y,z,.283,.067,.49,steel,M.METAL)
  q.box(x,y-.034,z,.231,.041,.436,0xffe9b2,M.GLOW,47)
 }
 q.box(10.533,1.731,-.402,1.288,.824,.068,slate,M.METAL,31)
 q.front(10.533,1.737,-.363,1.221,.767,enamel,M.MATTE)
 sign(q,10.533,1.852,-.357,.723,.207,'490',ink,'Sans',750,3)
 sign(q,10.533,1.613,-.357,.994,.106,'CALIFORNIA',ink,'Sans',650,3)
 const below=q.sub(7.786,-2.232)
 below.box(.593,1.331,-.121,2.434,2.656,.211,clay,M.STUCCO,13)
 below.box(.592,2.691,-.083,2.441,.096,.381,beige,M.CONCRETE,31)
 below.box(.592,3.375,-.25,2.441,1.441,.164,clay,M.STUCCO,13)
 below.box(.592,4.111,-.25,2.452,.121,.418,beige,M.CONCRETE,31)
}
function stepWalls(q,g){
 const a=axis(2)+post*.5,b=axis(4)-post*.5
 solids(g,q,[[0,a,0,-D+3.68],[2.237,a,-D+3.68,-D],
  [0,.562,-D,-D+.582],[.979,2.248,-D+2.64,-D+3.697],
  [b,W-Q,.01,-D],[W-Q,W,-1.563,-D],
  [a,b,end,-D],[a,leg,bend,end],[side,b,-3.419,end],[W-.557,W,0,-1.633]])
 for(let [x,z,X,Z]of [[bottomX,lip,side,lip],[side,lip,side,end],[bottomX,bend,leg,bend],[leg,bend,leg,end]])wall(g,q,x,z,X,Z,.047)
}
// Glazed terracotta is emphasized along the parts visible at eye level.
// Opaque infill behind the office grid alternates with lowered blinds.
function grid(q,l,width,n,omit,side=false,camino=false){
 const pitch=(width-post)/n,ax=i=>post*.5+pitch*i,slot=pitch-post
 const fld=side?0xb2674b:terra
 for(let i=0;i<=n;i++){
  const x=ax(i)
  const raised=!side?[1,3,5,7].includes(i):camino?!!(i%2):i>0&&i<3
  if(raised)q.box(x,7.817,-.316,post,7.424,.638,fld,M.STUCCO,15)
  else q.box(x,5.74,-.317,post,11.603,.636,fld,M.STUCCO,15)
  if(l===2&&(!side||camino)){
   const y=raised?4.001:0
   q.front(x,(11.529+y)/2,.01,.012,11.529-y,grout,M.STUCCO)
   for(let j=Math.ceil(y/.285);j<40;j++)q.front(x,(j+1)*.282,.012,post-.004,.01,grout,M.STUCCO)
  }
 }
 for(let a of [4.006,7.632,11.309]){
  q.box(width/2,a,-.266,width,.537,.56,fld,M.STUCCO,61)
  if(l===2&&(!side||camino)){
   q.front(width/2,a,.022,width,.014,grout,M.STUCCO)
   for(let i=1,n=Math.round(width/.282);i<n;i++)q.front(width*i/n,a,.019,.01,.531,grout,M.STUCCO)
  }
 }
 const R=rng(n+q.x)
 for(let i=0;i<n;i++)for(let j=0;j<2;j++){
  if(omit(i,j))continue
  const x=ax(i+.5),y=j?9.474:5.82,h=j?3.171:3.137
  q.box(x,y,-.304,slot+.034,h,.167,trim,M.METAL,45)
  const glass=q.sub(x,-.215)
  if(!l){
   glass.front(0,y,0,slot-.015,h-.031,sky,M.WINDOW)
   continue
  }
  glass.box(0,y,.028,.064,h,.066,steel,M.METAL,13)
  glass.box(0,y,.018,slot,.064,.064,steel,M.METAL,45)
  for(let s of [-1,1]){
   const x=s*slot*.25,w=slot*.5-.07
   const drawn=R()>.492
   for(let v of [-1,1]){
    const d=drawn||v>0&&R()>.643
    glass.front(x,y+v*h*.25,.007,w,h*.5-.063,d?R.pick([0x858679,0x888572,0x96927b]):R.pick([0x454e55,0x455660,0x354752]),d?M.BLINDS:M.WINDOW)
   }
  }
 }
}
function banner(f,l,w,x,y,d,word){
 f.box(x,y,d,w,.649,.084,enamel,M.METAL,29)
 if(!l)return
 sign(f,x-.204,y+.018,d+.048,1.193,.241,word,0x823540,'Sans',500,3)
 f.ring(x+.541,y,d+.05,.101,.101,.023,0x713537,M.METAL,13,0,pi*2)
}
function credit(q,l,center,w,main,door){
 const f=q.sub(center,0),glass=bay(f,l,w,3.776,.594,terra,slate,.591,door,main?1:-1,door?3:4,2.779,door?'490':'')
 if(!l)return
 room(glass,w-.138,3.716,6.579,0xc2b198,0x97846f,0xc4bbac)
 const qty=main?1:door?0:2
 for(let i=0;i<qty;i++){
  const v=f.sub((i-(qty-1)/2)*2.556,0)
  banner(v,l,qty===1?w-.013:2.061,0,3.366,-.119,'techcu')
 }
 // A projecting black canvas eyebrow with small outriggers.
 f.box(0,2.898,-.106,w,.119,1.091,0x31363a,M.FABRIC,45)
 f.box(0,2.837,.433,w,.136,.075,slate,M.METAL,45)
 for(let x of [1.461,-1.461])f.pipe([x,3.351,-.221],[x,2.944,.386],.024,steel,M.METAL,.024,5,false)
 if(main){
  counter(glass.sub(-.842,-4.074),3.788,1.283,.906,0x886349,0xc8b497)
  for(let x of [-1.899,.451]){
   tablet(glass,x,-4.018,1.312,l)
   chair(glass.sub(x,-5.078,0,.159),1,0x443334)
  }
  sign(glass,0,2.214,-6.554,2.258,.412,'techcu',0x7c3646,'Sans',560,3)
 }else{
  for(let i of [-1,1]){
   const h=glass.sub(1.347*i,-2.589)
   counter(h,1.526,.989,.753,0x6b4d3b,0xcdb890)
   tablet(h,0,.094,1.015,l,2)
   chair(h.sub(0,-.765,0,.161),1,0x263d40)
   if(l===2)for(let x of [-.48,.493])chair(h.sub(x,.856,pi,.161),1,0x496e75)
  }
  for(let x of [-1.317,.062,1.467])glass.box(x,1.186,-4.629,.069,2.011,2.818,0x927557,M.PLANK,31)
 }
 edgeLights(glass,l,0,-2.069,3.616,w-.675,5)
}
function gallery(q,l){
 const t=q.sub(axis(8.5),-1.657)
 if(!l){t.front(0,1.981,0,Q-.556,3.643,0x46535c,M.GLASS);return}
 t.front(0,1.972,-1.713,Q-.436,3.663,0x5b5141,M.PLANK)
 entry(t,0,0,Q-.698,3.762,slate,l,'490',true,2.424,sill)
 q.box(axis(8.5),3.826,-.889,Q-.418,.171,1.871,beige,M.CONCRETE,33)
 for(let i of [8,9])q.box(axis(i),1.937,-1.106,.517,3.691,1.166,recess,M.STUCCO,13)
 const pot=q.sub(W-1.988,.408,0,sill)
 pot.pole(0,0,.008,.092,.343,0xb4a48c,M.AGGREGATE,.369,9,'end')
 pot.pole(0,0,.095,.544,.247,0xc8b798,M.AGGREGATE,.496,11,'end')
 pot.pole(0,0,.619,.049,.481,0x785643,M.SOIL,.478,11,'end')
 bush(pot,0,.683,0,.386,.427,0x818540,rng(367),l)
 if(l===2)tuft(pot,0,.649,.104,.519,.497,0x69773b,rng(368))
}
function studio(q,l,w){
 const c=0xa4794a,black=0x312f29
 const v=bay(q,l,w,3.782,.311,terra,trim,.297,1.967,-1,5,2.836,'120')
 if(!l)return
 room(v,w-.111,3.738,10.452,0xcebc99,0xa87947,0xd7d3c7)
 v.flat(0,.166,-5.154,w-.118,10.276,0xb7855c,M.STRIP_OAK)
 q.box(0,3.298,-.117,w-.103,.714,.097,0x366479,M.METAL,29)
 sign(q,0,3.298,-.062,5.417,.482,'CLUB PILATES',enamel,'Sans',630,8,false,true)
 for(let i=0;i<3;i++){
  const x=(i-1)*1.893
  for(let j=0;j<3;j++){
   const a=v.sub(x,-1.756-j*3.34,0,.166)
   a.box(0,.269,0,.677,.171,2.366,c,M.PLANK,31)
   a.box(0,.402,-.211,.573,.11,1.421,black,M.MATTE,31)
   a.box(0,.517,-.767,.239,.114,.441,black,M.MATTE,31)
   for(let s of [-1,1]){
    a.box(s*.303,.224,0,.074,.419,2.352,0xac8152,M.PLANK,31)
    a.box(s*.324,1.042,-1.047,.039,1.849,.043,steel,M.METAL,13)
    if(l===2){
     a.pipe([s*.268,.389,.759],[s*.267,.747,1.043],.024,steel,M.CHROME,.024,5,false)
     a.box(s*.207,.537,-.568,.117,.202,.132,black,M.MATTE,31)
     a.pipe([s*.299,1.487,-1.013],[s*.241,.541,-.555],.014,0x736247,M.METAL,.015,4,false)
    }
   }
   if(l===2){
    a.pipe([-.274,.753,1.045],[.271,.753,1.045],.033,black,M.MATTE,.033,6,false)
    a.box(0,1.941,-1.047,.697,.062,.052,steel,M.METAL,31)
   }
   a.box(0,3.47,0,1.366,.052,.619,0xffefd0,M.GLOW,47)
  }
 }
 for(let i=-1;i<=1;i++)v.box(i*1.926,1.642,-10.372,1.891,2.781,.08,0xa9b5b0,M.MIRROR,29)
}
const full=(i,j)=>false
// The two bays behind the northbound VTA stop step back in three
// planes. The corner post is free-standing on a red tiled portico.
function caminoLobby(q,l){
 const black=0x292d30,H=3.772,s=.167
 const sheet=(v,x,w,z,n=1)=>{
  if(!l){v.front(x,1.974,z,w,3.618,0x3c4e54,M.WINDOW);return}
  glazing(v,x,w,s,H,n,black,l,z,2.645,.051,.678)
  v.box(x,1.093,z,w,.05,.107,black,M.METAL,47)
  v.front(x,.611,z-.088,w,.878,0xb5b9ac,M.MATTE)
 }
 if(l)entry(q,1.533,-2.237,2.221,H,black,l,'490',true,2.649,s,true)
 else sheet(q,1.529,2.226,-2.237)
 sheet(q.sub(2.642,-1.61,pi/2),0,1.245,0)
 sheet(q,3.16,1.012,-.979)
 sheet(q.sub(3.68,-.624,pi/2),0,.692,0)
 sheet(q,5.364,3.341,-.264,2)
 q.box(1.897,3.819,-1.197,3.718,.168,2.441,pale,M.STUCCO,33)
 if(!l)return
 room(q.sub(3.782,-2.328),6.72,H,5.769,0x938678,0x8b8479,0xc3bcae,.165)
 q.box(5.394,.123,-1.407,3.498,.084,2.22,0x8b8479,M.STONE,31)
 q.box(3.164,.123,-1.755,1.022,.084,1.461,0x8b8479,M.STONE,31)
 q.box(5.374,3.835,-1.392,3.458,.166,2.411,pale,M.STUCCO,33)
 q.box(3.211,3.858,-1.706,1.071,.209,1.509,pale,M.STUCCO,33)
 counter(q.sub(4.457,-4.021),2.895,1.089,.77,0x705443,0xd0c9b4)
 tablet(q,4.858,-3.976,1.139,l)
 chair(q.sub(4.875,-4.971,0,.164),1,0x423d3c)
 chair(q.sub(5.784,-2.103,pi,.164),1,0x6f736d)
 edgeLights(q,l,3.816,-3.431,3.692,5.318,4)
 edgeLights(q,l,3.816,-6.094,3.692,5.318,4)
 if(l>1){
  q.front(1.211,1.578,-2.158,.201,.256,enamel,M.MATTE)
  for(let i=0;i<5;i++)q.front(1.211,1.646-.036*i,-2.152,.152-.014*(i%3),.011,black,M.MATTE)
  q.box(1.304,3.694,-1.188,.221,.084,.231,0xffdea1,M.GLOW,47)
 }
}
function wallsAndRoof(q,l){
 const L=q.sub(0,-D,pi/2),R=q.sub(W,0,-pi/2),B=q.sub(W,-D,pi)
 grid(L,l,D,6,full,true,true)
 grid(R,l,D,6,full,true)
 grid(B,l,W,9,full,true)
 const step=(D-post)/6
 caminoLobby(L,l)
 studio(L.sub(.272+step*3,0),l,step*2-.527)
 L.box(.259+5*step,1.942,-.401,2*step,3.932,.088,terra,M.STUCCO,1)
 for(let i=4;i<6;i++)pane(L,l,.272+(i+.5)*step,2.046,-.274,step-.519,3.286,trim,0x48606a,1,2)
 R.front(D/2,1.961,-.299,D,3.999,recess,M.STUCCO)
 B.front((W-2.221)/2,1.961,-.401,W-2.221,3.999,clay,M.STUCCO)
 // West glass returns around the leased bank bay. The far side has
 // service and meter doors for the rear parking court.
 if(l){
  for(let i of [0,2,3,4])pane(R,l,.272+step*(i+.5),1.849,-.246,step-.532,3.377,trim,0x4d5b62,2,2,i>2)
  service(R,l,step*1.464,-.094,0x744c36,1.611,2.483)
  shutter(R,l,step*5.596,2.245,-.209,2.442,1.719,steel)
  for(let j=0;j<8;j++){
   if(j===0||j===5)service(B,l,axis(j+.5),-.188,j?sash:0x835a45,1.641,2.362)
   else if(j===1)shutter(B,l,axis(1.5),2.044,-.263,2.529,2.612,steel)
   else pane(B,l,axis(j+.5),2.103,-.291,Q-.527,2.745,trim,0x596263,2,2,j===3||j>6)
  }
  for(let i of [1,6])downpipe(B,l,axis(i),11.31,.092,0x895237)
 }
 // The two unbroken office wings make a straight rear parapet. Their
 // lower court and upper terrace cutouts leave the stairwell in daylight.
 q.box(3.617,11.422,-D*.5,7.223,.243,D,0xbba287,M.CONCRETE,48)
 q.box((W+13.594)/2,11.442,-D*.5,W-13.594,.246,D,0xb8a990,M.CONCRETE,48)
 q.box(10.447,11.438,-15.332,6.598,.239,12.518,0xb29a82,M.CONCRETE,48)
 q.box(10.432,8.163,-8.739,6.811,.198,1.111,0xaa6a46,M.CONCRETE,57)
 q.box(15.451,10.346,-3.389,3.809,2.394,6.189,terra,M.STUCCO,30)
 q.box(15.609,7.706,-3.789,3.811,.172,7.026,0xb9a68b,M.CONCRETE,61)
 q.box(17.012,9.555,-3.673,.223,3.567,6.813,recess,M.STUCCO,13)
 pane(q,l,16.028,9.513,-1.817,1.823,2.879,trim,0x3e4c56,2,2)
 // Penthouses and a dark mechanical enclosure east of the light well.
 q.box(15.554,13.267,-15.842,W-.006,3.426,11.465,terra,M.STUCCO,31)
 q.box(3.573,13.233,-7.869,7.122,3.452,4.793,terra,M.STUCCO,31)
 q.box(23.229,13.407,-6.492,15.321,3.744,7.642,top,M.STUCCO,31)
 q.box(14.825,13.817,-7.761,4.797,10.481,6.986,terra,M.STUCCO,31)
 q.box(29.271,16.527,-18.016,3.238,3.035,7.127,terra,M.STUCCO,31)
 q.box(14.839,19.055,-7.731,4.904,.184,7.098,top,M.STUCCO,29)
 pane(q,l,3.214,13.025,-5.397,5.769,2.323,trim,0x43545c,2,4)
 pane(q,l,23.217,12.948,-2.608,13.799,2.623,slate,0x5d737c,2,11)
 pane(L,l,6.956,13.287,.033,12.517,2.144,slate,0x61717b,1,9)
 pane(B,l,14.636,13.012,.036,21.331,2.141,slate,0x5e6e77,1,16)
 pane(R,l,7.334,13.066,.027,8.632,2.018,slate,0x606f7a,2,6)
 for(let i=0;i<7;i++)q.front(13.297+i*.513,18.45,-4.255,.209,.228,0x844531,M.METAL)
 if(l){
  rail(q,l,[.236,11.59,-.569],[7.042,11.59,-.569],.765,5)
  rail(q,l,[16.939,11.578,-.41],[30.614,11.578,-.41],.893,7)
  rail(q,l,[7.037,11.621,-.551],[7.037,11.621,-5.344],.77,3)
  rail(q,l,[7.487,8.192,-8.248],[13.446,8.192,-8.248],.902,4)
  rail(q,l,[15.676,7.814,-.384],[15.676,7.814,-1.818],.944,1)
 }
 // Steel shade frame over the fourth-floor terrace and two alternating
 // diagonals in each bay, visible against the gap in the skyline.
 const stone=0x999c94
 for(let x of [20.64,27.283,30.624]){
  q.box(x,13.226,-.284,.391,3.426,.476,stone,M.CONCRETE,15)
  q.box(x,14.874,-1.567,.399,.416,2.651,stone,M.CONCRETE,47)
 }
 q.box(25.634,14.874,-.289,10.377,.408,.451,stone,M.CONCRETE,47)
 for(let i=0;i<3;i++)for(let s of [-1,1])
  q.pipe([22.281+i*3.337,14.777,-.299],[22.281+i*3.337+s*1.541,14.747,-2.688],.041,sash,M.METAL,.041,5,false)
 q.box(8.97,11.445,-3.144,.159,.183,5.764,sash,M.METAL)
 for(let s of [-1,1])q.pipe([8.97,11.443,-5.744],[8.97+s*1.466,11.42,-.462],.039,sash,M.METAL,.039,5,false)
 if(l)units(q,l,15.062,[[13.226,-13.239,3.358,2.846,1.941],[17.226,-14.068,3.416,2.521,1.421],
  [21.036,-15.162,3.227,3.923,1.532],[23.298,-14.48,1.228,3.457,1.629],[17.551,-17.876,5.331,2.332,1.261],
  [25.871,-16.676,1.832,2.224,1.121]])
}
function building(f,l){
 const q=front(f)
 northbound(f,l)
 grid(q,l,W,9,(i,j)=>i>=2&&i<4+j)
 wallsAndRoof(q,l)
 stairs(q,l)
 credit(q,l,axis(1),2*Q-.527,true,1.854)
 credit(q,l,axis(5),2*Q-.527,false,1.649)
 credit(q,l,axis(7),2*Q-.527,false,0)
 gallery(q,l)
}
function walls(f,g){
 const q=front(f)
 northbound(f,0,g)
 stepWalls(q,g)
 g.post(q,W-1.988,.408,.49)
}
export const office490=site(44754,building,walls,floor)
