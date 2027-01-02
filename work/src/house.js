import {surveyHomes,surveyHome} from './homeSurvey.js'
import {escobitaYard,escobitaYards} from './escobitaYards.js'
import {emersonNorth} from './hawthorneFronts.js'
import {bryantNorth} from './bryantNorth.js'
import {alma235} from './alma235.js'
import {bryant215} from './bryant215.js'
import {websterHomes,websterWalls} from './websterHomes.js'
import {youthHouse} from './youthHouse.js'
import {westminsterHouse} from './westminsterHouse.js'
import {lincolnHomes} from './lincoln.js'
import {eastHomes} from './eastHomes.js'
import {ramonaCornerHomes} from './ramonaCorner.js'
import {ramonaAddisonHomes} from './ramonaAddison.js'
import {waverleyHouses} from './waverley.js'
import {residence} from './residence.js'
import {historic} from "./bryant.js"
import {Frame,edge,unit,sub} from './mesh.js'
import {M,pi,hypot,max,min,clamp,rng,tint,cream,coal,gold} from './palette.js'
import {sign,pic,textFit}from './atlas.js'
import {upperWindow}from './shop.js'
import {greens,blooms,bush,bed} from './garden.js'
/** @param {import('../types/geometry.js').Material} [material]
 * @param {import('../types/geometry.js').Material} [sideMat] */
export function gable(f,w,d,y,h,c,side,trim,level=1,material=M.ROOF,hip=0,sideMat=M.CLAP,over=.4){
 const b=f.b,X=w/2,Z=d/2,l=X+over,g=Z+over
 const Y=y+h,Y1=y-.06
 const cut=min(g*.982,hip)
 const left=f.p(0,Y,g-cut),right=f.p(0,Y,-g+cut)
 for(let s of [-1,1]){
  let A=f.p(s*l,Y1,g),B=f.p(s*l,Y1,-g)
  let G1=material===M.TILE?2.27:2.771,G2=material===M.TILE?2.53:3.025
  let n=unit(s*f.u*h,l,s*f.v*h)
  // Front-to-back ridge, continuous tile coordinates even at hipped corners
  b.tri(A,B,right,c,material,n,[0,0,d/G1,0,(d-cut)/G1,hypot(h,l)/G2])
  b.tri(A,right,left,c,material,n,[0,0,(d-cut)/G1,hypot(h,l)/G2,cut/G1,hypot(h,l)/G2])
  if(hip>.04){
   let p0=f.p(-l,Y1,s*g),p1=f.p(l,Y1,s*g),p2=s===1?left:right
   b.tri(p0,p1,p2,tint(c,.95),material,unit(-s*f.v*h,cut,s*f.u*h),[0,0,2*l/G1,0,l/G1,hypot(h,cut)/G2])
   if(level>=1&&material===M.TILE){
    for(let q of [-1,1])f.pipe([0,Y,s*(g-cut)],[q*l,Y1,s*g],.085,tint(c,1.16),M.TILE,.093,6,false)
   }
  }else{
   const q=f.sub(0,s*Z,s<0?pi:0)
   const p=q.p(0,Y,0),v=q.p(-l,y-.08,0),u=q.p(l,y-.08,0)
   b.tri(v,u,p,side,sideMat,[-q.v,0,q.u],[0,0,w/2.3,0,w/4.6,h/2.3])
   if(level>=1){
    for(let k of [-1,1])q.beam([0,Y,over*.94],[k*l,Y1,over*.94],.157,.173,trim)
    q.box(0,y-.061,.073,w+.25,.122,.152,trim,M.PLANK,61)
    if(level===2&&w>4&&h>1.26){
     if(h>2.2&&w>6){
      q.front(0,y+h*.393,.063,w*.178,h*.42,trim)
      q.front(0,y+h*.393,.075,w*.15,h*.36,0xb5b9b5,M.WINDOW,[0,0,1,1])
      q.front(0,y+h*.393,.09,.064,h*.4,trim)
      q.front(0,y+h*.39,.094,w*.169,.056,trim)
     }else{
      q.front(0,y+h*.406,.031,.73,.414,trim)
      for(let i=0;i<4;i++)q.front(0,y+h*.406+i*.075-.11,.051,.59,.042,tint(side,.56))
     }
    }
   }
  }
  if(level>=1)f.box(s*l,y-.133,0,.152,.193,g*2,trim,M.PLANK,63)
 }
 f.flat(0,y-.141,0,l*2,g*2,tint(trim,.73),M.PLANK,null,.81)
 if(level>=1)f.box(0,Y-.015,0,.178,.134,(g-cut)*2+.116,tint(c,1.12),material)
}
export function hip(f,w,d,y,h,c,trim,lod,mat=M.TILE){
 if(w>d){f=f.sub(0,0,pi/2);[w,d]=[d,w]}
 gable(f,w,d,y,h,c,c,trim,lod,mat,w*.493,M.STUCCO,.398)
}
export function door(f,wood,trim,level,step=.71,span=1.12){
 f.box(0,step+1.111,.079,span+.256,2.245,.202,trim,M.PLANK,29)
 f.front(0,step+1.045,.196,span,2.096,wood,M.PLANK)
 const major=tint(wood,1.39)
 f.front(0,step+1.523,.21,span*.746,.791,major)
 f.front(0,step+1.524,.22,span*.695,.757,0x96a1ac,M.WINDOW,[0,0,1,1])
 if(level===2){
  for(let s of [-1,1]){
   f.front(s*span*.183,step+.586,.21,span*.326,.801,major)
   f.front(s*span*.183,step+.583,.214,span*.283,.76,wood,M.PLANK)
   f.front(s*span*.126,step+1.53,.235,.033,.789,wood)
   f.front(0,step+1.526+s*.135,.239,span*.742,.036,wood)
  }
  f.ball(span*.371,step+1.05,.257,.065,gold,M.METAL)
  f.box(span*.456+.374,step+1.876,.19,.188,.399,.185,coal,M.METAL)
  f.box(span*.456+.374,step+1.871,.23,.172,.272,.186,0xffd994,M.GLOW)
  f.pole(span*.456+.374,.21,step+2.039,.162,.179,coal,M.METAL,.019,5)
 }
}
function garage(f,w,h,style,side,trim,level){
 let W=min(5.2,w-.57)
 if(W<1)return
 f.b.observeGarage?.(f,W)
 f.front(0,1.243,.04,W+.252,2.227,trim)
 f.front(0,1.205,.058,W,2.13,style?0x72836b:tint(side,.887),M.PLANK)
 if(level===2){
  for(let i=-1;i<=1;i+=2){
   f.beam([i*W*.463,.212,.089],[i*.08,1.674,.089],.075,.058,trim)
   f.box(i*W*.251,1.936,.092,W*.36,.357,.048,0x526067,M.GLASS,29)
   f.box(i*W*.247,1.925,.135,.043,.371,.041,trim)
  }
  f.front(0,1.22,.118,.076,2.13,trim)
 }
}
function estimate(b,row,l,o){
 const [id,kind,h,rise,p,iz,ds,visible,tag,plan]=row
 b.poly([p],h-.006,o.shingles,o.finish)
 if(!plan)return
 let [angle,...rects]=plan
 for(let i=0;i<rects.length;i++){
  let [x,z,w,d]=rects[i],f=new Frame(b,x,z,angle)
  if((w>d*1.24&&!i)||i&&w>d){f=f.sub(0,0,pi/2);[w,d]=[d,w]}
  let h1=clamp(max(rise*.84,min(3.4,w*.241))*(i?.739:1),.45,min(w*.491,max(1.193,rise*1.216)))
  if(o.type==='modern')h1=min(h1,.742)
  let cut=o.mission||o.low||o.type==='prairie'?min(w*.478,d*.422):0
  gable(f,w,d,h+.054-.045*i,h1,o.shingles,o.color,o.trim,l,o.finish,cut,o.side,o.craft?.51:.333)
 }
}
export function house(b,record,level,nav=null){
 const [id,kind,h,rise,p,iz,ds,visible,tag,plan]=record
 if(escobitaYards[id])escobitaYard(escobitaYards[id],b,level,nav)
 if(surveyHomes.has(id))return surveyHome(b,record,level,nav)
 if(emersonNorth[id])return emersonNorth[id](b,record,level,nav)
 if(bryantNorth[id])return bryantNorth[id](b,record,level,nav)
 if(id===50998)return youthHouse(b,record,level,nav)
 if(id===50999)return westminsterHouse(b,record,level,nav)
 if(id===59469)return alma235(b,record,level,nav)
 if(id===57509)return bryant215(b,record,level,nav)
 if(websterHomes[id])return nav?websterWalls(nav,id):websterHomes[id](b,level)
 if(lincolnHomes[id])return lincolnHomes[id](b,record,level,nav)
 if(ramonaAddisonHomes[id])return ramonaAddisonHomes[id](b,record,level,nav)
 if(ramonaCornerHomes[id])return ramonaCornerHomes[id](b,record,level,nav)
 if(eastHomes[id])return eastHomes[id](b,record,level,nav)
 if(waverleyHouses.has(id))return waverleyHouses.get(id)(b,record,level,nav)
 if(historic[id])return historic[id](b,record,level,nav)
 if(tag==='addison')return landmarkHouse(b,level,nav)
 if(tag==='garage')return historicGarage(b,level)
 return residence(b,record,level,nav,estimate,garage)
}
function addison(f,level){
 const q=f.sub(-2.74,4.974)
 q.box(0,.715,0,.737,1.22,.415,0xa29880,M.STONE)
 q.box(0,1.334,0,.818,.141,.474,0xb5a784,M.STONE)
 q.front(0,.869,.211,.615,.746,0x6a4a2b)
 sign(q,0,1.047,.223,.552,.107,'BIRTHPLACE',cream,'Fraunces',560,4)
 sign(q,0,.943,.223,.541,.087,'OF SILICON VALLEY',cream,'Fraunces',510,2)
 sign(q,0,.762,.221,.426,.145,'1939',gold,'Fraunces',650,5)
 for(let k=0;k<4;k++)q.front(0,.646-k*.032,.224,.434,.006,0xe7c387)
 let r=rng(751);for(let j=0;j<4;j++)bush(f,5.38,.144,1.2+j*1.29,.878,1.15,0x50613f,r,level)
}

// The low eyebrow of the porch, hipped dormer, window boxes and board-and-batten
// doors distinguish the cluster of shingled buildings at 367 Addison.
function landmarkHouse(b,level,nav){
 const f=new Frame(b,302.85,689.05),r=rng(367)
 const cedar=0x9c6341,green=0x315c4c,edge=0x48725f,putty=0xe9dec0,roof=0x5d4940
 if(nav){
  nav.rect(f,1.51,1.042,7.63,2.096)
  // The green window box stands out from the wall at shoulder level.
  nav.rect(f,-3.599,.188,2.883,.455,.105)
  nav.rect(f,-4.26,4.78,.839,.474)
  return
 }
 f.box(0,2.126,-7.35,10.7,4.17,14.7,cedar,M.SHAKE,31,[.74,.74,1,1])
 f.box(0,.411,-7.35,10.82,.662,14.82,0x806255,M.BRICK,31)
 f.box(0,4.15,-7.35,11.42,.262,15.27,green,M.PLANK)
 f.box(0,4.268,-7.35,11.71,.119,15.56,edge,M.PLANK)
 hip(f.sub(0,-7.35),10.93,14.92,4.37,4.22,roof,green,level,M.ROOF)
 f.box(-3.635,6.21,-8.65,.798,3.124,1.123,0x91593e,M.BRICK)
 f.box(-3.635,7.76,-8.65,.89,.172,1.28,0xba7853,M.BRICK)
 const dorm=f.sub(.221,-2.62)
 dorm.box(0,5.476,0,4.529,2.324,3.876,cedar,M.SHAKE)
 dorm.box(0,6.644,0,5.155,.207,4.513,green,M.PLANK)
 hip(dorm,4.651,3.969,6.793,1.299,roof,green,level,M.ROOF)
 for(let q of [-1,1]){
  const side=f.sub(5.35*q,-7.35,-q*pi/2)
  for(let i of [-5,-2.1,1.2,4.87])upperWindow(side,i,2.351,1.425,1.993,green,0,level)
  const d=side.sub(0,-2.511)
  d.box(0,5.351,0,4.672,2.306,3.85,cedar,M.SHAKE)
  hip(d,4.737,4.084,6.551,1.289,roof,green,level,M.ROOF)
  for(let x of [-.92,.92])upperWindow(d.sub(0,1.928),x,5.466,1.37,1.226,green,0,level)
 }
 for(let i=-1;i<=1;i++)upperWindow(dorm.sub(0,1.944),i*1.157,5.621,.987,1.19,green,0,level,0xded1b2)
 for(let i of [-1,0,1])upperWindow(f,-3.599+i*.843,2.417,.739,1.745,green,0,level)
 for(let i of [-1,0,1])upperWindow(f,2.981+i*.957,2.42,.867,1.64,green,0,level)
 door(f.sub(-.734,0),0x543a26,green,level,.752,1.16)
 if(level<1)return
 dorm.box(0,4.841,2.091,3.994,.263,.453,green,M.PLANK)
 dorm.box(0,4.985,2.091,4.067,.076,.54,edge,M.PLANK)
 for(let j=-11;j<=11;j++)dorm.box(.168*j,4.84,2.32,.096,.201,.057,edge)
 f.box(-3.599,1.49,.188,2.883,.292,.455,green,M.PLANK)
 for(let j=0;j<8;j++)bush(f,-4.87+j*.363,1.596,.284,.285,.243,r.pick(greens),r,level,r.pick(blooms))
 f.box(1.491,.419,1.041,7.648,.648,2.087,cedar,M.SHAKE)
 f.box(1.491,.712,1.041,7.714,.1,2.172,green,M.PLANK)
 f.box(1.491,3.842,1.035,7.978,.231,2.526,green,M.PLANK)
 hip(f.sub(1.495,1.021),7.521,1.872,4.016,.775,roof,green,level,M.ROOF)
 for(let x of [-2.105,.645,4.971]){
  f.box(x,.988,1.821,.386,.503,.395,green,M.PLANK)
  f.pole(x,1.821,1.184,2.486,.154,putty,M.PLANK,.133,12)
  for(let y of [1.239,3.556])f.pole(x,1.821,y,.088,.19,putty,M.PLANK,.199,12)
  f.box(x,3.676,1.821,.43,.129,.413,putty,M.PLANK)
 }
 f.box(2.71,1.537,1.832,4.376,.086,.129,green,M.PLANK)
 for(let j=0;j<22;j++)f.box(.869+j*.185,1.132,1.823,.077,.809,.079,green,M.PLANK)
 for(let i=0;i<4;i++)f.box(-.739,.195+.15*i,2.819-.268*i,1.985,.153,.485,0xc2b6a1,M.CONCRETE)
 for(let i of [-1,1]){
  f.box(-.723+i*1.114,.789,2.447,.396,1.27,1.143,cedar,M.SHAKE)
  f.box(-.723+i*1.114,1.463,2.447,.464,.126,1.207,green,M.PLANK)
 }
 sign(f,-.746,3.848,2.32,.811,.184,'367',cream,'Fraunces',630,6)
 f.flat(-.726,.138,5.19,1.939,4.534,0xe0cdb2,M.CONCRETE)
 for(let x of [-3.863,2.811]){
  bed(f,x,.128,2.751,x<0?2.25:4.35,.887,level,r,0xeaca81)
  for(let i=0;i<5;i++)bush(f,x+r.b(-1,1),.119,3.524,.534,r.b(.556,.964),r.pick(greens),r,level,r.pick(blooms))
 }
 addison(f.sub(-1.52,-.194),level)
}
function historicGarage(b,l){
 const f=new Frame(b,295.9,669.8),trim=0x294c38,door=0x53744d,cedar=0x996240
 f.box(0,1.277,-3.3,4.6,2.449,6.6,cedar,M.SHAKE)
 gable(f.sub(0,-3.3),4.6,6.601,2.57,1.145,0x655143,cedar,trim,l,M.ROOF,0,M.SHAKE,.271)
 f.box(0,1.276,.098,3.952,2.31,.188,trim,M.PLANK)
 for(let d of [-1,1]){
  const t=f.sub(d*.924,.211)
  t.front(0,1.213,0,1.808,2.137,door,M.PLANK)
  for(let i of [-1,1])t.front(i*.84,1.215,.035,.135,2.117,trim)
  for(let y of [.211,1.446,2.216])t.front(0,y,.03,1.805,.128,trim)
  t.beam([-d*.789,.278,.042],[d*.777,1.37,.042],.131,.064,trim,M.PLANK)
  for(let j=-1;j<=1;j++)for(let k of [1.673,1.981])t.front(j*.496,k,.049,.452,.259,0x404937,M.GLASS)
  t.ball(-d*.685,1.156,.097,.043,0xc2aa65,M.METAL)
  f.box(d*2.247,1.322,.101,.146,2.592,.111,trim)
 }
 f.flat(0,.142,13.592,3.21,27.052,0xb8aa96,M.GRAVEL)
 for(let x of [-1,1])f.flat(x*.908,.164,13.612,.495,27.09,0xcbbca3,M.CONCRETE)
 if(l===2){
  let r=rng(174)
  for(let i=0;i<16;i++){
   bush(f,-1.897,.139,1.3+i*1.31,.51,r.b(.591,1.414),r.pick(greens),r,l)
   if(i<3)bush(f,1.81,.126,1.268+i*1.132,.619,1.019,r.pick(greens),r,l)
  }
 }
}
