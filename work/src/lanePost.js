import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lime,wash,oak,aged,gild,panel,walls,sash,bracket,redTile,balcony,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {display,rake,suspended,ribbon} from './laneGlass.js'

import {missionHip,missionSlope} from './laneTiles.js'
import {clamp,mix} from './palette.js'

// Hamilton Station, 380 Hamilton. The eight-bay arcade is open behind
// its piers. A second arched opening through the east return joins the
// vestibule. Both entries, the steps and the west ramp are walkable.
const limewash=0xf4e8c9,butter=0xeadcb8,sandstone=0xc9ab89,ashlar=0xd7bea2
const vine=0x324428,metal=0x413832,copper=0x68533c,azul=0x264575
const west=275.018,bayWest=282.898,bayEast=310.974,east=319.788
const front=158.047,back=161.398,plinth=.742,step=.151
const pitch=(bayEast-bayWest)/8,clear=2.748,eye=315.381
const trough=0x885541,ph=4.029
function flush(f,x,X,b,t,c=limewash,z=0,m=M.STUCCO){f.front((x+X)/2,(b+t)/2,z,X-x,t-b,c,m)}
function cornice(f,w,y,l){
 f.box(0,y-.237,.012,w,.213,.145,0xf5ecd3,M.STUCCO)
 f.box(0,y-.314,.007,w,.049,.167,0xdac69f,M.STUCCO)
 f.box(0,y-.104,.009,w,.127,.263,0xe5d7bd,M.STUCCO)
 f.box(0,y-.038,0,w,.067,.343,0xb39576,M.STUCCO)
}
function collector(q,l,base,top,spout=.3){
 q.pole(0,.098,base,top-.216-base,.058,metal,M.METAL,.069,7)
 q.pipe([0,top-.23,.095],[0,top-.071,spout],.065,copper,M.METAL,.097,8)
 q.pole(0,spout,top-.107,.099,.126,metal,M.METAL,.143,7)
 if(!l)return
 for(let i=0;i<4;i++){
  let y=base+.416+i*(top-base-.721)/4
  q.pole(0,.094,y,.046,.077,copper,M.METAL,.078,8)
  q.box(0,y,.036,.215,.035,.042,metal,M.METAL,1)
 }
}
function tileInlay(f,l,x,y,w=.204){
 let q=f.sub(x,.032,0,y)
 q.box(0,0,0,w,w,.078,azul,M.STONE,29)
 if(!l)return
 q.disk(0,0,.043,w*.403,w*.403,paper,M.STONE,4)
 for(let s of [-1,1]){
  q.disk(s*w*.17,0,.046,w*.132,w*.071,azul,M.STONE,5)
  q.disk(0,s*w*.17,.046,w*.073,w*.13,azul,M.STONE,5)
 }
 q.disk(0,0,.048,w*.108,w*.104,0xf5c24f,M.STONE,6)
}
function filigree(f,l,w,b,t,n,frame=false){
 let a=(t+b)/2,r=(w-.14)/n
 for(let y of [b+.062,t-.104]){
  f.box(0,y,.079,w,.041,.053,metal,M.METAL)
  if(l===2)f.box(0,y+.056,.079,w,.014,.031,metal,M.METAL)
 }
 if(frame)for(let s of [-1,1]){
  f.box(s*(w/2-.053),a,.061,.055,t-b,.105,metal,M.METAL)
  for(let y of [b+.093,t-.071])f.box(s*(w/2-.051),y,-.026,.081,.049,.281,metal,M.METAL)
 }
 if(!l)return
 for(let j=0;j<=n;j++){
  let x=(j-n/2)*r
  f.box(x,a,.081,.021,t-b+.093,.023,metal,M.METAL)
  if(l===2){
   f.pole(x,.081,t-.062,.132,.037,copper,M.METAL,.003,5)
   if(j<n){
    if(frame)f.ring(x+r/2,t-.216,.093,r*.399,.086,.018,metal,M.METAL,9,0,TAU)
    if(frame)f.ring(x+r/2,b+.195,.093,r*.402,.082,.017,metal,M.METAL,8,0,TAU)
   }
  }
 }
}
function grille(q,l,w,b,t,flower=false){
 let v=reveal(q,0,w,b,t,.236,limewash)
 pane(v,0,w,b,t,w>2?5:3,metal,23,l,0,b+(t-b)*.667,.051,0xcbb58a)
 q.box(0,b-.069,.039,w+.396,.151,.342,ashlar,M.STONE)
 q.box(0,b-.184,.019,w+.271,.075,.199,butter,M.STONE)
 q.box(0,t+.068,.051,w+.456,.147,.347,ashlar,M.STONE)
 q.box(0,t+.154,.064,w+.526,.073,.393,limewash,M.STONE)
 for(let s of [-1,1])q.box(s*(w/2+.084),(b+t)/2,.051,.129,t-b,.134,ashlar,M.STONE)
 filigree(q.sub(0,.168),l,w+.115,b+.04,t-.036,round(w/.178),true)
 if(!flower)return
 q.box(0,b+.167,.104,w-.049,.234,.259,0x79442b,M.STUCCO)
 if(l){
  const R=rng(383)
  for(let i=0;i<6;i++)bush(q,(i-2.5)*w/6,b+.224,.172,.211,R.b(.124,.279),0x55673a,R,l,0xce7957)
 }
}
function amber(f,l,w,b,spring,r){
 let q=arcade(f,w,b,spring,r,spring+r,.295,l,limewash)
 let y=(spring+b)/2
 q.front(0,y,-.031,w,spring-b,0x94765c,M.GLASS)
 q.disk(0,spring,-.031,w/2,r,0x797759,M.GLASS,18)
 q.box(0,spring,.036,w,.065,.049,metal,M.METAL)
 q.ring(0,spring,.03,w/2-.064,r-.065,.067,metal,M.METAL,17)
 q.box(0,b+.024,.034,w,.057,.046,metal,M.METAL)
 let count=w>1.63?5:4
 for(let i=0;i<=count;i++){
  let x=(w-.055)*(i/count-.5),h=r*Math.sqrt(max(0,1-4*x*x/(w*w)))+spring-b
  q.box(x,b+h/2,.032,i&&i<count?.031:.052,h,.047,metal,M.METAL)
 }
 if(l){
  for(let i=1;i<=3;i++)q.box(0,mix(b,spring,i/4),.029,w,.03,.033,metal,M.METAL)
  q.box(0,spring+r*.497,.026,w*.862,.041,.029,metal,M.METAL)
  f.box(0,b-.048,-.061,w+.117,.102,.493,ashlar,M.STONE)
 }
}
// The lobby lantern cages have a fine spiral between two straight
// courses of blackened metal. The warm light sits inside the cage.
function openLamp(f,l){
 f.pole(0,0,.283,.813,.014,metal,M.METAL,.014,5)
 f.pole(0,0,-.18,.379,.103,0xffbb67,M.GLOW,.105,7)
 for(let s of [-1,1]){
  f.pole(0,0,s>0?.174:-.289,.117,s>0?.146:.056,metal,M.METAL,s>0?.067:.153,8)
  for(let y of [.086,.163])f.pole(0,0,s*y,.021,.162,metal,M.METAL,.16,10)
 }
 f.ring(0,-.317,0,.031,.041,.011,metal,M.METAL,7,0,TAU)
 let n=l===2?14:7
 for(let i=0;i<n;i++){
  let a=i*TAU/n,u=a+.365
  f.beam([.153*cos(a),-.177,.153*sin(a)],[.156*cos(u),.176,.156*sin(u)],.019,.017,metal,M.METAL)
 }
}
function cloister(b,l){
 let width=bayEast-bayWest,f=new Frame(b,bayEast,front,pi)
 let D=back-front
 f.box(width/2,plinth/2,-D*.5,width,plinth,D+.094,trough,M.BRICKWALK)
 f.flat(width/2,plinth+.005,-D*.5,width,D,0xbb7052,M.BRICKWALK)
 for(let z of [-.584,-D+.122])f.flat(width/2,plinth+.009,z,width,.187,0xa6644e,M.BRICKWALK)
 for(let i=0;i<=8;i++){
  let x=i*pitch
  f.box(x,ph/2,-.279,pitch-clear,ph,.566,limewash,M.STUCCO)
  f.box(x,2.382,-.277,pitch-clear+.067,.072,.632,butter,M.STUCCO)
  f.box(x,2.317,-.275,pitch-clear+.043,.047,.612,limewash,M.STUCCO)
  if(i===8)break
  let q=f.sub(x+pitch/2,0)
  arcade(q,clear,plinth,2.386,clear/2,ph,.559,l,limewash,true)
  if(i!==7){
   q.box(0,.683,-.247,clear,.882,.472,limewash,M.STUCCO)
   q.box(0,1.112,-.237,clear+.036,.107,.527,0xf2dfbf,M.STONE)
  }
  let wall=q.sub(0,-D)
  let w=i===7?1.414:1.526
  walls(wall,-pitch/2,pitch/2,0,6.514,[[0,w,1.435,4.147]],limewash)
  amber(wall,l,w,1.435,3.386,.762)
  tileInlay(wall,l,0,5.672,.248)
  if(l)openLamp(q.sub(0,-1.824,0,3.286))
 }
 let roof=f.sub(width*.5,.388)
 missionSlope(roof,l,width+.192,4.017,D+.481,1.242)
 roof.b.quad(roof.p(-width/2,4.842,-D-.411),roof.p(width/2,4.842,-D-.411),roof.p(width/2,3.824,.025),roof.p(-width/2,3.824,.025),0x775338,M.PLANK)
 roof.box(0,3.903,-.021,width+.109,.136,.124,metal,M.METAL)
 if(l)for(let i=0;i<=48;i++){
  let x=width*(i/48-.5)
  roof.beam([x,3.743,.092],[x,4.775,-D-.389],.182,.127,0x4b3527,M.PLANK)
 }
 cornice(f.sub(width/2,-D),width+.436,6.642,l)
 for(let x of [.338,width-.293])collector(f.sub(x,.004),l,.08,4.018,.413)
}


// Keystones, transoms and wall lamps on the raised main entry.
function relief(f,l){
 let c=0xae9174,p=0x876b55
 f.b.quad(f.p(-.238,-.278,.009),f.p(.238,-.278,.009),f.p(.365,.386,.009),f.p(-.365,.386,.009),ashlar,M.STONE)
 if(!l)return
 for(let s of [-1,1]){
  for(let j=0;j<6;j++){
   let x=.286-.013*j,y=.326-.071*j
   f.beam([.057*s,.062-.026*j,.047],[s*x,y,.051],.044,.048,j%2?c:p,M.LIMESTONE)
  }
  f.beam([.032*s,-.074,.037],[s*.094,-.216,.079],.046,.043,p,M.STONE)
  f.beam([.016*s,.037,.089],[s*.072,-.171,.082],.032,.039,c,M.STONE)
 }
 f.ball(0,.034,.094,.081,c,M.STONE,.114,.043)
 f.ball(-.027,.151,.091,.049,c,M.STONE,.05,.057,7)
 f.beam([-.036,.168,.104],[-.097,.137,.097],.028,.034,p,M.STONE)
}
function transom(f,l,w,spring,r){
 const y=spring-plinth,rim=.084
 f.box(0,plinth+y/2,-.043,w,y,.074,metal,M.METAL)
 f.disk(0,spring,-.079,w/2,r,0x4e584e,M.GLASS,23)
 f.ring(0,spring,.031,w/2-rim,r-rim,rim,metal,M.METAL,24)
 door(f.sub(0,.062,0,plinth-.157),0,.011,w-.244,y+.133,metal,l,'',true,23,true,.19)
 f.box(0,spring-.098,.151,w,.192,.079,metal,M.METAL)
 if(!l)return
 for(let i=0;i<=12;i++){
  let a=pi*i/12
  f.beam([0,spring,.013],[w*.47*cos(a),spring+(r-.062)*sin(a),.013],.026,.025,copper,M.METAL)
 }
 for(let t of [.31,.62,.82])f.ring(0,spring,.031,w*.48*t,r*t,.024,copper,M.METAL,23)
 f.disk(0,spring,.088,.106,.102,copper,M.METAL,8)
 for(let s of [-1,1]){
  f.box(s*(w/2-.072),(spring+plinth)/2,.113,.137,y,.147,copper,M.METAL)
  f.box(s*(w/2-.083),plinth+.155,.127,.152,.282,.194,metal,M.METAL)
 }
 f.front(-.508,1.982,.211,.342,.457,paper,M.MATTE)
 for(let i=0;i<7;i++)f.front(-.508,2.134-.042*i,.216,.244,i?.009:.033,i?metal:azul)
}
function sconces(q,l){
 q.pole(0,.059,1.685,1.682,.024,metal,M.METAL,.025,6)
 for(let y of [2.996,3.519])q.box(0,y,.041,.104,.112,.081,metal,M.METAL)
 q.beam([0,3.18,.059],[0,3.344,.257],.044,.04,metal,M.METAL)
 lantern(q,0,3.392,.307,2,false,metal)
 let f=q.sub(0,.303)
 f.ring(0,3.643,.011,.109,.17,.029,metal,M.METAL,11)
 if(l)for(let s of [-1,1]){
  f.beam([s*.085,3.206,0],[s*.164,3.613,0],.024,.033,metal,M.METAL)
  f.beam([s*.164,3.613,0],[0,3.794,0],.026,.034,metal,M.METAL)
  q.beam([0,3.144,.055],[0,3.661,.249],.022,.019,metal,M.METAL)
 }
}
const portalZ=157.456
function entrance(b,l){
 let q=new Frame(b,eye,portalZ,pi),w=east-bayEast,d=back-portalZ
 let a=2.358,r=a/2,Y=3.456,t=5.253,h=6.572
 walls(q,-w/2,w/2,0,h,[[0,a,plinth,t]],limewash)
 arcade(q,a,plinth,Y,r,t,.687,l,limewash,true)
 // The ashlar turns the corner into the recess. Separate silhouettes
 // allow the stone keystone to project in front of the stepped reveal.
 let f=q.sub(0,.071)
 arcade(f,a,plinth,Y,r,t-.321,.759,l,sandstone)
 for(let s of [-1,1]){
  f.box(s*(r+.282),(3.828+plinth)/2,-.056,.568,3.828-plinth,.114,sandstone,M.LIMESTONE)
  f.box(s*(r+.175),3.989,-.056,.353,.332,.113,sandstone,M.LIMESTONE)
  f.box(s*(r+.082),4.288,-.056,.167,.286,.113,sandstone,M.LIMESTONE)
  sconces(q.sub(s*2.583,0),l)
 }
 f.box(0,4.599,-.056,2.802,.422,.114,sandstone,M.LIMESTONE,30)
 f.box(0,4.876,-.036,2.174,.164,.114,sandstone,M.LIMESTONE)
 relief(f.sub(0,.052,0,Y+r+.245),l)
 let glyph=pic('hamilton station inscription',589,34,(g,w,h)=>{
  textFit(g,'UNITED STATES POST OFFICE',w/2,h/2,w-5,h-4,'Georgia',559,'#ffffff',11)
 })
 sign(q,.014,5.682,.029,5.819,.336,glyph,0x9c8a6b)
 sign(q,0,5.696,.036,5.819,.336,glyph,0x423226)
 cornice(q,w+.092,h+.072,l)
 q.box(0,plinth/2,-d/2,w,plinth,d+.054,0x96725a,M.STONE)
 q.flat(0,plinth+.006,-d/2,w,d,0xb6714c,M.BRICKWALK)
 q.box(0,5.653,-d/2,w,1.366,d-.144,limewash,M.STUCCO)
 walls(q.sub(0,-.687,pi),-w/2,w/2,plinth,5.02,[[0,2.358,plinth,5.253]],butter)
 let alcove=q.sub(0,-d)
 let inside=2.53
 walls(alcove,-w/2,w/2,0,6.609,[[0,inside,plinth,4.48]],limewash)
 transom(arcade(alcove,inside,plinth,3.198,1.264,4.48,.431,l,butter),l,inside,3.198,1.264)
 let wing=q.sub(-w/2,-d/2,pi/2)
 flush(wing,-d/2,d/2,0,h)
 cornice(wing,d+.174,h+.072,l)
 // Real returns at the sides of the portal. Aperture into the loggia
 // is aligned in plan with the west end of the tiled passage.
 q.box(-2.795,2.701,-2.269,3.221,4.887,3.204,limewash,M.STUCCO,60)
 q.box(1.198,2.416,-.352,.263,3.576,.669,ashlar,M.STONE)
 let u=new Frame(b,bayEast,159.992,pi/2),z=2.206
 walls(u,portalZ-159.992,back-159.992,0,h,[[0,z,plinth,3.939]],limewash)
 let v=arcade(u,z,plinth,2.782,z/2,3.939,.399,l,butter,true)
 walls(v.sub(0,0,pi),159.992-back,159.992-portalZ,plinth,5.015,[[0,z,plinth,3.939]],butter)

 for(let j=0;j<5;j++)q.box(1.576,4.932,-.921-.654*j,5.701,.179,.131,aged,M.PLANK)
 if(l)openLamp(q.sub(0,-1.868,0,3.938))
 // The front hip intersects the main roof just beyond the tall entrance.
 missionHip(new Frame(b,eye,161.732),l,w+.69,9.193,6.639,1.492,4.489,4.543)
 collector(wing.sub(d*.478,0),l,.142,6.569)
}


// The projecting west office has a shallow bay and a gable parallel to
// Gilman. An unobstructed path from the west reaches the eighth arch.
function westGable(b,l){
 let w=bayWest-west,center=(west+bayWest)/2,z=156.087,d=back-z
 let q=new Frame(b,center,z,pi),h=5.017,rise=1.429
 walls(q,-w/2,w/2,0,h,[[0,2.407,1.512,3.97]],limewash)
 let bay=q.sub(0,.331)
 grille(bay,l,2.408,1.511,3.973)
 for(let s of [-1,1]){
  bay.box(s*1.286,2.758,-.205,.162,2.529,.467,butter,M.STUCCO,12)
  bay.box(0,s===1?4.009:1.467,-.188,2.583,.138,.426,butter,M.STUCCO,31)
 }
 q.b.tri(q.p(-w/2,5.013,0),q.p(w/2,5.013,0),q.p(0,h+rise,0),limewash,M.STUCCO)
 tileInlay(q,l,0,5.084,.302)
 for(let s of [-1,1]){
  let v=q.sub(s*w/2,-d/2,-s*pi/2)
  q.beam([0,h+rise-.145,.014],[s*w/2,h-.145,.014],.153,.134,0xe3d1ac,M.STUCCO)
  q.beam([0,h+rise-.247,.023],[s*w/2,h-.247,.023],.042,.117,butter,M.STUCCO)
  let width=s<0?1.241:2.314
  walls(v,-d/2,d/2,0,h,[[-.119,width,1.438,3.796]],limewash)
  grille(v.sub(-.119,0),l,width,1.438,3.798,s===1)
  cornice(v,d,h,l)
  collector(v.sub((s>0?-1:1)*2.446,.014),l,.15,h,.25)
  missionSlope(v.sub(0,.316),l,d+.884,h-.062,w/2+.333,rise+.101)
 }
 q.pipe([0,6.551,.507],[0,6.55,-d-.6],.109,0x9a4d35,M.STUCCO,.109,8)
}
function gilmanFacade(q,l,D,H){
 const groups=[-6.821,0,6.832]
 for(let i=0;i<2;i++){
  let b=i?3.967:1.176,t=i?5.621:2.861
  let holes=groups.flatMap(x=>[-1,0,1].map(k=>[x+k*1.573,1.069,b,t]))
  walls(q,-D/2,D/2,i?3.485:0,i?H:3.489,holes,limewash)
  for(let [x,w] of holes){
   let f=q.sub(x,0),a=reveal(f,0,w,b,t,.244,butter)
   a.front(0,(b+t)/2,0,w,t-b,0x777c72,M.GLASS)
   if(!l)continue
   for(let u of [-.494,0,.494])a.box(u,(b+t)/2,.044,.042,t-b,.053,metal,M.METAL,1)
   for(let y of [b+.031,b+.563,b+1.091,t-.027])a.box(0,y,.044,w,.039,.056,metal,M.METAL,17)
   if(l===2&&!i)filigree(f.sub(0,-.106),l,w-.049,b+.047,t-.065,6)
  }
  for(let x of groups)q.box(x,b-.048,.007,4.442,.101,.127,ashlar,M.STONE)
 }
 for(let x of [-3.463,3.438])collector(q.sub(x,0),l,.178,H+.072,.251)
 q.box(9.412,6.951,-1.523,.849,2.166,.831,butter,M.STUCCO)
 q.box(9.412,8.063,-1.523,1.053,.198,1.159,ashlar,M.STONE)
 if(l){
  let r=rng(872)
  for(let j=0;j<8;j++)bush(q,5.742+j*.542,.147,.692,.596,.727,0x536235,r,l)
 }
}
function rearBlock(b,l){
 let w=east-west,x=(west+east)/2,Z=182.079,D=Z-back,H=6.589
 let f=new Frame(b,x,(back+Z)/2)
 for(let s of [-1,1]){
  let q=f.sub(s*w/2,0,-s*pi/2)
  if(s===-1){
   gilmanFacade(q,l,D,H)
   cornice(q,D+.136,H+.067,l)
   collector(q.sub(10.046,0),l,.156,H+.051)
   continue
  }
  let windows=[]
  for(let j=0;j<4;j++)windows.push([(j-1.5)*4.491,2.16,1.782,4.588])
  walls(q,-D/2,D/2,0,H,windows,limewash)
  for(let [x,W,b,t] of windows){
   amber(q.sub(x,0),l,W,b,t-.749,.749)
  }
  for(let k=-2;k<=2;k++)if(l){
   let a=q.sub(k*4.494,0)
   a.box(0,5.946,.083,.209,.124,.241,copper,M.PLANK)
   a.beam([0,5.731,.024],[0,6.256,.231],.083,.085,aged,M.PLANK)
  }
  cornice(q,D+.136,H+.067,l)
  collector(q.sub(-9.987,0),l,.156,H+.051)
 }
 let s=f.sub(0,D/2),windows=[[-19.116,1.985,1.536,5.643],[-14.793,1.944,1.536,5.643],[7.073,1.973,2.621,4.626],[11.491,1.979,2.621,4.626],[15.832,1.974,2.621,4.626],[20.168,1.937,2.621,4.626]]
 walls(s,-w/2,w/2,0,H,windows,limewash)
 for(let [x,W,b,t] of windows){
  sash(s,l,x,W,b,t,limewash,metal,3,b+1.114)
  if(l&&x<0)for(let i=1;i<9;i++)s.box(x,b+(t-b)*i/9,-.072,W,.036,.041,metal,M.METAL,17)
 }
 cornice(s,w,H+.055,l)
 s.box(-3.814,3.322,1.628,13.17,6.652,3.388,limewash,M.STUCCO)
 s.box(-3.829,3.798,4.708,13.221,.236,3.367,butter,M.STONE)
 for(let k=-1;k<=1;k++){
  let x=-3.791+k*4.103
  s.box(x,1.914,3.336,3.329,3.443,.098,0x70685f,M.METAL,1)
  s.box(x,1.863,3.425,3.12,3.24,.121,0xb3aa9b,M.METAL)
  if(l)for(let i=0;i<7;i++)s.front(x,.589+i*.411,3.491,3.121,.019,0x605d56,M.METAL)
 }
 missionHip(f,l,w+.652,D+.713,6.611,2.424,6.469,6.472)
 missionHip(s.sub(-3.823,-1.837),l,13.836,11.151,6.637,2.527,5.443,5.511)
}


// The west path rises along the front wall, turns under the last arch,
// then meets the full-length passage. Share these stations with nav.
const rampBegin=274.002,rampEnd=282.094,rampWest=283.061,rampEast=285.993
const rampN=153.884,rampS=155.721
const stairZ=155.263,tread=.348,count=5,landingZ=stairZ+tread*count
function rail(q,l,x,z,X,Z,A,B){
 const rise=.927
 q.pipe([x,A+rise,z],[X,B+rise,Z],.028,silver,M.METAL,.029,8)
 let n=ceil(hypot(X-x,Z-z)/2.104)
 for(let i=0;i<=n;i++)q.pole(mix(x,X,i/n),mix(z,Z,i/n),mix(A,B,i/n)-.048,.976,.024,silver,M.METAL,.024,7)
}
function paving(b,l){
 let a=new Frame(b)
 const paving=0xc8b6a4
 let W=4.519
 a.flat(eye,.162,154.104,W+.222,2.433,0xad7358,M.BRICKWALK)
 for(let k=0;k<count;k++){
  let y=mix(step,plinth,(k+1)/count)
  let z=stairZ+tread*(k+.5)
  a.box(eye,y/2,z,W-.096*k,y,tread+.005,paving,M.STONE)
  a.box(eye,y-.026,z-tread/2,W+.024-.096*k,.052,.067,0xe6d9c5,M.LIMESTONE)
 }
 a.box(eye,plinth*.5,(landingZ+portalZ)/2,4.037,plinth,portalZ-landingZ+.075,paving,M.STONE)
 for(let s of [-1,1]){
  let x=eye+s*1.815
  rail(a,l,x,stairZ+.207,x,landingZ-.087,step+.161,plinth)
  rail(a,l,x,landingZ-.083,x,portalZ+.007,plinth,plinth)
 }
 // Brick path surface with exposed vertical faces and tubular handrails.
 let p=a.p.bind(a)
 for(let z of [rampN,rampS]){
  a.b.quad(p(rampBegin,.047,z),p(rampEnd,.047,z),p(rampEnd,plinth,z),p(rampBegin,step,z),0xa76746,M.BRICK)
  rail(a,l,rampBegin,z,rampEnd,z,step,plinth)
  rail(a,l,rampEnd,z,z===rampN?rampEast:rampWest,z,plinth,plinth)
 }
 a.b.quad(p(rampBegin,step,rampS),p(rampEnd,plinth,rampS),p(rampEnd,plinth,rampN),p(rampBegin,step,rampN),0xb77151,M.BRICKWALK)
 a.box((rampEnd+rampEast)/2,plinth/2,(rampN+rampS)/2,rampEast-rampEnd,plinth,rampS-rampN,0xb77151,M.BRICKWALK)
 a.box((rampWest+rampEast)/2,plinth/2,(rampS+front)/2,rampEast-rampWest,plinth,front-rampS,0xb77151,M.BRICKWALK)
 for(let x of [rampWest,rampEast])rail(a,l,x,x===rampEast?rampN:rampS,x,front,plinth,plinth)
}
// Curbside collection boxes are identifiable from the cut-out base,
// rounded hood, forward hopper, white service plate and raised rivet line.
function collection(q,l){
 let blue=0x214987,shade=0x1d3156
 for(let s of [-1,1])q.box(.311*s,.336,0,.069,.377,.495,shade,M.METAL)
 q.box(0,.728,0,.685,.741,.515,blue,M.METAL)
 q.sub(0,0,pi/2).pipe([0,1.073,-.343],[0,1.073,.343],.259,blue,M.METAL,.259,16)
 q.box(0,1.058,.199,.633,.226,.162,shade,M.METAL)
 q.box(0,1.157,.278,.666,.066,.171,blue,M.METAL)
 q.box(0,1.012,.284,.537,.105,.041,blue,M.METAL)
 for(let y of [.383,.77])q.box(0,y,.261,.633,.017,.021,shade,M.METAL)
 if(!l)return
 q.box(0,.836,.264,.396,.112,.026,paper,M.MATTE)
 q.front(0,.87,.281,.368,.026,blue)
 q.front(.019,.836,.281,.332,.008,shade)
 q.box(0,1.076,.319,.329,.023,.041,silver,M.METAL)
 for(let s of [-1,1])for(let y of [.437,.704,.941,1.103])q.disk(.284*s,y,y>1?.286:.264,.012,.012,silver,M.METAL,6)
}
function palmetto(q,l,h){
 let R=rng(q.x),t=.145*h/2.332
 q.pole(0,0,.128,h,t,0x69513d,M.BARK,t*1.298,l?10:6)
 if(l)for(let j=0;j<11;j++)q.pole(0,0,h*.064+j*h*.085,.143,t*.895,0x684a32,M.BARK,t*1.323,7,false)
 for(let i=0;i<(l?17:9);i++){
  let v=q.sub(0,0,2.398*i,h+R.b(-.12,.12)),y=R.b(-.544,.886),d=R.b(.658,1.023)
  let c=R.pick([0x60753b,0x637349,0x365735,0x738146])
  let n=l===2?9:5
  v.beam([0,0,0],[0,y*.564,d*.532],.022,.025,0x706938,M.BARK)
  for(let j=-n;j<n;j++){
   let t=j/n,u=(j+1)/n
   const p=(w,a)=>v.p(.473*w,d*(y+.154-.242*w*w)+a,d*(1-.238*w*w)+a)
   let b=abs(j)%2*.063,B=abs(j+1)%2*.063
   v.b.tri(v.p(0,y*.48,d*.453),p(t,b),p(u,B),tint(c,R.b(.885,1.11)),M.MOSS)
  }
 }
}
function gardens(b,l,g=null){
 let f=new Frame(b),R=rng(7812)
 for(let [x,z] of [[280.257,150.212]]){
  if(g)g.rect(f,x,z,.695,.61)
  else collection(f.sub(x,z),l)
 }
 for(let [x,z,h] of [[281.953,156.009,2.136],[318.707,155.906,2.788],[320.154,155.718,1.614]]){
  if(g)g.disc(x,z,.236)
  else palmetto(f.sub(x,z),l,h)
 }
 for(let [x,z] of [[290.829,156.849],[297.968,156.374],[306.62,156.127],[309.168,156.316]]){
  if(g){g.disc(x,z,.406);continue}
  // Low, round clipped standards staggered just outside the arcade.
  for(let s of [-1,0,1])f.pipe([0+x,.143,z],[x+s*.347,1.897,z+R.b(-.28,.27)],.067,0x70523b,M.BARK,.049,7)
  bush(f,x,1.241,z,.967,R.b(1.147,1.523),R.pick([0x365332,0x455c32,0x57713e]),R,l)
 }
 if(g)return
 f.flat(299.018,.153,155.664,25.979,4.807,0x7e954d,M.GRASS)
 f.flat(321.761,.145,155.221,8.257,4.597,0x738744,M.GRASS)
 if(l)for(let [x,z,w,h] of [[280.936,156.22,2.961,.426],[282.459,156.946,.599,.467],[289.76,157.611,6.641,.364],[307.217,157.453,6.537,.422],[319.986,156.96,3.144,.727],[320.388,155.848,1.766,.429]]){
  for(let i=0;i<w/.557;i++){
   let u=x-w/2+i*.557
   bush(f,u,.172,z,.421,h*R.b(.876,1.38),R.pick([0x3d542d,0x495732,0x596733]),R,l)
   tuft(f,u,.167,z-.364,.329,.224,0x86814a,R)
  }
 }
}
// At city-block range keep the individual roof masses, all eight arches,
// and the distinct end bays. Fine joinery, grilles and palms are near only.
function distantPost(b){
 let f=new Frame(b),w=east-west,D=182.079-back
 f.box((west+east)/2,3.303,back+D/2,w,6.606,D,limewash,M.STUCCO)
 missionHip(f.sub((west+east)/2,back+D/2),0,w+.652,D+.713,6.611,2.424,6.469,6.472)
 f.box(293.59,3.293,183.639,13.17,6.59,3.388,limewash,M.STUCCO)
 missionHip(f.sub(293.59,180.282),0,13.836,11.151,6.637,2.527,5.443,5.511)
 let q=f.sub(eye,portalZ,pi)
 q.box(0,5.744,-1.992,east-bayEast,1.793,3.991,limewash,M.STUCCO)
 for(let s of [-1,1])q.box(2.799*s,2.484,s>0?-.348:-1.942,3.229,4.968,s>0?.681:3.919,limewash,M.STUCCO)
 arcade(q,2.358,plinth,3.456,1.179,4.911,.675,0,limewash)
 q.arch(0,plinth,-3.862,2.358,3.893,0x564533,M.STUCCO)
 missionHip(f.sub(eye,161.732),0,east-bayEast+.69,9.193,6.639,1.492,4.489,4.543)
 let a=f.sub((west+bayWest)/2,156.087,pi)
 a.box(0,2.528,-2.797,bayWest-west,5.065,5.601,limewash,M.STUCCO)
 a.front(0,2.741,.059,2.408,2.463,0x67584a,M.GLASS)
 a.b.tri(a.p(-3.961,4.986,0),a.p(3.961,4.986,0),a.p(0,6.449,0),limewash,M.STUCCO)
 for(let s of [-1,1])missionSlope(a.sub(s*4.242,-2.66,-s*pi/2),0,6.167,4.956,4.273,1.52)
 let hall=f.sub((bayWest+bayEast)/2,front,pi),W=bayEast-bayWest
 missionSlope(hall.sub(0,.388),0,W+.192,4.017,back-front+.481,1.242)
 for(let i=0;i<8;i++){
  let a=hall.sub((i-3.5)*pitch,0)
  arcade(a,clear,plinth,2.386,clear/2,ph,.891,0,limewash)
  a.box(-pitch/2,ph/2,-.414,pitch-clear,ph,.832,limewash,M.STUCCO)
  if(i!==7)a.box(0,.563,-.261,clear,1.126,.522,butter,M.STUCCO)
  a.front(0,2.5,-3.288,pitch,3.44,0x674f3c,M.STUCCO)
 }
}
export function postOffice(b,r,l){
 if(!l){distantPost(b);return}
 rearBlock(b,l)
 entrance(b,l)
 cloister(b,l)
 westGable(b,l)
 paving(b,l)
 gardens(b,l)
}
export function postWalls(g,r){
 if(r[0]!==51754)return false
 const a=new Frame(null)
 g.poly([west,back,west,182.077,287.06,182.077,287.06,185.414,300.16,185.414,300.16,182.077,east,182.077,east,back],.11)
 g.poly([west,back,west,156.087,277.634,156.087,277.634,155.645,280.353,155.645,280.353,156.087,bayWest,156.087,bayWest,back],.082)
 g.poly([bayEast,158.874,bayEast,portalZ,eye-1.166,portalZ,eye-1.166,158.107,bayEast+.422,158.107,bayEast+.422,158.874],.079)
 g.rect(a,bayEast+.174,161.267,.421,.367,.055)
 g.poly([eye+1.182,portalZ,east,portalZ,east,back,eye+1.182,back],.085)
 g.rect(a,(286.024+bayEast)/2,front+.265,bayEast-285.987,.55,.086)
 g.rect(a,283.099,front+.256,.385,.593,.089)
 for(let z of [rampN,rampS])g.wall(rampBegin,z,z===rampN?rampEast:rampWest,z,.049)
 for(let x of [rampWest,rampEast])g.wall(x,x===rampEast?rampN:rampS,x,front,.046)
 for(let s of [-1,1])g.wall(eye+s*1.835,stairZ+.083,eye+s*1.835,portalZ+.09,.046)
 gardens(null,0,g)
 return true
}
export function postHeight(x,z){
 if(z<rampN-.11||z>back+.16||x<rampBegin-.16||x>east)return null
 if(z>=front&&x>=bayWest)return plinth+.005
 if(x>=rampBegin&&x<=rampEast&&z>=rampN&&(z<=rampS||x>=rampWest))return mix(step,plinth,clamp((x-rampBegin)/(rampEnd-rampBegin)))
 if(z>portalZ&&x>=bayEast)return plinth
 if(abs(x-eye)<1.899&&z>=stairZ-.097)return mix(step,plinth,clamp((z-stairZ+.132)/(tread*count)))
 return null
}
