import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,max,round,ceil,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper,pane,door} from './millwork.js'
import {pots,bush} from './garden.js'
import {arcade} from './ramona.js'
import {walls,lantern} from './laneDetails.js'

import {gable} from './lanePerry.js'

// The old First Christian Church at Florence and Lytton. The round
// window goes in the eastern gable, facing the narrow side alley.
const milk=0xf3ede3,cream=0xd8bf92,buff=0xead7b1,dove=0xc6bcae,sage=0x526760,
 juniper=0x445451,bronzeDoor=0x596e73,slate=0x625750,tar=0x433e41

function archSoldiers(q,l,w,y,h,b=.186){
 q.ring(0,y,.031,w*.5,h,b,buff,M.BRICK,18)
 q.ring(0,y,.047,w*.5+b,h+b,.047,cream,M.STONE,18)
 if(l===2){
  let n=round((w+2.136*h)/.162)
  for(let j=0;j<=n;j++){
   let a=pi*j/n
   q.beam([w*.5*cos(a),y+h*sin(a),.044],[(w*.5+b)*cos(a),y+(h+b)*sin(a),.044],.012,.012,tint(cream,.89),M.STONE)
  }
 }
}
function wicket(q,l,w,b,t,h,roundTop=false){
 let f=arcade(q,w,b,t,h,t+h+.15,.157,l,milk)
 archSoldiers(q,l,w,t,h,roundTop?.197:.153)
 f.front(0,(t+b+h)/2,-.066,w,t+h-b,0x4e5e57,M.GLASS)
 pane(f,0,w-.023,b,t,2,juniper,23,l,0,(b+t)/2,.044,0x81887d)
 if(l){
  f.box(0,t+h*.471,-.026,.048,h,.069,juniper,M.METAL)
  for(let v of [.25,.75])f.box(0,b+(t-b)*v,.031,w,.024,.076,sage,M.METAL)
 }
 q.box(0,b-.031,.007,w+.127,.083,.166,cream,M.STONE)
 if(roundTop)q.box(.006,t+h+.103,.06,.124,.274,.132,buff,M.BRICK)
}
function longSide(f,l){
 let W=18.032
 let holes=[[1.771,.869],[5.208,.976],[8.583,1.293],[12.114,1.294],[15.639,1.289]]
 walls(f,0,W,.053,4.811,holes.map(([x,w])=>[x,w,1.086,4.086]),milk,M.BRICK)
 for(let [x,w] of holes)wicket(f.sub(x,.005),l,w,1.086,3.726,.211)
 f.box(W/2,.347,.033,W,.522,.112,dove,M.STONE)
 f.box(W/2,.645,.043,W+.031,.074,.191,cream,M.STONE)
 f.box(W/2,4.504,.056,W+.066,.162,.23,buff,M.BRICK)
 f.box(W/2,4.711,.183,W+.272,.229,.381,milk,M.PLANK)
 for(let x of [.079,14.034,17.929]){
  f.box(x,2.56,.031,.33,3.848,.128,milk,M.BRICK)
  f.box(x,.749,.087,.377,.193,.167,buff,M.STONE)
 }
 if(l)for(let i=0;i<31;i++)f.box(.162+i*.583,4.604,.207,.096,.178,.403,paintRoof,M.PLANK)
 // The broad dormer has a shallower pitch than the slope it sits on.
 let q=f.sub(9.719,-.346)
 q.box(0,5.77,-2.274,13.758,2.315,4.518,milk,M.STUCCO)
 for(let i=0;i<4;i++){
  let u=4.79-i*3.218,v=q.sub(u,.03)
  v.front(0,5.817,.002,.985,1.659,juniper,M.GLASS)
  pane(v,0,.973,5.001,6.502,1,bronzeDoor,23,l,.057,5.876,.044,0x81827a)
  archSoldiers(v,l,.99,6.503,.131,.104)
  v.box(0,4.928,.088,1.112,.115,.196,cream,M.STONE)
 }
 q.box(0,6.822,.213,13.801,.207,.639,milk,M.PLANK)
 q.box(0,7.014,.433,13.962,.191,.264,paintRoof,M.PLANK)
 f.b.quad(q.p(-7.011,7.109,.554),q.p(7.011,7.109,.554),q.p(7.011,8.098,-4.765),q.p(-7.011,8.098,-4.765),slate,M.ROOF)
 for(let side of [-1,1]){
  let x=side*6.848
  f.b.tri(q.p(x,6.891,.013),q.p(x,6.891,-4.786),q.p(x,8.07,-4.786),milk,M.STUCCO)
  q.beam([x,7.051,.453],[x,7.945,-4.644],.166,.147,paintRoof,M.PLANK)
 }
 if(l)for(let j=0;j<9;j++){
  let x=j*1.624-6.433
  q.beam([x,6.378,.016],[x,6.814,.499],.112,.107,paintRoof,M.PLANK)
  q.box(x,6.704,.28,.122,.146,.677,paintRoof,M.PLANK)
 }
}
const paintRoof=0xe9e7de
function roundWindow(f,l){
 f.disk(0,6.629,.013,1.176,1.176,buff,M.STONE,28)
 f.disk(0,6.629,.035,.977,.977,tar,M.PLANK,28)
 f.disk(0,6.629,.045,.891,.891,0x495051,M.GLASS,28)
 for(let i=-1;i<=1;i++){
  let d=i*.441,w=2*Math.sqrt(.894**2-d*d)
  f.box(d,6.629,.088,i?.039:.063,w,.079,juniper,M.METAL)
  f.box(0,6.629+d,.084,w,i?.039:.063,.092,juniper,M.METAL)
 }
 f.ring(0,6.629,.118,.898,.898,.06,iron,M.METAL,24,0,TAU)
 for(let t of [-1,1]){
  let v=f.sub(t*.657,0)
  v.front(0,8.207,.015,.388,.558,iron,M.METAL)
  if(l)for(let i=0;i<5;i++)v.box(0,7.987+i*.11,.049,.433,.057,.065,dove,M.METAL)
 }
 for(let v of [-1,1]){
  let p=f.sub(v*2.221,.028)
  p.front(0,5.229,0,1.031,.948,0x36413f,M.GLASS)
  pane(p,0,1.022,4.754,5.789,2,juniper,23,l,.037,0,.049,0x696663)
  archSoldiers(p,l,1.062,5.758,.168,.139)
 }
 f.box(0,2.443,-.13,13.42,4.799,.238,milk,M.BRICK)
 let a=f.sub(0,1.906)
 a.box(0,2.259,-.973,12.075,4.376,1.978,milk,M.BRICK)
 for(let t of [-1,1]){
  let p=a.sub(t*6.042,-.963,-t*pi/2)
  p.box(0,.359,-.004,2.102,.544,.089,dove,M.STONE)
  p.box(0,4.189,-.079,2.301,.248,.333,buff,M.STONE)
  p.box(0,4.636,-.096,2.254,.173,.323,paintRoof,M.STONE)
  door(p,0,.04,1.067,2.387,juniper,l,'',false,23,false,.938)
  archSoldiers(p,l,1.093,2.412,.13,.126)
  lantern(p,0,3.017,.17,l)
 }
 a.box(0,.367,.033,12.146,.512,.097,dove,M.STONE)
 a.box(0,4.238,.065,12.249,.272,.213,buff,M.STONE)
 a.box(0,4.62,.064,12.248,.164,.248,milk,M.STONE)
 for(let x of [-4.7,-1.597,1.597,4.7]){
  a.box(x,1.859,.018,1.41,1.573,.067,dove,M.BRICK)
  a.box(x,1.867,.058,1.28,1.419,.023,milk,M.BRICK)
 }
}
function marker(q,l){
 q.box(0,1.487,0,.466,.711,.073,cream,M.STONE)
 q.box(0,1.438,.037,.417,.565,.028,0x38271d,M.METAL)
 q.arch(0,1.81,.015,.526,.262,cream,M.STONE,10)
 sign(q,0,1.799,.085,.409,.069,'401 FLORENCE',iron,'Narrow',822,4)
 if(l!==2)return
 q.box(-.062,1.526,.065,.193,.137,.012,0xd1a460,M.METAL)
 q.box(.072,1.516,.067,.112,.136,.013,0xdbae66,M.METAL)
 q.b.tri(q.p(-.012,1.578,.075),q.p(.14,1.578,.075),q.p(.065,1.676,.075),0xe2bb78)
 for(let i=0;i<4;i++)q.front(-.139+i*.036,1.497,.073,.014,.069,0x453121)
 for(let i=0;i<7;i++)q.front(-.007,1.383-i*.027,.059,.351-(i%3)*.032,.011,0xe1bc7a)
}
function frontDoor(q,l){
 let wall=0x26373a,gold=0xd0a34a
 q.box(0,1.596,-.052,2.336,2.898,.118,juniper,M.PLANK)
 for(let t of [-1,1]){
  let f=q.sub(t*.532,.023)
  f.box(0,1.311,.024,1.031,2.247,.104,bronzeDoor,M.PLANK)
  for(let s of [-1,1]){
   f.box(s*.231,.596,.069,.34,.504,.041,wall,M.PLANK)
   f.box(s*.23,.596,.086,.317,.476,.039,tint(bronzeDoor,.947),M.PLANK)
   for(let i=0;i<3;i++)f.front(s*.217,1.182+i*.401,.091,.389,.36,0x2a3843,M.GLASS)
  }
  if(l){
   f.box(-t*.39,.987,.118,.159,.052,.072,gold,M.CHROME)
   f.disk(-t*.39,.989,.151,.05,.05,gold,M.CHROME,11)
   f.front(-.227,1.223,.103,.245,.256,paper,M.MATTE)
   if(l===2)for(let j=0;j<6;j++)f.front(-.234,1.312-.031*j,.107,.175-(j%3)*.021,j?.007:.021,j===0?iron:0x996d50,M.MATTE)
   if(t===-1){
    f.box(0,.918,.105,.406,.11,.057,gold,M.METAL)
    f.front(0,.912,.138,.334,.034,0x7b6439,M.METAL)
   }
  }
 }
 q.front(0,2.636,.028,2.084,.333,0x344649,M.GLASS)
 q.box(0,2.835,.087,2.194,.082,.125,bronzeDoor,M.PLANK)
 archSoldiers(q.sub(0,.105),l,2.33,2.917,.151,.128)
 if(l){
  sign(q,-.509,1.634,.119,.708,.094,'COMPUTERLAW',gold,'Fraunces',478,3)
  marker(q.sub(1.439,.093),l)
  lantern(q,1.524,2.375,.147,l,false,iron)
  q.front(2.154,2.527,.083,.887,.382,0xe4e4db,M.STUCCO)
  sign(q,2.205,2.558,.09,.543,.106,'KENSON',0x4f6696,'Sans',681,1)
  sign(q,2.106,2.467,.091,.326,.046,'VENTURES',iron,'Sans',634,4)
  q.b.tri(q.p(1.773,2.576,.088),q.p(1.845,2.436,.091),q.p(1.918,2.658,.089),0x7193c6)
 }
}
function ironBrickwork(f,l,w,y){
 for(let [v,h] of [[0,.1],[.423,.102],[.583,.123]])f.box(0,y+v,.025,w+.091,h,.432,milk,M.BRICK)
 if(!l){f.front(0,y+.213,.008,w,.427,dove,M.BRICK);return}
 let n=ceil(w/.374)
 for(let i=0;i<n;i++){
  let u=w*((i+.5)/n-.5)
  for(let s of [-1,1]){
   f.box(u,y+.199+s*.113,.025,.21,.109,.287,milk,M.BRICK)
   f.box(u,y+.198,.025,.114,.117,.278,milk,M.BRICK)
  }
 }
}
function screen(q,l,w){
 const y=1.921,h=.916,b=.162,d=.354,W=w/2
 let f=arcade(q,w,b,y,h,4.021,d,l,milk,true)
 archSoldiers(q,l,w,y,h,.206)
 for(let t of [-1,1])q.box((W+.163)*t,y,.043,.398,.158,.157,buff,M.STONE)
 if(l===2){
  // Clip each diagonal to the curved lintel and the opposite jamb.
  for(let s of [-1,1])for(let a=-W+.039;a<y+h+W;a+=.197){
   let first,last
   for(let k=0;k<91;k++){
    let x=2*W*(k/90-.5),Y=a+s*x
    if(Y<b||Y>y+h*Math.sqrt(max(0,1-x*x/(W*W))))continue
    first??=[x,Y,.053+s*.022]
    last=[x,Y,.053+s*.022]
   }
   if(first&&first!==last&&last[0]-first[0]>.05)f.beam(first,last,.059,.043,paintRoof,M.PLANK)
  }
 }else f.front(0,1.578,-.012,w,2.822,dove,M.FENCE,[0,0,1,1])
}
function portal(q,l){
 const x=.065,X=7.197,W=X-x,m=(X+x)/2
 walls(q,x,X,.146,4.024,[[2.17,2.617,.161,4.024],[5.456,2.085,.161,4.024]],milk,M.BRICK)
 arcade(q.sub(2.17,.008),2.617,.158,2.284,.998,4.024,.379,l,milk,true)
 archSoldiers(q.sub(2.17,.01),l,2.617,2.284,.998,.241)
 q.box(m,3.957,-1.312,W,.209,2.681,milk,M.BRICK)
 q.box(m,.106,-1.301,W,.158,2.678,0xa3664e,M.BRICKWALK)
 for(let [x,w] of [[.463,.853],[3.934,.957],[6.858,.712]]){
  q.box(x,2.024,-.188,w,3.898,.358,milk,M.BRICK)
  q.box(x,.451,.031,w+.06,.534,.098,dove,M.STONE)
 }
 ironBrickwork(q.sub(m,-.186),l,W,4.087)
 screen(q.sub(5.456,.006),l,2.089)
 for(let s of [-1,1]){
  let f=q.sub(m+W*s*.5,-1.314,-s*pi/2)
  walls(f,-1.295,1.295,.156,4.02,[[0,1.902,.16,4.02]],milk,M.BRICK)
  screen(f,l,1.896)
  ironBrickwork(f.sub(0,-.184),l,2.391,4.084)
 }
 q.box(m,2.281,-2.587,W+.081,4.57,.184,milk,M.BRICK)
 frontDoor(q.sub(2.167,-2.456),l)
 if(l){
  let r=rng(401)
  pots(q,4.395,-1.447,r,l,.761,0xe7c2ab,.193)
  pots(q,.733,-2.027,r,l,1.117,0xda8769,.193)
  pots(q,6.415,-.818,r,l,1.31,0xeeb184,.191)
 }
}

function church(b,r,l){
 const q=new Frame(b),front=q.sub(267.922,-125.272,pi/2)
 const a=q.sub(285.906,-125.253,-pi/2)
 gable(a.sub(0,.181),l,13.742,18.351,4.859,4.732,slate,milk,paintRoof,M.BRICK)
 for(let f of [front,a]){
  f.box(0,4.646,.019,13.422,.413,.156,buff,M.BRICK)
  if(l)for(let s of [-1,1])for(let i=0;i<6;i++){
   let v=i*1.139+.384,y=9.354-v*.681
   f.box(s*v,y,.031,.091,.121,.615,0xafa190,M.PLANK)
  }
 }
 roundWindow(a,l)
 longSide(q.sub(285.914,-131.962,pi),l)
 longSide(q.sub(267.898,-118.55),l)
 walls(front,-6.723,6.721,.066,4.481,[[3.384,1.278,1.059,4.281]],milk,M.BRICK)
 wicket(front.sub(3.384,.012),l,1.278,1.059,3.404,.726,true)
 front.box(.009,.334,.031,13.506,.483,.121,dove,M.STONE)
 front.box(0,.608,.003,13.518,.108,.181,cream,M.STONE)
 for(let x of [-2.347,2.442]){
  let f=front.sub(x,.066)
  f.front(0,5.767,0,1.779,1.36,sage,M.GLASS)
  pane(f,0,1.782,5.086,6.446,2,juniper,23,l,.027,5.556,.053,0x879085)
  archSoldiers(f,l,1.838,6.442,.144,.139)
  f.box(0,5.05,.097,1.882,.172,.196,buff,M.STONE)
 }
 q.box(269.379,7.637,-125.217,2.873,5.133,1.317,milk,M.BRICK)
 q.box(269.294,10.121,-125.244,3.184,.194,1.529,buff,M.STONE)
 let p=q.sub(267.866,-125.207,pi/2)
 p.box(0,5.848,.039,1.313,2.781,.263,milk,M.BRICK)
 for(let y of [6.45,7.168])p.box(0,y,.198,1.436,.096,.189,buff,M.STONE)
 p.ring(0,7.869,.107,.446,.464,.111,buff,M.BRICK,16)
 for(let s of [-1,1])p.box(s*.564,7.891,.098,.184,.112,.097,cream,M.BRICK)
 let v=q.sub(265.24,-132.012,pi/2)
 portal(v,l)
 for(let z of [-128.324,-125.664]){
  let v=q.sub(264.814,z),R=rng(z*44.246)
  v.box(0,.233,0,.846,.239,.917,dove,M.STONE)
  v.flat(0,.355,0,.752,.817,0x714938,M.SOIL)
  bush(v,0,.261,0,.379,2.344,0x305429,R,l)
  if(l)bush(v,-.259,.271,.091,.453,.439,0x64733c,R,l,0xe2bdb9)
 }
}
export function chapelWalls(g){
 const f=new Frame(null,265.24,-132.012,pi/2)
 g.rect(f,6.743,-11.659,13.482,18.122)
 g.rect(f,6.778,-21.548,12.173,2.278)
 g.rect(f,.427,-1.265,.952,2.56)
 g.rect(f,5.329,-1.244,3.832,2.442)
 g.rect(f,2.223,-2.458,2.513,.236)
 for(let z of [-128.324,-125.664])g.rect(new Frame(null,264.814,z),0,0,.861,.931)
 return true
}

const oxblood=0x824037,cocoa=0x55322e,ironwood=0x70463b
function bungalow(b,r,l){
 let f=new Frame(b,293.945,-126.785)
 f.box(0,1.753,0,7.108,3.401,10.184,oxblood,M.PLANK)
 f.box(0,.307,0,7.183,.523,10.283,cocoa,M.PLANK)
 let q=f.sub(0,-5.148,pi)
 q.box(0,1.918,.026,2.978,2.382,.099,0xe4ddcf,M.PLANK)
 pane(q,0,2.786,.817,3.018,1,paintRoof,23,l,.087,0,.044,0x97a09c)
 if(l){
  q.front(.007,1.977,.091,2.744,2.096,0xb5baba,M.BLINDS)
  q.box(.652,1.912,.126,.044,2.147,.064,paintRoof,M.PLANK)
  q.box(0,.831,.113,3.079,.101,.234,paintRoof,M.PLANK)
 }
 const V=5.493,W=3.936,Y=3.393,H=5.342,D=1.768
 let a=f.p(-W,Y,-V),c=f.p(W,Y,-V),d=f.p(-W,Y,V),e=f.p(W,Y,V),u=f.p(0,H,-D),v=f.p(0,H,D)
 b.quad(a,d,v,u,slate,M.ROOF)
 b.quad(e,c,u,v,slate,M.ROOF)
 b.tri(c,a,u,slate,M.ROOF)
 b.tri(d,e,v,slate,M.ROOF)
 f.box(0,Y-.01,0,7.846,.168,10.903,ironwood,M.PLANK)
 f.box(0,H,0,.143,.104,2*D,tar,M.ROOF)
 for(let s of [-1,1]){
  let v=f.sub(3.576*s,0,-s*pi/2)
  door(v,-1.324,.031,1.048,2.462,cocoa,l,s===-1?'366':'',false,23,false,.725)
  for(let z of [1.036,3.366]){
   let a=v.sub(z,.064)
   a.box(0,1.936,.021,1.051,1.666,.179,tint(milk,.893),M.PLANK)
   pane(a,0,.934,1.221,2.686,1,paintRoof,23,l,.138,1.939)
  }
  if(l){
   for(let j=0;j<14;j++)v.box(j*.752-4.883,3.276,.126,.089,.143,.362,buff,M.PLANK)
   for(let j=0;j<9;j++)f.box(j*.815-3.217,3.254,s*5.234,.078,.163,.423,buff,M.PLANK)
  }
 }
 f.pole(.059,-1.965,5.097,.761,.108,tar,M.METAL,.119,8)
 f.pole(.059,-1.965,5.811,.058,.175,iron,M.METAL,.081,8)
 f.box(.038,4.761,2.609,.531,1.225,.624,oxblood,M.BRICK)
 f.box(.038,5.384,2.609,.62,.116,.728,cocoa,M.BRICK)
}
export const chapel={57578:church,57576:bungalow}

