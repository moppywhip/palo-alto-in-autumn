import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,floor,tint,rng,M} from './palette.js'
import {pane} from './millwork.js'
import {room} from './display.js'
import {pots,bush,tuft} from './garden.js'
import {lantern} from './laneDetails.js'

import {shingleHip} from './laneTwin.js'
import {gable} from './lanePerry.js'
import {woodenSash,paintedDoor,steps} from './laneCottage.js'
import {windows} from './laneKipling.js'

// The two staggered halves of Alto Apartments rise behind Colette.
// Their eaves line up. The wing by the corner is set 2.5 m farther
// back, revealing the stairwell with the tall white grid of windows.
const slate=0x575b62,trim=0xeee9e0,shade=0x3a4045,cornice=0xc8c6bc,
 ash=0x6e6e6c,softWhite=0xe7dfce,grass=0x929244,stone=0xbba68d
const north=b=>new Frame(b,502.147,-183.965,-pi/2+.008)
const south=b=>new Frame(b,499.637,-169.105,-pi/2+.011)
const centre=b=>new Frame(b,501.292,-177.497,-pi/2+.011)
function apron(q,l,w,d,h=8.451){
 q.box(0,(h+.14)/2,-d*.5,w,h-.138,d,slate,M.CLAP)
 q.box(0,.246,-d*.501,w+.063,.367,d+.063,shade,M.STUCCO)
 q.box(0,h-.107,-d*.5,w+.082,.164,d+.134,trim,M.PLANK)
 if(l)for(let s of [-1,1]){
  let f=q.sub(s*w/2,-d*.5,-s*pi/2)
  f.box(-d*.494,4.186,.041,.093,8.118,.089,tint(slate,.894),M.PLANK)
  f.box(d*.493,4.177,.041,.092,8.098,.088,tint(slate,.867),M.PLANK)
  for(let j=0;j<floor(d/.677);j++)f.box((j+.5)*.683-d*.5,8.267,.211,.084,.109,.456,trim,M.PLANK)
 }
}
function whiteSashes(q,l,x,b,w,n=1,h=1.644,room=0xafa697){
 let f=q.sub(x,.022)
 f.box(0,b+.5*h,.018,w+.151,h+.155,.09,trim,M.PLANK)
 pane(f,0,w,b,b+h,n,trim,23,l,.074,b+h*.553,.046,room)
 if(l){
  f.box(0,b-.068,.095,w+.198,.078,.147,trim,M.PLANK)
  for(let k=1;k<n;k++)f.box(w*(k/n-.5),b+h/2,.126,.132,h+.041,.046,trim,M.PLANK)
 }
}
function hall(q,l,southSide){
 for(let k=0;k<3;k++){
  let b=.427+k*2.694+(k?.313:0),h=k?1.726:1.489
  let cuts=southSide?
    [[-5.68,2.044,2],[-2.022,2.973,3],[2.223,2.106,2],[5.847,1.012,1]]:
    [[-3.664,1.927,2],[.076,2.213,2],[3.442,1.116,1]]
  for(let [x,w,n] of cuts){
   if(southSide&&x>5&&k===2)continue
   if(southSide&&x>5&&k===1){whiteSashes(q,l,x,b+.359,.916,1,1.072);continue}
   whiteSashes(q,l,x,b,w,n,h,k===2?0x938d80:0xb9b1a6)
  }
 }
}
function entrance(q,l){
 q.box(0,4.219,-3.581,2.041,8.321,4.688,slate,M.CLAP)
 q.box(0,5.514,-.648,2.121,5.948,1.351,slate,M.CLAP)
 q.box(0,8.461,-.648,2.534,.179,1.818,trim,M.PLANK)
 q.box(0,4.227,-.581,.119,8.259,.112,0xd4cfc6,M.PLANK)
 q.box(-.934,1.397,.031,.105,2.427,.112,trim,M.PLANK)
 for(let [f,w,n] of [[q,1.637,2],[q.sub(-1.069,-.566,pi/2),.986,1]]){
  f.box(0,5.823,.046,w+.11,3.678,.068,trim,M.PLANK)
  pane(f,0,w,4.053,7.594,n,trim,23,l,.103,5.873,.046,0x9e9788)
  for(let y of [4.917,6.728])f.box(0,y,.144,w,.053,.046,trim,M.PLANK)
 }
 steps(q.sub(.168,-1.109),l,1.129,1.318,7,.259,0x705342,slate)
 paintedDoor(q.sub(.119,-1.215,0,.914),l,.989,1.912,trim,tint(trim,.879),360,.921)
 if(l){
  lantern(q,-.734,2.14,-1.118,l,false,shade)
  q.box(-.963,1.208,-1.008,.573,.677,.128,0x918e8a,M.METAL)
  for(let j=0;j<6;j++)q.box(-.963,1.005+j*.079,-.931,.419,.026,.033,0x4d4a44,M.METAL)
 }
}
function orangeStalks(v,l,R){
 for(let j=0;j<6;j++){
  let t=v.sub(R.b(-.19,.19),R.b(-.19,.19)),a=R.b(.413,1.183),x=R.b(-.16,.1)
  t.pipe([0,.249,0],[x,a,.079],.011,0x526828,M.MATTE,.009,4)
  t.ball(x,a,.077,.044,R.pick([0xe14e21,0xca4d28,0xe67532]),M.MATTE,.128,.042,5)
 }
}
function alto(b,r,l){
 let q=south(b),p=north(b),v=centre(b),R=rng(360)
 apron(q,l,14.63,10.241)
 apron(p,l,10.888,14.195)
 hall(q,l,true)
 hall(p,l,false)
 shingleHip(q.sub(0,-5.024,pi/2),l,11.126,15.571,8.472,2.623,0x746b63,trim,4.471)
 shingleHip(p.sub(0,-7.094),l,11.781,15.207,8.473,2.585,0x776e66,trim,5.351)
 entrance(v,l)
 let side=q.sub(-7.323,-5.103,pi/2)
 for(let x of [-2.946,.576,3.384])for(let y of [3.443,6.232])whiteSashes(side,l,x,y,x<2?1.89:.919,x<2?2:1,1.493)
 let west=p.sub(0,-14.231,pi)
 for(let [windowWall,s] of [[west,1],[p.sub(5.451,-6.662,-pi/2),1],[qRear(q),-1]]){
  for(let x of [-3.871,-.725,3.254])for(let y of [3.238,6.13])whiteSashes(windowWall,l,x*s,y,x<0?1.746:.97,x<0?2:1,1.461)
  for(let x of [-3.262,2.788])whiteSashes(windowWall,l,x,.842,1.517,2,1.184)
 }
 let service=new Frame(b,484.803,-171.126,pi/2+.008)
 service.box(0,2.607,-2.45,6.672,4.979,4.893,slate,M.CLAP)
 shingleHip(service.sub(0,-2.481),l,7.023,5.621,5.143,1.49,0x746963,trim)
 for(let x of [-1.973,1.518]){
  whiteSashes(service,l,x,3.302,1.373,2,1.184)
  whiteSashes(service,l,x,1.056,1.032,1,1.245)
 }
 paintedDoor(service.sub(-.094,.062,0,.219),l,.907,2.104,0xe8e4da,trim)
 q.box(0,.114,2.039,14.859,.136,4.048,0x68533c,M.SOIL)
 p.box(0,.111,.818,10.929,.108,1.772,0x634d33,M.SOIL)
 v.box(.116,.147,1.867,1.441,.093,4.058,0xa5795d,M.BRICKWALK)
 if(l){
  for(let i=0;i<13;i++){
   let x=-6.904+i*1.107
   bush(q,x,.173,.792,.487,R.b(.47,.861),R.pick([0x455829,0x54632a,0x455737]),R,l,i%4===2?0xe39156:0)
   tuft(q,x,.161,2.774,.69,.627,0x5f742c,R)
   if(l===2&&i%2===1)orangeStalks(q.sub(x,2.815),l,R)
  }
  for(let i=0;i<10;i++)bush(p,-4.708+i*1.06,.168,.744,.546,R.b(.409,.886),0x445335,R,l,i===3?0xff9579:0)
  for(let x of [-2.717,3.77]){
   let f=q.sub(x,2.414)
   f.pole(0,0,.157,3.978,.066,0x705036,M.BARK,.033,8)
   for(let j=0;j<5;j++){
    let a=TAU*j/5
    f.pipe([0,1.75+j*.083,0],[cos(a)*.739,3.05+.21*j,sin(a)*.61],.029,0x664838,M.BARK,.012,6)
    bush(f,cos(a)*.55,2.748+.19*j,sin(a)*.58,.627,1.309,R.pick([0x779038,0xb99b39,0x923b29]),R,l)
   }
  }
 }
}
function qRear(q){return q.sub(0,-10.244,pi)}
function garage(b,r,l){
 let f=new Frame(b,479.558,-183.338,-.01)
 f.box(0,.074,7.229,11.842,.104,14.585,0x8c8883,M.ROAD)
 f.box(0,1.289,-5.865,11.575,2.392,.195,0xb5ac9d,M.CLAP)
 f.box(0,2.604,-2.911,11.884,.188,6.182,0xbdb5ab,M.ROOF)
 for(let i=0;i<5;i++){
  let x=(i-2)*2.856
  f.box(x,1.273,-2.927,.123,2.534,5.834,0xcdc8bc,M.CLAP)
  if(i<4){
   f.box(x+1.422,1.258,.008,2.719,2.385,.118,0xb2b5aa,M.METAL)
   if(l)for(let i=0;i<6;i++)f.box(x+1.422,.484+i*.315,.088,2.684,.028,.041,0x8f918b,M.METAL)
  }
 }
}

// Four Fred Roller cottages make two pairs with a shared driveway.
// The gables on the outside porches are smaller than the back gables.
const northPair=b=>new Frame(b,523.176,-181.862,pi/2+.008)
const southPair=b=>new Frame(b,523.154,-160.327,pi/2+.011)
function twins(q,l,number,gateSide){
 let R=rng(number),sage=0xb6bc9d,skin=0xe8ddc7,beam=0x636353,
  roof=0x725c51,cinder=0x6f6556,cedar=0x3e554f
 q.box(0,1.785,-4.831,17.482,3.363,9.627,skin,M.CLAP)
 q.box(0,.376,-4.847,17.574,.502,9.708,0xb3a998,M.STONE)
 q.box(0,.672,-4.853,17.594,.131,9.741,softWhite,M.PLANK)
 gable(q.sub(-8.931,-4.774,pi/2),l,10.091,17.963,3.358,1.997,roof,skin,softWhite,M.CLAP)
 for(let s of [-1,1]){
  let x=4.411*s,v=q.sub(x,0),a=s===gateSide
  let rear=v.sub(0,-9.278)
  rear.box(0,1.703,-2.101,8.037,3.163,4.35,skin,M.CLAP)
  rear.box(0,.418,-2.081,8.158,.587,4.461,cinder,M.STONE)
  gable(rear.sub(0,-4.512,pi),l,8.783,7.151,3.214,1.545,0x775f51,skin,softWhite,M.CLAP)
  for(let t of [-1,1]){
   let face=rear.sub(t*4.029,-2.041,-t*pi/2)
   woodenSash(face,l,0,1.381,1.873,1.172,2,-3,softWhite)
  }
  let back=rear.sub(0,-4.373,pi)
  woodenSash(back,l,-s*1.411,1.273,2.326,1.485,3,-3,softWhite)
  paintedDoor(back.sub(s*1.753,.056,0,.474),l,.943,2.098,cedar,softWhite)
  steps(back.sub(s*1.751,.131),l,1.187,.497,2,.279,0x918777,null)
  let end=v.sub(s*4.341,-4.714,-s*pi/2)
  windows(end,l,[[-3.154,1.274,1.887,1.364,2,-3],[-.247,1.542,1.152,1.141,1,-3],[2.646,1.301,1.911,1.303,2,-3]],softWhite)
  end.box(0,4.067,.196,.874,.479,.052,softWhite,M.PLANK)
  if(l)for(let j=0;j<5;j++)end.box(0,3.922+j*.081,.234,.759,.027,.051,beam,M.PLANK)
  let p=v.sub(s*(a?1.748:.619),0)
  p.box(0,.437,.61,3.913,.456,1.443,0xae9f86,M.STUCCO)
  p.box(0,.691,.642,4.012,.142,1.457,0xd2c5a8,M.PLANK)
  gable(p.sub(0,1.586),l,4.515,3.217,3.198,.912,roof,sage,softWhite,M.CLAP)
  for(let t of [-1,1]){
   let post=p.sub(t*1.706,1.091)
   post.box(0,.903,.013,.512,1.075,.501,tint(skin,.881),M.STUCCO)
   post.box(0,1.479,.016,.593,.116,.569,softWhite,M.STONE)
   post.box(0,2.323,0,.242,1.666,.236,softWhite,M.PLANK)
   post.box(0,3.147,0,.339,.137,.361,softWhite,M.PLANK)
  }
  p.box(0,3.052,1.072,4.042,.209,.268,softWhite,M.PLANK)
  paintedDoor(p.sub(-s*.277,.052,0,.764),l,1.021,2.123,a?0x495d4f:0x714334,softWhite,number+(s===1?4:0),.644)
  woodenSash(p,l,s*.995,1.527,.597,1.044,1,-2,softWhite)
  steps(p.sub(-s*.195,1.353),l,1.881,.753,4,.287,0xb4a588,null)
  let glassX=a?-s*1.998:-s*2.347
  woodenSash(v,l,glassX,1.206,a?2.853:2.287,1.641,3,-3,softWhite)
  if(!a)woodenSash(v,l,3.238*s,1.501,.909,1.168,1,-3,softWhite)
  if(l){
   lantern(p,-s*1.118,2.143,.181,l,false,0x282829)
   pots(p,s*1.169,.646,R,l,.812,a?0x9d333d:0xffcc8e,.749)
   for(let t of [-1,1])p.beam([t*1.711,2.563,1.141],[t*1.125,2.963,1.141],.077,.099,softWhite,M.PLANK)
  }
  v.box(0,.084,1.57,8.647,.114,3.126,grass,M.MOSS)
  p.box(-s*.193,.151,2.928,1.199,.066,1.749,0xb9ad96,M.CONCRETE)
  if(l){
   for(let i=0;i<5;i++){
    let X=glassX-1.193+i*.568
    bush(v,X,.176,.506,.417,R.b(.364,.876),R.pick([0x426030,0x646633,0x424e29]),R,l,i%3===1?0xdf7461:0)
    tuft(v,X,.149,1.298,.522,.503,0x767d42,R)
   }
   if(a)for(let i=0;i<4;i++)bush(v,glassX-.832+i*.721,.143,2.093,.437,.881,0x5e6e35,R,l,i%2?0xcb5164:0)
  }
 }
 if(l)for(let j=0;j<21;j++)q.box((j-10)*.821,3.189,.17,.1,.133,.379,softWhite,M.PLANK)
}
function cottages(b,r,l){
 twins(northPair(b),l,347,-1)
 twins(southPair(b),l,355,1)
 let q=new Frame(b,527.235,-170.921,.011)
 q.box(0,.059,0,10.269,.131,3.975,0x958a7a,M.ROAD)
 q.box(7.456,1.562,.028,5.604,2.891,4.369,0xb1a698,M.CLAP)
 q.box(7.424,3.018,.032,6.029,.249,4.692,0xb2aa9c,M.ROOF)
 let garage=q.sub(4.62,0,pi/2)
 garage.box(0,1.246,0,3.301,2.237,.105,0x8b897e,M.METAL)
 if(l)for(let j=0;j<6;j++)garage.box(0,.432+.338*j,.097,3.157,.038,.043,0x787670,M.METAL)
}
export const formerGuild={57830:alto,57880:cottages,57886:garage}
export function guildWalls(g,r){
 switch(r[0]){
  case 57830:{
   let q=south(null)
   g.poly(r[4])
   g.rect(centre(null),.143,-.184,1.31,1.955)
   for(let x of [-2.717,3.77])g.post(q,x,2.414,.104)
   return true
  }
  case 57886:g.poly(r[4]);return true
  case 57880:{
   for(let [p,t] of [[northPair(null),-1],[southPair(null),1]]){
    g.rect(p,0,-4.787,17.519,9.684)
    for(let s of [-1,1]){
     g.rect(p,4.409*s,-11.407,8.109,4.541)
     let x=s*(4.411+(s===t?1.748:.619))
     g.rect(p,x,.67,4.014,1.443)
     g.rect(p,x-.193*s,1.929,1.942,1.198)
    }
   }
   g.rect(new Frame(null,534.659,-170.891),0,0,5.718,4.4)
   return true
  }
 }
 return false
}
