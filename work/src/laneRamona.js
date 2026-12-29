import {alFresco520} from './wineLanterns.js'
import {tastingRoom} from './wineRoom.js'
import {deLemos} from './ramonaStudio.js'
import {wineWalls,stairWalls} from './ramona520Plan.js'
// The west side of the pedestrian section. The parcel polygon covers four
// buildings. Preserve their separate roof ridges, courts and shop thresholds.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,abs,round,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,bronze,paper,silver,course,reveal,pane,door,tiles} from './millwork.js'
import {glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair} from './props.js'
import {pots,bush} from './garden.js'
import {arcade} from './ramona.js'
import {oak,aged,gild,walls,sash,redTile,balcony,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

const ram=(b,z,x=76.665)=>new Frame(b,x,z,-pi/2)
const clay=0xa45739,soot=0x4c423b,flower=0xf06d65,wall=0xf4e6ce,terra=0xb4775a
const bays=[[60.72,3.279],[65.029,3.42],[69.27,3.299]]
const gothic=[[73.84,3.577],[78.244,3.626]]
const pointed=(f,l,w,b,y,r,t,d,c)=>{
 // Two arcs meet in a sharp peak.
 let n=l===2?14:l?9:6
 for(let s of [-1,1]){
  f.sub(s*w*.5,-d*.5,s*pi/2).front(0,(y+b)*.5,0,d,y-b,c,M.STUCCO)
  let p=(i,z)=>[s*w*.5*(1-(i/n)**2),y+r*(i/n),z]
  let u=([x,Y,z])=>f.p(x,t,z)
  for(let j=0;j<n;j++){
   let a=p(s===1?j+1:j,0),A=p(s===1?j:j+1,0)
   f.b.quad(f.p(...a),f.p(...A),u(A),u(a),c,M.STUCCO)
   f.b.quad(f.p(...A),f.p(...a),f.p(a[0],a[1],-d),f.p(A[0],A[1],-d),tint(c,.919),M.STUCCO)
   f.b.quad(f.p(A[0],A[1],-d),f.p(a[0],a[1],-d),f.p(a[0],t,-d),f.p(A[0],t,-d),c,M.STUCCO)
  }
 }
}
function ironBalcony(f,w,y,h,d,c,l){
 f.box(0,y-.052,d*.5,w,.114,d,aged,M.PLANK)
 for(let s of [-1,1])f.beam([s*w*.465,y-.632,0],[s*w*.465,y-.075,d-.069],.044,.05,c,M.METAL)
 let sides=[f.sub(0,d-.02),...[-1,1].map(s=>f.sub(s*(w/2-.019),d/2,-s*pi/2))]
 for(let [i,q] of sides.entries()){
  let L=i?d:w
  for(let H of [h,.125])q.box(0,y+H,0,L,.045,.054,c,M.METAL)
  if(!l)continue
  let n=round(L/.183)
  for(let k=0;k<=n;k++)q.box((L-.026)*(k/n-.5),y+h*.5,0,.022,h,.024,c,M.METAL,13)
  if(!i&&l===2)for(let k=0;k<n;k+=2){
   let x=L*((k+1)/n-.5)
   for(let s of [-1,1]){
    q.ring(x+s*.066,y+h*.55,.002,.063,.164,.015,c,M.METAL,10,-.22*pi,1.67*pi)
    q.beam([x+s*.049,y+.089,.004],[x-s*.033,y+h-.015,.004],.017,.017,c,M.METAL)
   }
  }
 }
}
// Concealed retail interiors behind the three arched bays of the first
// Monterey balcony. The middle arch is the deeply shaded shared doorway.
function fineGoods(f,w,l,j){
 let g=f.sub(0,-.184)
 let c=j?0x746248:0x704f32
 if(l){
  room(g,w,3.535,4.214,j?0xc8bb9e:0x9b8c74,0xa18361,0xe2d5bc)
  tracklights(g,0,-.53,3.346,w*.81,4,l)
  glazing(g,0,w,.411,3.572,1,c,l,0,2.875,.061,.418)
  counter(g.sub(0,-.553),w-.219,.827,.668,j?0xbdad8d:0x543b2e,0xe3d2b4)
  if(j){
   // Apothecary shelving and rows of little white and amber dispensers.
   let v=g.sub(-.33,-2.713)
   let R=rng(5302019)
   for(let H of [1.134,1.513,1.892,2.271]){
    v.box(0,H,0,1.762,.071,.294,c,M.PLANK)
    if(l===2)for(let k=-5;k<=5;k++)if(R()>.197){
     let t=R.b(.096,.207),x=k*.125
     v.pole(x,.063,H+.036,t,.044,R.pick([paper,paper,0xa97046]),M.MATTE,.042,6)
     v.pole(x,.063,H+.036+t,.034,.03,c,M.METAL,.03,6)
    }
   }
   for(let s of [-1,1]){
    g.box(s*.842,1.008,-.629,.406,.36,.278,paper)
    if(l===2)for(let k=-1;k<=1;k++)bottle(g,l,s*.842+k*.126,1.188,-.574,0x76513f,.04,.187,0xeee7d5)
   }
   pots(g,.207,-.416,rng(44),l,.635,0xf4e7b2,.828)
  }else{
   counter(g.sub(.111,-2.85),w-.451,.936,.543,c,0x95836c)
   for(let k=-2;k<=2;k++){
    let v=g.sub(k*.565,-.471-.091*abs(k),-.095*k)
    let velvet=k%2?0x413435:0xddd1bc,h=.857+(.08*sin(k*2))
    v.box(0,h,0,.416,.079,.319,c,M.PLANK)
    v.box(0,h+.067,0,.344,.063,.271,velvet,M.FABRIC)
    v.ball(0,h+.246,0,.152,velvet,M.FABRIC,.198,.092,7)
    if(l===2){
     v.ring(0,h+.369,.078,.097,.174,.012,gild,M.METAL,15,pi,TAU)
     v.disk(0,h+.193,.089,.025,.035,0x8faebc,M.CHROME,8)
     v.front(.079,h+.103,.149,.077,.034,paper)
    }
   }
  }
 }else pane(g,0,w,.431,3.54,1,c,56,0)
 f.box(0,.27,-.092,w,.322,.184,wall,M.STUCCO)
 f.box(0,.436,-.074,w+.082,.064,.218,tint(c,1.116),M.STONE)
 f.ring(0,2.182,-.048,w/2-.073,1.118,.074,c,M.PLANK,l?22:9)
 for(let s of [-1,1]){
  f.box(s*(w/2-.03),1.31,-.067,.081,1.797,.138,c,M.PLANK)
  g.box(s*(w/2-.383),1.747,.024,.032,2.411,.069,c,M.METAL)
  g.box(s*(w/2-.213),1.731,.024,.409,.034,.062,c,M.METAL)
 }
 if(j){
  sign(g,0,2.392,.046,1.693,.221,'FOREST SPA',paper,'Fraunces',480,7)
  sign(g,0,2.213,.047,.986,.116,'BOUTIQUE',paper,'Sans',500,16)
 }else{
  sign(g,0,2.345,.053,1.756,.226,'MANSOOR',paper,'Fraunces',600,7)
  sign(g,0,2.172,.054,1.11,.102,'FINE JEWELERS',paper,'Sans',500,11)
 }
}
function monterey(b,l){
 let f=ram(b,65.006),w=12.787,big=4.365,top=7.425
 let opens=bays.map(([z,W])=>[f.z-z,W,.092,big])
 walls(f,-w/2,w/2,.092,big,opens,wall)
 for(let [i,[x,W]] of opens.entries()){
  let v=f.sub(x,0)
  if(i===1){
   let d=1.774,q=arcade(v,W,.092,2.225,1.062,big,d,l,wall)
   q.box(0,.109,d/2,W,.092,d,terra,M.TILE)
   q.front(0,2.307,0,W,4.34,wall,M.STUCCO)
   lantern(q,0,2.931,.596,l,1.222)
   for(let s of [-1,1]){
    let t=q.sub(s*W/2,d*.5,s*pi/2)
    door(t,0,.016,1.078,2.705,oak,l,'530',false,s===1?55:56,true,.33)
    menu(t,-.696,1.558,.059,.225,.318,s===1?'Forest Spa':'Mansoor',l)
   }
  }else{
   arcade(v,W,.465,2.182,1.192,big,.184,l,wall)
   fineGoods(v,W,l,i===2)
  }
 }
 let up=4.515,holes=[-4.228,0,4.228].map(x=>[x,1.24,up,6.849])
 walls(f,-w/2,w/2,big,top,holes,wall)
 for(let [x,W,y,t] of holes){
  sash(f,l,x,W,y,t,wall,oak,2,6.38,.167,.053)
  for(let s of [-1,1]){
   let X=x+s*.853
   f.box(X,5.679,.046,.4,2.327,.098,0x554332,M.PLANK)
   if(l===2)for(let k=0;k<12;k++)f.box(X,4.698+k*.18,.102,.336,.044,.041,0x705747,M.PLANK,21)
  }
 }
 let coral=0xA56353
 balcony(f,l,w,4.415,1.134,coral,.955)
 redTile(f,l,w+.11,7.231,-3.227,4.685,.915,clay,1.486)
 if(l)for(let s of [-1,1]){
  f.box(s*(w/2-.106),5.863,1.032,.162,2.904,.167,aged,M.PLANK)
  let x=s*2.181
  lantern(f,x,2.894,.219,l)
  pots(f,x,.419,rng(511+s),l,1.13,s>0?0xe68787:0xedc7ac,.151)
  if(s===1)sign(f,x,1.996,.013,.362,.136,'530',aged,'Fraunces',650,5)
 }
}


export function barrel(f,l,y=.153){
 let c=0x795035
 f.pole(0,0,y,.479,.288,c,M.PLANK,.355,14)
 f.pole(0,0,y+.472,.481,.355,c,M.PLANK,.288,14)
 for(let j=0;j<4;j++){
  let r=j===0||j===3?.316:.359
  f.pole(0,0,y+.079+j*.259,.048,r,0x544c40,M.METAL,r,14)
 }
}
function florist(b,l){
 // 536, low beam-and-stucco bay after the pair of pointed arches.
 let f=ram(b,83.553),w=5.354,C=0xffecd1
 let t=4.635
 walls(f,-w/2,w/2,.096,t,[[0,3.788,.149,2.956]],wall)
 for(let j=-3;j<=3;j++)f.box(j*.719,4.097,.101,.141,.16,.329,aged,M.PLANK)
 course(f,0,4.311,.011,w,wall,[[0,.086,.072],[.093,.11,.133],[.236,.126,.072]],M.STUCCO)
 redTile(f,l,w+.127,4.583,-2.088,2.388,.886,clay,.377)
 f.box(0,3.048,.023,3.987,.102,.171,aged,M.PLANK)
 let v=reveal(f,0,3.788,.149,2.956,.317,aged,M.PLANK)
 let logo=emblem('flowers',216,77,[['April 23',108,21,144,34,'Fraunces',560,2],['F L O R I S T',108,57,192,21,'Fraunces',510,6]])
 sign(f,0,3.572,.037,2.069,.73,logo,0x4e3d33)
 if(!l){pane(v,0,3.788,.166,2.956,2,oak,56,0);return}
 room(v,3.963,3.181,4.323,0xdfc9b3,0xbe936d,0xe6dcca)
 entry(v,1.214,0,1.229,2.966,aged,l,'536',false)
 glazing(v,-.648,2.48,.63,2.966,1,aged,l,0,2.436,.055)
 v.box(-.648,.382,0,2.49,.475,.143,aged,M.PLANK)
 for(let s of [-1,1])v.box(1.88*s,1.574,0,.096,2.806,.225,aged,M.PLANK)
 pendants(v,l,0,-1.305,2.33,2.945,2.415,3,0xd3b78e)
 counter(v.sub(-.446,-2.014),2.711,.944,.686,0xae8b69,0xe7dfd5)
 let r=rng(536)
 for(let j=0;j<8;j++){
  let h=j%4===1?.947:.659,k=j<4?j:j-4
  let q=v.sub(-1.488+k*.51,j<4?-.337:-1.837)
  if(j<4)q.box(0,(h+.15)/2,0,.502,h-.15,.413,0xbb9268,M.PLANK)
  q.pole(0,0,h,.216,.092,0xded6c3,M.STONE,.123,8)
  let col=r.pick([0xc24f4c,0xe4a2a0,0xefaf5c,0xf7cdb5,0xda8079,0xd05234])
  if(l<2)q.ball(0,h+.382,0,.177,col,M.FABRIC)
  else for(let k=0;k<8;k++){
   let X=r.b(-.154,.154),Y=r.b(.409,.666),Z=r.b(-.12,.12)
   q.beam([0,h+.219,0],[X,h+Y,Z],.013,.015,0x69713d)
   q.ball(X,h+Y,Z,.066,tint(col,r.b(.731,1.19)),M.FABRIC,.06,.071,5)
  }
 }
 sign(v,-.701,1.91,.057,1.316,.316,'April 23',C,'Fraunces',540,4)
 for(let s of [-1,1])pots(f,s*2.212,.207,r,l,.917,s===-1?0xeeafaa:0xe59a7d)
}


const goodColor=0x4796c2
function goodThing(f,w,l){
 let c=0xe9ddce,v=f.sub(0,-1.895)
 let logo=emblem('goodthing',135,108,[['GOOD',67,26,121,39,'Sans',900,-7],['THING',67,65,127,41,'Sans',900,-8],['COFFEE & DESSERT',67,96,110,10,'Sans',520,5]])
 let x=-1.044,W=1.071,V=1.949,u=.609
 v.box(0,.141,.836,w,.064,1.666,0xa65c41,M.TILE)
 for(let s of [-1,1])v.box(s*1.69,2.303,0,.252,4.413,.188,wall,M.STUCCO)
 v.box(0,3.764,0,w,1.466,.23,wall,M.STUCCO)
 v.box(-.452,1.557,0,.179,2.964,.172,c,M.PLANK)
 v.box(u,.422,0,V,.523,.178,c,M.PLANK)
 v.box(0,3.013,0,w-.168,.116,.189,c,M.PLANK)
 if(l){
  room(v,w,3.143,6.133,0xe3d5c4,0x978170,0xf5ebd5)
  entry(v,x,.012,W,2.986,c,l,'',false,2.447)
  glazing(v,u,V,.676,2.983,1,c,l,0,0,.058,.371)
  counter(v.sub(.989,-2.164),1.29,1.159,2.203,0xe4ddcf,0xf6ead3)
  tablet(v,.825,-1.33,1.172,l)
  for(let j=0;j<4;j++){
   let t=v.sub(.599,-1.844-.132*j)
   t.pole(0,0,1.159,.098,.041,paper,M.MATTE,.056,7)
  }
  v.box(.801,1.432,-2.224,.754,.528,.547,0x5e544a,M.METAL)
  for(let j=0;j<4;j++)v.box(1.073,2.117-j*.149,-3.548,.907,.109,.086,paper,M.PLANK)
  for(let h of [0,1,2]){
   let t=v.sub(.573-h*.298,-1.209-h*1.694)
   let y=2.492-.042*h
   t.pole(0,0,y+.12,.502,.012,silver,M.METAL)
   t.ball(0,y,0,.311+h*.018,0xffdfab,M.GLOW,.209,.29,11)
   if(l===2)for(let j=-3;j<=3;j++)t.pole(0,0,y+.053*j,.008,(.313+h*.017)*Math.sqrt(1-(.245*j)**2),0xe9bc86,M.METAL,(.313+h*.017)*Math.sqrt(1-(.245*j)**2),14)
  }
  // White stair, continuing into the mezzanine.
  for(let j=0;j<13;j++){
   let y=j*.179,Z=-1.193-j*.318
   v.box(-1.364,.24+y/2,Z,.746,y+.18,.319,0xf6eae2,M.PLANK)
   v.box(-1.364,.34+y,Z,.759,.048,.338,oak,M.PLANK)
   if(l===2)v.box(-.988,.806+y,Z,.044,.918,.046,c,M.PLANK)
  }
  v.beam([-.988,1.237,-1.031],[-.988,3.251,-4.583],.075,.069,c,M.PLANK)
  v.box(0,2.725,-5.413,w,.216,1.397,c,M.PLANK)
  let q=v.sub(.497,.269)
  q.box(0,.564,0,1.21,.043,.388,paper,M.METAL)
  for(let s of [-1,1])for(let z of [-.14,.141])q.box(.573*s,.364,z,.027,.398,.027,paper,M.METAL)
  for(let j=-9;j<=9;j++)q.beam([j*.064,.537,-.141],[j*.064,1.02,-.233],.026,.036,paper,M.METAL)
  q.box(0,1.011,-.234,1.184,.025,.028,paper,M.METAL)
  pots(v,1.354,.383,rng(532),l,.728,0,.17)
  bush(v,1.354,.721,.39,.379,.936,0x60753d,rng(5322),l)
 }else pane(v,0,w,.192,3.01,1,c,51,0)
 for(let j=0;j<3;j++)sign(v,-.452,1.913-.137*j,.099,.107,.117,'532'[j],paper,'Sans',520,2)
 sign(v,.64,1.909,.016,.771,.619,logo,goodColor)
}
function pairedLoggias(mesh,l){
 let f=ram(mesh,76.138),w=9.477,C=0xf6ead9,b=4.391
 let openings=gothic.map(([Z,W])=>[f.z-Z,W,.09,b])
 walls(f,-w/2,w/2,.09,b,openings,C)
 f.flat(0,.152,-.967,w,1.984,0x897b70,M.STONE)
 for(let [i,[x,W]] of openings.entries()){
  let q=f.sub(x,0)
  pointed(q,l,W,.09,1.289,2.81,b,.447,C)
  q.box(0,4.317,-1.199,W,.148,1.666,wall,M.STUCCO,32)
  for(let s of [-1,1])q.sub(s*W/2,-1.131,s*pi/2).front(0,2.204,0,1.442,4.193,C,M.STUCCO)
  for(let k=-2;k<=2;k++)q.box(k*.648,4.204,-1.104,.103,.133,1.503,aged,M.PLANK)
  if(i===0)goodThing(q,W,l)
  else{
   // Recently offered for lease. Keep the period doors, transoms and
   // a view of the bare shop floor, without guessing a replacement name.
   let v=q.sub(0,-1.819)
   v.box(0,3.609,0,W,1.522,.145,C,M.STUCCO)
   if(l){
    room(v,W,3.107,5.099,0xb2a795,0xb4987a,0xe5dacb)
    tracklights(v,0,-2.32,2.893,W-.414,4,l)
    entry(v,0,0,1.754,2.877,aged,l,'534')
    for(let s of [-1,1]){
     glazing(v,s*1.338,.919,.347,2.879,1,aged,l,0,2.441)
     v.box(s*1.338,.259,0,.919,.198,.071,aged,M.PLANK)
    }
    let p=emblem('forlease',121,66,[['FOR LEASE',60,22,102,22,'Sans',790,1],['RETAIL SPACE',60,48,86,12,'Sans',530,3]],'#305567')
    v.front(-1.279,1.677,.054,.628,.331,paper,M.SIGN,p)
   }else pane(v,0,W,.194,2.895,3,oak,23,0)
  }
 }
 let holes=openings.map(([x])=>[x,1.255,4.846,6.876])
 walls(f,-w/2,w/2,b,7.993,holes,C)
 for(let [x,W,y,t] of holes){
  let q=sash(f,l,x,W,y,t,C,0x40413d,2,5.876,.218,.067)
  if(l)for(let s of [-.332,.336]){
   q.box(s,6.052,.076,.032,1.7,.032,aged,M.METAL)
   for(let h of [5.354,5.625,6.109,6.347,6.589])q.box(s,h,.075,.59,.031,.036,aged,M.METAL)
  }
  ironBalcony(f.sub(x,0),2.608,4.792,.989,.596,iron,l)
 }
 for(let x of [-4.332,.119,4.345]){
  if(!l)break
  let R=rng(x+16)
  f.pipe([x,3.587,.015],[x,3.619,.388],.015,iron,M.METAL)
  for(let s of [-1,1])f.pipe([x,3.603,.348],[x+s*.179,3.129,.348],.007,iron,M.METAL)
  f.pole(x,.348,3.015,.121,.121,0xae6b43,M.STONE,.204,8)
  bush(f,x,3.101,.346,.178,.097,0x617038,R,l,0xe99673)
 }
 course(f,0,7.142,.007,w,C,[[0,.11,.083],[.134,.099,.061],[.208,.067,.119]],M.STUCCO)
 redTile(f,l,w+.061,7.918,-1.805,2.002,.361,clay,.212)
}


// 538 Coupa Café. Low roof with real round tile ends and extended
// brackets. The cafe sign sits on the dark timber below the eaves.
function coupa(b,l){
 let f=ram(b,89.38,76.244),w=6.301,c=0x553524
 let W=5.156,x=0,D=1.513,S=(W-D)*.5,t=3.596
 walls(f,-w/2,w/2,.09,t,[[0,W,.15,2.796]],wall)
 let q=reveal(f,0,W,.151,2.795,.345,c,M.PLANK)
 if(l){
  room(q,W+.232,3.131,6.951,0xc4885c,0x956a50,0xcfad88)
  entry(q,x,0,D,2.788,c,l,'538',true,2.381)
  for(let s of [-1,1]){
   let u=s*(D+S)*.5
   glazing(q,u,S,.813,2.79,1,c,l,0,2.466,.064,.415)
   q.box(u,.472,0,S,.641,.138,wall,M.STUCCO)
   q.box(u,.79,.065,S+.029,.088,.25,c,M.PLANK)
   let v=q.sub(u,-.797,0,.16)
   v.box(0,.709,0,.751,.07,.64,0x98553d,M.PLANK)
   v.pole(0,0,0,.7,.051,iron,M.METAL)
   for(let k of [-1,1]){
    chair(v.sub(.591*k,0,k*pi/2),l,0xb1693a,c)
    cups(v,l,k*.221,.744,.066)
   }
   v.box(0,.821,-.183,.123,.146,.087,bronze)
  }
  let counterQ=q.sub(-1.102,-3.923)
  counter(counterQ,2.788,1.147,.758,0x984535,0xccb08b)
  displayCase(counterQ,-.464,.061,1.435,.601,.654,1.146,l)
  tablet(counterQ,.547,.119,1.159,l)
  for(let j=0;j<4;j++)counterQ.box(.896,1.241+j*.066,.025,.306,.085,.171,0xefdfb8)
  pendants(q,l,-.281,-2.681,2.248,3.066,3.794,5,0xc16440)
  for(let j=0;j<3;j++)menu(q,-1.827+.914*j,2.181,-5.927,.838,1.102,['Coffee','Chocolate','Breakfast'][j],l,c,0xe2d5ae,0x413c32)
  bottleRack(q,l,1.573,-5.681,1.506,1.167,3,c)
  for(let j=0;j<3;j++){
   let t=q.sub(2.427,-2.542-1.242*j)
   t.box(0,.536,0,.537,.709,.876,0x84483b,M.FABRIC)
   t.box(.194,.896,0,.214,.714,.876,0x8c4432,M.FABRIC)
   t.box(-.632,.89,0,.728,.067,.787,oak,M.PLANK)
   t.pole(-.632,0,.162,.721,.052,iron,M.METAL)
   cups(t,l,-.647,.927,.08)
  }
 }else pane(q,0,W,.185,2.788,3,c,50,0)
 redTile(f,l,w+.166,3.49,-2.881,3.535,1.339,clay,.734)
 f.box(0,3.059,.054,W+.3,.457,.218,c,M.PLANK)
 f.box(0,3.327,.214,W+.682,.199,.422,aged,M.PLANK)
 for(let s of [-1,1]){
  f.box(s*(W/2+.083),2.081,.103,.163,1.986,.241,c,M.PLANK)
  f.beam([s*(W/2+.193),2.688,.081],[s*(W/2+.193),3.401,.599],.132,.15,aged,M.PLANK)
  lantern(f,s*(W/2+.172),2.446,.253,l)
  pots(f,s*2.407,.309,rng(538+s),l,.953,0,.159)
 }
 let mark=emblem('coupa',205,56,[['Coupa Café',102,26,194,44,'Fraunces',620,4]])
 sign(f,0,3.049,.171,1.66,.399,mark,0xf5e7c6)
 if(l){
  sign(q,1.648,1.939,.022,1.09,.277,mark,paper)
  menu(f,-2.106,1.379,.129,.404,.523,'Coupa Café',l)
 }
}
// Gallery entrance on the north, tea room to the south. Their shared
// second story has heavy wood posts and a sunken balcony.
function tea(b,l){
 let f=ram(b,96.225,76.725),w=7.392
 let t=3.601,holes=[[-1.613,3.022,.093,t],[1.559,2.676,.093,t]]
 walls(f,-w*.5,w*.5,.093,t,holes,wall)
 for(let [i,[x,W]] of holes.entries()){
  let q=f.sub(x,0),v=arcade(q,W,.097,2.115,1.021,t,.706,l,wall)
  let c=i?0x393632:0x514032
  q.flat(0,.169,-.352,W,.714,0x966445,M.TILE)
  v.box(0,3.421,0,W,.57,.177,wall,M.STUCCO)
  if(l){
   room(v,W,3.22,5.38,i?0xe6e9dd:0xd7c49a,0xaf9578,0xe4dbce)
   if(i){
    entry(v,-.677,0,1.192,3.142,c,l,'540',false,2.492)
    glazing(v,.62,1.363,.446,3.142,1,c,l,0,2.492)
    v.box(.62,.284,0,1.381,.308,.135,c,M.PLANK)
    tracklights(v,0,-1.97,3.059,W-.241,4,l)
    // A painting suspended against the white gallery wall.
    let g=v.sub(.197,-2.992)
    g.box(0,1.67,.01,1.762,1.456,.109,0x614c36,M.PLANK)
    g.front(0,1.674,.068,1.661,1.365,0xdecbc1)
    for(let k=0;k<6;k++){
     let C=[0x915747,0x718c84,0xebae70,0xa2493c,0xcfa689,0x406769][k]
     g.disk(.557*cos(k*2.157),1.633+.356*sin(k*3.884),.078+k*.006,.185,.284,C,M.FABRIC,13)
    }
    let logo=emblem('walsh',152,66,[['PAMELA WALSH',76,18,146,21,'Sans',490,7],['GALLERY',76,45,116,14,'Sans',510,11]])
    sign(v,.621,1.93,.016,1.216,.528,logo,paper)
    q.box(.009,3.267,.188,2.287,.253,.12,aged,M.PLANK)
    sign(q,0,3.27,.253,2.152,.198,'PAMELA WALSH GALLERY',paper,'Sans',620,5)
   }else{
    entry(v,.73,0,1.137,3.129,c,l,'542',false,2.462)
    glazing(v,-.682,1.641,.608,3.134,1,c,l,0,2.452,.061,.412)
    v.box(-.682,.379,0,1.641,.476,.135,c,M.PLANK)
    pendants(v,l,0,-1.747,2.073,3.127,1.705,2,0xb59559)
    counter(v.sub(-.273,-3.329),2.075,1.038,.565,0x6c5542,0xdfcbaa)
    let r=rng(542)
    for(let y of [1.102,1.416,1.73,2.045,2.358]){
     v.box(-.211,y,-4.217,2.329,.071,.307,c,M.PLANK)
     if(l===2)for(let k=-5;k<=5;k++){
      let C=r.pick([0xae4142,0x506563,0xe6d4aa,0x3b5153,0xa56949])
      v.pole(-.215+k*.201,-4.17,y+.031,.215,.079,C,M.METAL,.081,7)
      v.pole(-.215+k*.201,-4.17,y+.242,.029,.086,gild,M.METAL,.086,7)
     }
    }
    menu(q,-1.725,1.531,.023,.324,.457,'Tea Time',l)
    sign(v,-.691,1.858,.032,1.178,.281,'Tea Time',paper,'Fraunces',540,4)
    q.box(0,3.26,.174,2.106,.281,.134,0x414131,M.PLANK)
    sign(q,0,3.262,.245,1.918,.21,'TEA TIME',0xf5e0b9,'Fraunces',630,9)
   }
  }else pane(v,0,W,.164,3.161,2,c,56,0)
 }
 lantern(f,.061,2.43,.226,l)
 let holesTop=[[-2.439,.788,3.947,5.769],[0,1.408,3.694,5.887],[2.439,.787,3.947,5.769]]
 let g=f.sub(0,-.877)
 walls(g,-w*.5,w*.5,t,6.321,holesTop,wall)
 for(let [x,W,y,Y] of holesTop)sash(g,l,x,W,y,Y,wall,oak,2,5.279)
 for(let s of [-1,1]){
  f.box(s*(w/2-.218),4.871,-.442,.437,2.65,.882,wall,M.STUCCO)
  f.box(s*1.713,4.874,.087,.169,2.673,.188,aged,M.PLANK)
  f.beam([s*1.713,5.399,.073],[s*.905,6.031,.073],.124,.167,aged,M.PLANK)
 }
 balcony(g,l,w-.662,3.672,1.137,aged,.839)
 redTile(f,l,w+.144,6.186,-2.659,3.503,1.416,clay,.951)
}


function shopRoofs(b,l){
 // Footprint steps are from the city data. Returns and the lower roofs are
 // deliberately stepped, leaving glimpses of ridge tile in the side views.
 const pieces=[
  [45.73,47.59,59.999,57.194,8.057],
  [46.986,57.1,59.989,58.614,7.993],
  [46.98,58.609,76.662,71.401,7.412],
  [50.411,71.401,76.663,80.88,7.979],
  [50.407,80.89,76.661,86.23,4.688],
  [45.819,86.23,76.239,92.532,3.825],
  [50.762,92.53,76.72,99.836,6.154]
 ]
 for(let [j,[x,z,X,Z,H]] of pieces.entries()){
  let W=X-x,D=Z-z
  let f=ram(b,(z+Z)/2,X)
  f.box(0,H*.5,-W*.5,D,H,W,wall,M.STUCCO,14)
  f.flat(0,H,-W*.5,D,W,0x9b8573,M.GRAVEL)
  let g=new Frame(b,x,(z+Z)/2,pi/2)
  let n=round(D/3.3)
  if(l){
   if(D>3.9){
    door(g,.035,.042,1.171,2.493,0x645647,l)
    g.pole(-1.134,.071,.123,H-.098,.06,0x6f6960,M.METAL)
    for(let y of [2.219,1.944])g.box(-.839,y,.042,.35,.166,.098,0x625e56,M.METAL)
   }
   if(H>5.99)for(let i=0;i<n;i++)pane(g,(i+.5-n/2)*D/n,1.303,H-2.667,H-1.228,2,aged,23,l,.056,H-1.722)
  }
  if(j===0){
   // The east slope and three dormers are drawn with the studios.
   let p=new Frame(b,x,z+D/2,pi/2)
   tiles(p,0,H-.067,-W*.5,D+.138,W*.5+.174,2.72,clay,l)
  }else if(j>1){
   let X=W*.556
   f.box(0,H+.246,-X,1.45,.493,1.279,0xb6ac9f,M.METAL)
   f.box(0,H+.526,-X,1.53,.078,1.366,0xccc6ba,M.METAL)
   f.pole(-.537,-X+1.131,H,.865,.075,0x7f766e,M.METAL)
  }
 }
}
export function ramonaWest(b,rec,l){
 shopRoofs(b,l)
 tastingRoom(b,l)
 deLemos(b,l)
 alFresco520(b,l)
 for(let z of [48.534,55.451])barrel(ram(b,z,76.761),l)
 monterey(b,l)
 pairedLoggias(b,l)
 florist(b,l)
 coupa(b,l)
 tea(b,l)
}
export function westWalls(g,r){
 let path=r[4].slice()
 // Remove the arcade and shared jewelry/spa entry from the solid parcel.
 path.splice(34,4,
  76.64,86.23,76.64,80.037,
  74.86,80.037,74.86,76.444,76.64,76.444,
  76.64,75.608,74.828,75.608,74.828,72.052,76.649,72.052,
  76.649,66.724,74.909,66.724,74.909,63.327,76.649,63.327,
  76.649,58.614)
 // Keep the old back building and the rest of the block solid, except
 // where the stair comes down into the L-shaped court.
 const elbow=path.findIndex((x,i)=>!(i%2)&&x===60.01&&path[i+1]===53.55)
 path.splice(elbow+2,path.length,60.016,47.58)
 path.splice(0,6)
 g.poly(path,.067)
 wineWalls(g)
 stairWalls(g)
 alFresco520(null,0,g)
 for(let [x,z,R] of [[76.78,55.434,.359],[76.697,48.55,.341],[77.045,62.812,.387],
  [77.084,67.186,.387],[75.171,72.482,.311],[76.878,81.345,.297],[76.921,85.77,.322],
  [76.59,86.995,.305],[76.56,91.806,.304]])g.disc(x,z,R)
 g.wall(75.165,72.759,75.165,73.943,.236)
 return true
}

