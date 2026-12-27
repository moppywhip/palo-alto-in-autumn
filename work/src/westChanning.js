import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {unit} from './mesh.js'
import {dairy,dairyPeople,dairyWalls} from './westDairy.js'

const russet=0xb77352,clay=0xbd7652,ironwood=0x4b3124,wood=0x734733,pale=0xe1cdb3
export function channingFoot(r){
 const id=r[0]
 if(id===51618)return r[4].map((v,i)=>i%2?min(v,554.417):max(v,-75.924))
 if(id===59333)return r[4].map((v,i)=>i%2?v:min(v,-95.078))
 return null
}
function blocks(f,x,w,b,t){
 // Hollow clay tile is larger than the machine bricks on the next block.
 if(w<.002)return
 f.front(x,(b+t)/2,-.009,w+.027,t-b,russet,M.BRICK,[x/4.086,b/5.18,(x+w)/4.086,t/5.18])
}
function tiledTrim(q,w,y,l){
 const color=0x9d533e
 q.box(0,y+.018,.114,w+.236,.214,.573,color,M.TILE)
 q.box(0,y-.129,.081,w+.227,.113,.472,ironwood,M.PLANK)
 let n=round(w/.221)
 for(let j=0;j<(l?n:0);j++){
  const x=w*((j+.5)/n-.5)
  q.pipe([x,y+.091,.443],[x,y+.358,-.661],.088,j%5===0?0xbf6244:0xb37455,M.ROOF,.113,l>1?6:4)
  if(j%6===1){
   q.box(x,y-.188,.203,.103,.154,.435,wood,M.PLANK)
   q.beam([x,y-.347,.032],[x,y-.193,.357],.076,.088,wood,M.PLANK)
  }
 }
}
function tileHead(p,w,y,l){
 p.box(0,y+.151,.036,w+.204,.328,.149,0x89442b,M.BRICK)
 if(l){
  const n=round(w/.126)
  for(let i=0;i<n;i++)p.box(w*((i+.5)/n-.5),y+.171,.109,w/n-.011,.31,.043,i%3?0xa96545:0xae7350,M.STONE)
 }
}
function emblem(v,w,l){
 v.ring(0,0,0,w,w,.014,pale,M.METAL,22,0,pi*2)
 if(l)for(let j=0;j<2;j++){
  let p=v.sub(0,0,0)
  for(let k=0;k<3;k++){
   let radius=w*(.426+.129*k),dir=j?1:-1
   p.ring(-dir*w*.29,dir*w*.085,.009,radius,radius,.011,pale,M.STONE,11,j?.025:pi,j?pi-.063:2*pi-.087)
  }
 }
}
function oakPortal(p,w,l,front){
 const frame=front?0x534135:0x86563c
 const v=reveal(p,0,w,.158,2.994,.364,frame,M.STONE)
 tileHead(p,w,2.914,l)
 v.box(0,1.555,-.058,w,2.967,.106,wood,M.PLANK)
 pane(v,0,w-.222,2.536,2.946,1,ironwood,23,l,.031)
 v.box(0,1.289,.036,w-.227,2.497,.102,front?0x392d25:0x7b4831,M.PLANK)
 pane(v,0,w-.464,.976,2.312,1,ironwood,23,l,.105)
 for(let d of [-1,1]){
  const x=d*(w/2+.164)
  p.box(x,1.546,.084,.311,2.963,.238,frame,M.STONE)
  if(l)for(let j=0;j<5;j++){
   p.box(x+.042*d,.391+.528*j,.102,.437,.27,.241,frame,M.STONE)
   p.box(x,.564+.529*j,.197,.326,.029,.06,0x8f785a,M.STONE)
  }
 }
 p.box(0,3.037,.149,w+.849,.417,.374,frame,M.STONE)
 p.box(0,3.281,.206,w+1.076,.119,.547,0x604433,M.STONE)
 p.box(0,3.371,.265,w+1.186,.093,.687,0x8e6345,M.STONE)
 if(l){
  emblem(v.sub(0,.206,0,1.788),.177,l)
  sign(v,0,1.408,.224,w-.561,.123,'Watercourse Way',pale,'Serif',592,1)
  v.pole(-.386,.184,1.009,.366,.023,gold,M.CHROME)
  for(let y of [1.067,1.31])v.pipe([-.386,y,.089],[-.386,y,.188],.019,gold,M.CHROME)
  p.ring(0,3.045,.346,.143,.143,.027,0xb17c50,M.METAL,14,0,2*pi)
  p.disk(0,3.045,.348,.119,.119,0x583428,M.STONE,14)
  sign(p,0,3.046,.359,.218,.073,front?'165':'875',pale,'Serif',645,2)
  if(front)p.flat(0,.151,.251,w+.061,.563,0x5f5244,M.MATTE)
 }
}
function cedarLight(q,w,l,linen){
 const v=reveal(q,0,w,.841,2.903,.186,0x71432e,M.BRICK)
 pane(v,0,w-.091,.915,2.87,w>2?2:1,ironwood,23,l,.022,2.491,.075)
 if(l){
  v.front(0,1.715,.105,w-.175,1.454,linen?0xcac5ae:0x9a8065,linen?M.FABRIC:M.GLASS)
  if(l===2&&linen)for(let j=-2;j<=2;j++)v.front(j*(w-.202)*.191,1.731,.109,.061,1.456,0xbdb8a0,M.FABRIC)
 }
 q.box(0,.843,.031,w+.269,.127,.41,0x8c573a,M.STONE)
 tileHead(q,w,2.893,l)
}
function frontage(q,w,h,l,windows){
 blocks(q,0,w,2.902,h)
 let last=-w/2
 for(let [x,u,type]of windows){
  const stop=x-u*.5
  blocks(q,(last+stop)/2,stop-last,.03,2.911)
  if(type==='door'||type==='entry')oakPortal(q.sub(x,0),u,l,type==='entry')
  else{
   blocks(q,x,u,.029,.944)
   cedarLight(q.sub(x,0),u,l,type==='shade')
  }
  last=x+u*.5
 }
 blocks(q,(last+w/2)/2,w/2-last,.027,2.918)
 tiledTrim(q,w,h,l)
}
function bamboo(q,l,seed){
 const R=rng(seed)
 for(let k=0;k<(l?17:7);k++){
  let h=R.b(2.722,4.431),p=q.sub(R.b(-.63,.631),R.b(-.341,.341),R.b(0,6.28)),shift=R.b(-.246,.217)
  p.pipe([0,.164,0],[shift,h,0],.028,R.pick([0xaca55d,0x919049,0x72723f]),M.PLANK,.016,6)
  if(!l)continue
  for(let j=2;j<=6;j++){
   let x=shift*j/6,y=h*j/6
   p.pole(x,0,y-.029,.036,.032,0x787442,M.PLANK,.028,6)
   if(j<3)continue
   let d=j%2?1:-1
   p.pipe([x,y,0],[x+d*.313,y+.191,0],.009,0x686830,M.PLANK,.006,5)
   for(let e of [-1,1]){
    let v=p.sub(x+d*.217,0,e*.563)
    v.b.spray(v.p(0,y+.112,0),v.a,R.b(.031,.617),.491,.459,e*.72,R.pick([0x6d7735,0x788234,0x516538]),M.SHRUB,unit(-v.v,.717,v.u),.93)
   }
  }
 }
}
function watercourse(b,r,l){
 const h=4.337,upper=6.366,R=rng(165)
 b.poly([r[4]],h+.055,0x8e7a68,M.GRAVEL)
 let pool=new Frame(b,-66.303,535.347)
 pool.box(0,5.129,0,12.173,2.51,20.889,0xa75d42,M.BRICK)
 pool.box(0,upper,0,12.29,.121,21.051,0x814330,M.STONE)
 for(let k=-1;k<=1;k++){
  let vent=pool.sub(3.176,k*4.722,0,upper)
  vent.pole(0,0,.026,.379,.308,0x83877f,M.METAL)
  vent.pole(0,0,.406,.168,.453,silver,M.METAL,.238,10)
 }
 perimeter(b,r,(q,w,i)=>{
  if(i===0){
   frontage(q,w,h,l,[[-13.942,1.671],[-10.967,1.7],[-8.007,1.731,'shade'],[-5.035,1.712,'shade'],[-2.023,1.633,'shade'],[.921,1.701,'shade'],[3.86,1.726,'shade'],[7.137,1.281,'door'],[10.61,1.451],[13.424,1.467]])
  }else if(i===1)frontage(q,w,h,l,[[-1.914,1.453,'entry'],[1.574,2.011]])
  else if(i===3)frontage(q,w,4.99,l,[[-1.627,2.042],[1.686,2.122,'shade']])
  else{
   blocks(q,0,w,.028,h)
   if(i===2)tiledTrim(q,w,h,l)
   else cap(q,w,h,0x9d5a43,M.STONE,.206)
   if(i===4||i===6){
    let n=i===4?5:4,u=w/n
    for(let j=0;j<n;j++){
     const v=q.sub((j+.5-n/2)*u,0)
     grating(v,0,u-.833,2.07,3.396,3,ironwood,23,l,.017,2)
     if(l)v.front(0,2.656,.108,u-.948,.711,0xaba79a,M.FABRIC)
    }
    if(i===4)door(q,3.379,.171,1.203,2.618,wood,l)
   }else if(i===7){
    q.box(-5.612,1.748,.044,2.419,3.358,.133,wood,M.PLANK)
    if(l)for(let j=0;j<4;j++)q.box(2.164+1.022*j,2.498,.049,.915,.847,.115,0x764230,M.METAL)
   }
  }
 })
 const v=new Frame(b,-70.471,554.447)
 v.flat(3.163,.116,-.223,16.973,1.719,0xb4b2a5,M.CONCRETE)
 v.flat(-7.066,.116,-15.657,3.361,31.486,0xb8b3a6,M.CONCRETE)
 for(let [j,x] of [-1.077,2.981,8.886].entries()){
  const p=v.sub(x,j===2?-.246:.362)
  p.box(0,.213,0,1.431,.2,.72,0x594331,M.SOIL)
  if(j===2)bamboo(p,l,388)
  else for(let k=-1;k<=1;k++)bush(p,k*.43,.293,.023,.347,R.b(.699,1.207),0x475e3d,R,l)
 }
 let p=v.sub(5.743,.139)
 p.box(0,.582,0,2.211,.139,.391,0x878481,M.STONE)
 for(let k of [-1,1])p.box(k*.719,.323,0,.19,.41,.32,0x96938a,M.STONE)
 if(l)for(let i=-2;i<=2;i++)p.box(i*.381,.649,0,.34,.043,.482,0xa8a29b,M.STONE)
}
export function channingWalls(g,r){
 let shape=channingFoot(r)
 if(!shape)return false
 g.poly(shape,.152)
 if(r[0]===51618){
  const v=new Frame(null,-70.471,554.447)
  for(let x of [-1.077,2.981,8.886])g.rect(v,x,x>8?-.246:.362,1.418,.721)
  g.rect(v,5.743,.139,2.231,.47)
 }else dairyWalls(g)
 return true
}
function adjusted(fn){
 return (b,r,l)=>{
  const u=r.slice()
  u[4]=channingFoot(r)
  fn(b,u,l)
 }
}
export const channingShops={51618:adjusted(watercourse),59333:adjusted(dairy),59334:dairy}
export function channingSeats(dine,stand){
 dairyPeople(dine,stand)
 dine(new Frame(null,-65.128,554.574,0,.153),23)
}

