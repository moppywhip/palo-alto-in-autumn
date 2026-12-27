import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'


// The 1965 University Park station. The two broad soffits have different
// heights, with a deep reveal over the three roll-ups on Alma.
const white=0xdcdedb,steel=0x898783,pier=0xa9a695,dark=0x484b48,flint=0x4f4c4a,block=0xd9cdb0
const red=0xb83b2e,mustard=0xe6b343,blue=0x2e4570,leaf=0x486532
const apron=(b)=>new Frame(b,-151.439,-261.467,pi/2)
function edgeRoof(q,w,d,y,l,c=steel,step=1.146){
 q.box(0,y-.242,-d/2,w,.463,d,c,M.METAL)
 q.box(0,y-.481,-d/2,w+.021,.122,d+.049,0xada898,M.CONCRETE)
 q.box(0,y-.542,-d/2,w+.047,.106,d+.079,0xe7e5d6,M.STUCCO)
 q.box(0,y+.018,-d/2,w+.079,.078,d+.118,0xb4b1a2,M.METAL)
 if(l)for(let j=0;j<=w/step;j++)q.front(-w*.5+.338+j*step,y-.219,.004,.018,.442,tint(c,.731),M.METAL)
}
function appliance(f,l,engine){
 // What can be seen through the narrow top lights of the closed bays.
 const redPaint=engine?0xa0291d:0xa23320,bright=engine?0xcc3d29:white,mask=0x383937
 f.box(0,1.427,-.814,2.552,1.933,1.759,bright,M.METAL)
 f.box(0,2.371,-.186,2.429,1.179,.639,mask,M.GLASS)
 f.box(0,2.948,-.447,2.594,.211,1.515,redPaint,M.METAL)
 f.box(0,1.632,.143,2.46,.207,.041,white,M.METAL)
 f.box(0,2.319,.163,.061,1.131,.081,redPaint,M.METAL)
 f.box(0,1.042,.16,1.17,.926,.182,silver,M.CHROME)
 if(l){
  for(let k=-6;k<=6;k++)f.box(k*.081,1.046,.258,.044,.871,.019,0x313430,M.METAL)
  for(let s of [-1,1]){
   f.box(s*.906,1.184,.141,.541,.223,.149,0xd2d2be,M.GLASS)
   f.box(s*.888,1.454,.153,.498,.102,.137,0xffad68,M.GLASS)
   f.box(s*1.378,2.193,-.12,.236,.466,.187,silver,M.CHROME)
   f.box(s*1.299,2.404,-.121,.293,.063,.067,silver,M.METAL)
   f.box(s*.903,3.089,-.018,.537,.139,.293,red,M.GLASS)
  }
  sign(f,0,1.696,.224,1.288,.127,engine?'PALO ALTO':'PARAMEDIC',dark,'Sans',685,8)
 }
}
function bay(p,l,rear,i){
 const d=rear?.185:2.382,f=p.sub(0,-d),w=4.976
 const t=4.428
 f.box(0,1.042,.027,w,1.916,.14,white,M.METAL)
 f.box(0,3.503,.027,w,1.904,.14,white,M.METAL)
 if(!rear)glazing(f,0,w,1.971,2.576,4,white,l,.073,0,.038,.284)
 else pane(f,0,w,1.971,2.576,4,white,M.GLASS,l,.113,0,.052,0x71737b)
 for(let y of [.613,1.055,1.515,2.023,2.514,2.983,3.451,3.919,4.397]){
  f.box(0,y,.106,w,.02,.027,0x888a80,M.METAL)
  if(l)for(let j=1;j<=4;j++)f.front(0,y-.073*j,.103,w,.011,0xbfc0bc,M.METAL)
 }
 for(let s of [-1,1]){
  f.box(w/2*s,2.262,.036,.214,4.439,.339,0x333131,M.METAL)
  f.box((w/2-.066)*s,2.262,.214,.044,4.438,.047,0x63463f,M.METAL)
 }
 if(!rear){
  const inside=f.sub(0,-.158)
  room(inside,w,4.893,6.259,0x716e65,0x877367,0x736659)
  appliance(inside.sub(0,-2.276),l,i!==1)
  if(l){
   f.box(0,4.167,-1.331,3.294,.055,.19,0xffe4b5,M.GLOW)
   f.box(0,.094,d*.73,w,.132,d*1.582,0xc6c3b4,M.CONCRETE)
  }
 }
}
function garage(b,l){
 const f=apron(b),n=3,w=4.976,W=n*w,d=2.382
 for(let back of [false,true]){
  const p=back?f.sub(0,-24.135,pi):f
  for(let j=-1;j<=1;j++)bay(p.sub(j*w,0),l,back,j)
  p.box(0,4.863,back?-.213:-1.814,W+.45,.894,back?.424:1.384,0xa19f92,M.CONCRETE)
  for(let s of [-1,1]){
   p.box(s*(W/2+.644),2.457,back?-.297:-1.252,1.211,5.094,back?.581:2.94,pier,M.CONCRETE)
   p.box(s*(W/2+.633),2.457,back?-.029:.259,.279,5.041,.249,0x97968a,M.CONCRETE)
   if(l){
    p.box(s*(W/2+.431),2.41,back?.065:.292,.103,.64,.067,white,M.METAL)
    p.box(s*(W/2+.652),4.866,back?.277:1.23,.389,.093,.521,0xffeacd,M.GLASS)
   }
  }
  edgeRoof(p.sub(0,back?.72:1.962),19.718,back?2.622:5.973,5.836,l,0x7c776e)
 }
 const v=new Frame(b,-140.267,-261.461)
 v.box(0,5.367,0,23.253,.472,18.467,0xacaa9d,M.GRAVEL)
 for(let s of [-1,1]){
  let p=v.sub(0,9.179*s,s<0?pi:0)
  p.box(0,2.677,-.183,24.148,5.423,.4,0xb9af98,M.STUCCO)
  cap(p,24.356,5.773,0x8e8a80,M.METAL)
  for(let j=-3;j<=3;j++){
   const u=p.sub(j*3.481,0)
   u.box(-1.713,2.674,.111,.171,5.389,.341,0x9c9486,M.CONCRETE)
   u.box(0,1.465,.048,3.312,2.917,.073,0xbab5aa,M.CONCRETE)
   if(l){
    grating(u,0,3.227,3.288,4.277,4,zinc,M.GLASS,l,.067,2,.046,0x818985)
    for(let j=0;j<6;j++)u.front(0,.514+.398*j,.087,3.245,.018,0x9a9281,M.CONCRETE)
   }
  }
  p.box(0,.267,.05,24.092,.343,.204,0x9d9787,M.CONCRETE)
 }
 for(let j=0;j<4;j++){
  const p=v.sub(-5.425+j*3.771,-2.898)
  p.box(0,5.76,0,1.466,.374,1.926,zinc,M.METAL)
  p.box(0,5.973,0,1.588,.162,2.017,0xd8d4bd,M.GLASS)
 }
 v.pole(-10.161,-7.729,5.396,1.825,.147,0xaeac9e,M.METAL)
 v.pole(-10.161,-7.729,7.195,.107,.194,silver,M.METAL)
}
const zinc=0x8c8d85
function usFlag(q,l){
 q.pole(0,0,.157,10.219,.084,0xe8e4d2,M.METAL,.056)
 q.ball(0,10.389,0,.073,gold,M.METAL)
 if(!l)return
 const n=14,m=13
 const pt=(i,j)=>q.p(.055+i*.692+sin(7.93*j+i*2.149)*.059,10.236-i*1.862-j*.774-j*.304*i,.031+sin(9.527*i+2.141*j)*.146)
 for(let j=0;j<m;j++)for(let k=0;k<n;k++){
  const c=k<6&&j<7?blue:(j&1)?white:0xa33535
  const a=k/n,b=(k+1)/n,t=j/m,u=(j+1)/m
  q.b.quad(pt(a,t),pt(a,u),pt(b,u),pt(b,t),c,M.FABRIC)
 }
 for(let k=0;k<6;k++)for(let j=0;j<6;j++){
  let a=(.648+k)/n,t=(.359+j+.292*(k%2))/m
  q.b.tri(pt(a-.02,t+.015),pt(a+.02,t+.015),pt(a,t-.014),white,M.FABRIC)
 }
}
function lettering(p,l){
 p.box(0,1.743,-.161,6.343,3.463,.356,0xc7b697,M.STONE)
 for(let j=1;j<13;j++)p.front(0,.188+.229*j,.019,6.311,.011,0xac9a7e,M.STONE)
 sign(p,0,2.284,.071,4.645,.349,'UNIVERSITY PARK',0x464034,'Sans',566,27)
 sign(p,0,1.755,.072,4.107,.258,'FIRE STATION NO. 1',0x514337,'Sans',612,12)
 const a=p.sub(-2.817,.124)
 a.box(0,2.044,.007,.659,.731,.124,0xc3b294,M.METAL)
 a.disk(0,2.045,.109,.217,.248,0x355b84,M.METAL)
 a.ring(0,2.046,.116,.206,.214,.023,mustard,M.METAL,21,0,pi*2)
 sign(a,0,2.045,.147,.254,.082,'FIRE',white,'Sans',692,1)
 if(l){
  p.box(-3.417,2.014,.061,.678,.433,.118,0xf2e8c9,M.METAL)
  sign(p,-3.413,2.02,.131,.447,.227,'301',0x463d36,'Sans',664,8)
 }
}
function stationOffice(b,l){
 const v=new Frame(b)
 v.box(-140.398,3.343,-245.386,16.348,6.716,19.827,0xd5c9ad,M.STUCCO)
 v.box(-140.398,6.745,-245.386,16.449,.24,19.943,0xc0bcae,M.GRAVEL)
 for(let q of [segment(b,-148.727,-255.166,-148.727,-235.413),segment(b,-148.664,-235.398,-132.174,-235.398),segment(b,-132.118,-235.396,-132.118,-255.168)]){
  const w=q.len
  edgeRoof(q.sub(0,.746),w+1.617,2.065,6.933,l,0x78736a)
  for(let j=0;j<5;j++){
   let x=(j-2)*w/5,u=q.sub(x,0)
   u.box(-w/10,3.344,.04,.274,6.173,.31,0x9b978a,M.CONCRETE)
   if(q.x>-142){
    pane(u,0,w/5-.497,4.269,5.913,3,steel,M.BLINDS,l,.081,4.726,.059,0xafb4b5)
    pane(u,0,w/5-.497,1.493,2.651,3,steel,M.GLASS,l,.053,2.212,.052,0x888d88)
   }else{
    for(let k=0;k<7;k++)u.front(0,4.139+k*.296,-.132,w/5-.256,.023,0x9d937d,M.CONCRETE)
   }
  }
 }
 // Set-back entry crossed by a metal canopy as it meets the garage.
 let p=apron(b).sub(14.331,-.61)
 const wall=p.sub(-2.294,-1.519)
 wall.box(0,1.571,-.199,4.562,3.219,.364,0xa9a594,M.STUCCO)
 grating(wall,-.733,2.609,.391,2.807,3,dark,M.GLASS,l,.038,3,.046,0x63716e)
 door(wall,1.349,.023,1.385,2.736,flint,l,'',false,M.GLASS)
 edgeRoof(p.sub(-2.104,.736),5.939,3.451,3.687,l,flint)
 v.box(-153.014,1.522,-245.642,8.92,3.217,7.819,0xc5ba9f,M.STONE)
 v.box(-153.014,3.388,-245.642,9.14,.48,7.963,0xb4afa4,M.GRAVEL)
 const t=segment(b,-157.509,-249.524,-157.509,-241.751)
 edgeRoof(t.sub(0,.518),8.823,2.117,3.789,l,0x4e504d)
 edgeRoof(new Frame(b,-153.407,-241.166),9.78,1.163,3.795,l,0x4e504d)
 edgeRoof(new Frame(b,-153.686,-249.978,pi),8.333,1.728,3.791,l,0x50514e)
 lettering(t.sub(.573,.043),l)
 const side=new Frame(b,-153.446,-249.548,pi)
 strip(side,-.647,2.151,6.168,1.057,dark,l,.966,.071,0x87908a,M.GLASS)
 grating(t,-3.192,1.24,2.022,3.144,2,dark,M.GLASS,l,.032,1,.048,0x8d9694)
 for(let j=0;j<7;j++){
  let x=-145.46+j*1.773,z=j%2?-240.92:-244.528
  v.box(x,7.134,z,1.389,.623,1.153,zinc,M.METAL)
  v.box(x,7.473,z,1.448,.124,1.267,0xc2bdae,M.METAL)
  if(l){
   v.pole(x,z,7.542,.068,.424,0x49514e,M.METAL)
   for(let j=-3;j<=3;j++)v.box(x+j*.117,7.611,z,.036,.043,.741,zinc,M.METAL)
  }
 }
 v.pole(-135.151,-246.787,6.793,6.85,.048,silver,M.METAL,.023)
}
function foundation(g){
 const q=new Frame(null)
 g.poly([-152.041,-270.661,-127.309,-270.661,-127.309,-252.365,-132.219,-252.365,-132.219,-235.446,-148.726,-235.446,-148.726,-241.737,-157.509,-241.737,-157.509,-249.518,-148.726,-249.518,-148.726,-252.364,-152.041,-252.364],.15)
 for(let s of [-1,1])g.rect(apron(null),s*8.117,-1.215,1.293,3.112)
 for(let [x,z,w,d]of beds)g.rect(q,x,z,w,d)
 g.post(q,-158.946,-251.061,.218)
 g.post(q,-160.413,-270.448,.164)
}
const beds=[[-159.664,-246.559,3.678,11.405],[-155.307,-251.864,5.224,1.024],[-156.741,-271.813,9.475,1.037]]
function court(b,l){
 const v=new Frame(b),p=apron(b),R=rng(301)
 v.flat(-156.822,.133,-261.341,12.993,18.465,0xbeb4a5,M.CONCRETE)
 v.flat(-155.937,.137,-250.574,11.434,3.372,0xc4beaf,M.CONCRETE)
 for(let j=0;j<4;j++)v.flat(-154.291-j*2.279,.134,-261.466,.023,18.249,0x918573,M.CONCRETE)
 for(let [x,z,w,d]of beds){
  v.flat(x,.156,z,w,d,0x739348,M.GRASS)
  if(!l)continue
  let q=v.sub(x,z,w>d?0:pi/2)
  let n=round(max(w,d)/.721)
  q.box(0,.454,0,max(w,d),.622,.658,leaf,M.MOSS)
  for(let i=0;i<n;i++){
   let a=max(w,d)*((i+.5)/n-.5)
   bush(q,a,.179,R.b(-.21,.18),.611,R.b(.527,1.161),R.pick([0x4a6437,0x42552d,0x617736]),R,l)
  }
 }
 usFlag(v.sub(-158.946,-251.061,-.426),l)
 // Road warning diamond with the silhouette of a fire engine.
 let a=v.sub(-160.413,-270.448,1.263)
 a.pole(0,0,.132,3.13,.029,steel,M.METAL)
 for(let [size,z,c]of [[.745,0,black],[.694,.021,0xf0c444]]){
  a.b.quad(a.p(0,2.914-size,z),a.p(size,2.914,z),a.p(0,2.914+size,z),a.p(-size,2.914,z),c,M.METAL)
 }
 a.front(0,2.852,.045,.808,.162,black,M.METAL)
 a.front(.258,2.962,.044,.236,.145,black,M.METAL)
 for(let x of [-.231,.231])a.disk(x,2.754,.045,.076,.076,black,M.METAL,12)
 // Bronze bell and the small department tablet by the hedge.
 p.pole(12.571,7.418,.249,.813,.761,0x804b36,M.BRICK,.528)
 p.pole(12.571,7.418,1.043,.064,.556,0xb77353,M.BRICK)
 p.pole(12.571,7.418,1.118,.083,.283,0x705e40,M.METAL,.209)
 p.pole(12.571,7.418,1.195,.208,.224,0x6f5b40,M.METAL,.139)
 p.box(10.166,1.115,5.411,2.279,.884,.151,0x493329,M.PLANK)
 p.box(10.166,1.113,5.494,2.128,.752,.023,0x33231b,M.PLANK)
 sign(p,10.008,1.242,5.511,1.308,.126,'UNIVERSITY PARK',paper,'Fraunces',540,8)
 sign(p,10.008,1.05,5.514,1.538,.143,'FIRE STATION 1',paper,'Fraunces',658,3)
 p.disk(11.02,1.108,5.527,.164,.164,mustard,M.METAL)
 for(let s of [-1,1])p.box(10.167+s*.84,.492,5.404,.118,.823,.131,0x43382c,M.PLANK)
}
const black=0x343a36
function fireHouse(b,r,l){
 garage(b,l)
 stationOffice(b,l)
 court(b,l)
}
export const civicAlma={51484:fireHouse}
export function stationFoot(g,r){
 if(r[0]!==51484)return false
 foundation(g)
 return true
}

