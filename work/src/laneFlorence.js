import {Frame} from './mesh.js'
import {pi,cos,sin,round,tint,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper,silver,shell,pane,door} from './millwork.js'
import {glass,counter,tablet} from './display.js'
import {chair} from './props.js'
import {arcade} from './ramona.js'
import {gild,walls,sash,lantern,emblem,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {display} from './laneGlass.js'

import {missionSlope,missionHip} from './laneTiles.js'
import {ivy} from './eastBank.js'
// The transition from the three arches of 314 Lytton to the much lower
// continuous 1950s canopy turning the corner at 400 Florence.
const ivory=0xede2cc,quoin=0xcdbba1,lead=0x353536,teak=0x644436,
 copper=0x835743,alum=0x9eacae,shellPink=0xb78368,bronzed=0x665046
function archBay(f,l,w,front,glassOnly){
 let y=2.156,h=w*.48,r=w/2,d=front?.673:.254
 let q=arcade(f,w,.16,y,h,3.742,d,l,ivory,true)
 q.front(0,1.83,0,w+.01,3.432,0x676b6e,M.GLASS)
 let c=front?quoin:ivory,v=front?.344:.197
 f.ring(0,y,.068,r,h,v,c,M.STONE,18)
 f.ring(0,y,.082,r,h,.084,tint(c,.84),M.STONE,18)
 for(let s of [-1,1]){
  f.box(s*(r+v*.5),1.128,.02,v,2.084,.108,c,M.STONE)
  f.box(s*(r+v*.5),2.116,.064,v+.107,.157,.133,quoin,M.STONE)
  f.box(s*(r+v*.5),.699,.064,v+.114,1.167,.11,quoin,M.STONE)
 }
 if(glassOnly)pane(q,0,w,.23,y,1,lead,23,l,.017,1.493,.054)
 else{
  door(q,0,.026,w,2.141,teak,l,front?'314':'',true,23,true,.592)
  q.box(0,2.422,.114,.078,.643,.049,teak,M.PLANK)
  if(l)for(let t of [-1,1])q.box(t*w*.25,.487,.109,w*.39,.434,.078,tint(teak,.741),M.PLANK)
 }
 f.flat(0,.163,-d*.5,w+.117,d+.043,0xa37453,M.BRICKWALK)
 if(l)for(let i=0;i<=12;i++){
  let a=pi*i/12
  f.beam([r*cos(a),y+h*sin(a),.075],[(r+v)*cos(a),y+(h+v)*sin(a),.075],.009,.008,tint(c,.679),M.STONE)
 }
}
function pin(f,l,x,y){
 if(!l)return
 for(let a of [0,pi/2])f.beam([x-.119*cos(a),y-.119*sin(a),.039],[x+.119*cos(a),y+.119*sin(a),.039],.038,.037,quoin,M.STONE)
 for(let i=0;i<4;i++)f.disk(x+.176*cos(i*pi/2),y+.176*sin(i*pi/2),.048,.029,.029,bronzed,M.METAL,6)
}
function towerFace(f,l){
 for(let i=-1;i<=1;i++){
  let x=i*.742
  f.arch(x,8.72,.018,.592,1.171,quoin,M.STONE)
  f.arch(x,8.779,.024,.47,1.035,lead,M.GLASS)
  f.ring(x,9.589,.041,.244,.241,.057,tint(quoin,.837),M.STONE)
  f.box(x,8.724,.043,.634,.091,.086,quoin,M.STONE)
  if(l)f.front(x,9.233,.032,.035,.821,0x716257,M.METAL)
 }
 f.box(0,10.798,.044,5.275,.141,.21,quoin,M.STONE)
 if(l)for(let j=-5;j<=5;j++)f.box(j*.461,10.87,.122,.122,.156,.324,0x725341,M.PLANK)
}
function threeArches(b,r,l){
 const q=new Frame(b,219.765,-132.714,pi),w=14.549
 let v=q.sub(-4.761,0)
 shell(b,[66865,2,7.993,0,r[4]],0,ivory,M.STUCCO,['W','S'])
 let bays=[[-4.761,1.996],[0,1.736],[4.761,1.677]]
 walls(q,-w/2,w/2,.054,3.742,bays.map(([x,u])=>[x,u,.16,3.742]),ivory)
 for(let [x,u] of bays)archBay(q.sub(x,0),l,u,x<0,x>0)
 for(let [a,d] of [[-7.276,-6.164],[-3.352,-1.121],[1.121,3.642],[5.887,7.278]])q.box((a+d)/2,.548,.021,d-a,.913,.069,quoin,M.STONE)
 for(let sign of [-1,1]){
  lantern(q,2.238*sign,2.487,.256,l,false,bronzed)
  pin(q,l,2.298*sign,3.537)
  pin(q,l,2.339*sign,6.091)
 }
 let upper=[[-4.761,2.055,4.656,6.986],[0,1.199,4.656,6.817],[4.761,1.19,4.656,6.817]]
 walls(q,-w/2,w/2,3.742,8.031,upper,ivory)
 for(let [x,w,b,t] of upper){
  let a=sash(q,l,x,w,b,t,ivory,bronzed,x<0?2:1,0,.156,.059)
  if(x<0)q.box(x,5.824,.024,.089,2.454,.146,quoin,M.STONE)
  if(l)for(let s of [-1,1])q.box(x+(w/2+.047)*s,5.798,.017,.079,2.331,.102,quoin,M.STONE)
  if(x>=0)a.box(0,t-.141,.046,w-.056,.183,.078,bronzed,M.METAL)
 }
 q.box(.008,4.056,.003,w,.164,.121,tint(ivory,.942),M.STONE)
 let tower=v.sub(0,-2.747)
 tower.box(0,9.49,0,5.137,2.963,5.548,ivory,M.STUCCO)
 for(let s of [-1,1]){
  towerFace(tower.sub(0,s*2.786,s>0?0:pi),l)
  towerFace(tower.sub(s*2.58,0,-s*pi/2),l)
 }
 missionHip(tower,l,5.64,5.955,11.026,1.128)
 missionSlope(q.sub(2.572,.231),l,9.839,8.024,1.997,.774)
 let left=new Frame(b,212.482,-132.71,pi/2)
 let openings=[]
 for(let i=0;i<6;i++)openings.push([2.476+i*4.05,1.454,.971,3.291])
 for(let y of [0,3.548]){
  let f=left.sub(0,0,0,y)
  walls(f,0,25.763,y?.001:.082,y?4.478:3.549,openings,ivory)
  for(let [u,w,b,t] of openings)sash(f,l,u,w,b,t,ivory,bronzed,2,t-.48,.154)
 }
 missionSlope(left.sub(12.822,.133),l,25.783,8.03,2.314,.81)
 v.box(2.398,8.241,-26.069,5.38,.637,3.75,ivory,M.STUCCO)
 for(let [x,z] of [[210.588,-107.062],[210.374,-104.011]]){
  let f=new Frame(b,x,z)
  f.box(1.638,5.018,.042,3.325,10.101,.186,ivory,M.STUCCO)
  f.box(1.639,10.119,.064,3.416,.19,.244,quoin,M.STONE)
 }
 q.box(7.902,5.082,-27.316,2.942,10.121,3.224,ivory,M.STUCCO)
 missionHip(q.sub(7.874,-27.34),l,3.374,3.697,10.265,.527)
}

const ash=0xd7d0be,indigo=0x202c42,salon=0xeadacd,pine=0x294339,clay=0xbc896e
const corner=[226.872,-104.233,248.957,-104.233,248.957,-132.864,227.131,-132.864]
function diffusion(f,l,w){
 f.box(0,.224,-.054,w,.207,.126,alum,M.METAL)
 let n=round(w/1.495)
 for(let i=0;i<n;i++){
  let x=w*((i+.5)/n-.5),a=w/n
  f.front(x,1.804,-.048,a,3.138,0x778e92,M.GLASS)
  f.front(x,1.182,.004,a,1.821,0xaebfc1,M.MATTE)
  if(l)glass(f,x,a,.248,2.093,.006,.385)
  if(l===2)for(let j=0;j<12;j++)f.front(x,2.089+j*.022,.008,a,.01,0xafc1c4,M.GLASS)
 }
 for(let i=0;i<=n;i++)f.box(w*(i/n-.5),1.77,.016,.044,3.213,.099,alum,M.METAL)
 for(let t of [-1,1])sign(f,t*.509,1.732,.102,.623,.689,t<0?'N':'X',indigo,'Fraunces',620,0)
 sign(f,.028,1.743,.103,.497,1.157,'f',indigo,'Fraunces',460,0)
}
function colorChair(q,l){
 q.pole(0,0,.168,.069,.314,silver,M.CHROME,.234,l===2?12:7)
 q.pole(0,0,.235,.266,.058,silver,M.CHROME,.06,7)
 q.box(0,.523,0,.611,.176,.591,0x433636,M.FABRIC)
 q.beam([0,.497,-.213],[0,.996,-.309],.142,.654,0x493a38,M.FABRIC)
 if(l===2)for(let s of [-1,1]){
  q.box(s*.31,.631,0,.063,.178,.351,iron,M.METAL)
  q.box(s*.313,.738,-.053,.084,.076,.534,0x3d3030,M.FABRIC)
  q.beam([s*.211,.485,.095],[s*.211,.338,.44],.033,.031,silver,M.METAL)
  q.box(0,.331,.443,.41,.039,.102,silver,M.METAL)
 }
}
function station(q,l){
 q.box(0,1.47,0,1.082,1.877,.128,bronzed,M.PLANK)
 q.front(0,1.536,.072,.982,1.585,0xbfcac9,M.GLASS)
 q.box(0,.964,.142,1.28,.091,.431,0xe8d9cc,M.STONE)
 q.box(-.461,.55,.112,.323,.78,.372,bronzed,M.PLANK)
 colorChair(q.sub(0,.978,pi),l)
 if(l===2){
  for(let i=0;i<3;i++)q.box(-.461,.331+.212*i,.302,.277,.019,.054,gild,M.METAL)
  for(let i=0;i<4;i++)bottle(q,l,.164+i*.093,1.018,.182,[0x343d37,0xe6ab60,paper,0x597067][i],.032,.148+i%2*.076)
  for(let s of [-1,1])q.box(s*.524,1.57,.069,.037,1.519,.039,0xffe3ca,M.GLOW)
 }
}
function colorTheory(f,l){
 let q=display(f,l,0,6.383,3.333,-2.401,1.016,'412',{depth:.149,d:5.619,trim:alum,sill:.212,wall:salon,paving:0x9d846f,ceiling:0xdcd5c8,cross:2.493,coating:.327,spacing:1.694})
 q.front(.524,2.967,.079,2.811,.389,0x393331,M.METAL)
 sign(q,.514,2.963,.083,2.622,.272,'Color Theory Hair Salon',paper,'Fraunces',480,2)
 if(!l)return
 let rack=q.sub(-2.944,-1.279,-pi/2)
 bottleRack(rack,l,0,0,1.418,.625,4,0xca977d,[0xb7a976,0x813336,0x666e5b,paper,0xab8283])
 rack.box(0,.411,0,1.412,.447,.34,0x977660,M.PLANK)
 rack.box(0,2.316,-.022,1.457,.064,.359,0xd3b19c,M.PLANK)
 rack.front(0,2.278,.159,1.373,.017,0xffe6bb,M.GLOW)
 for(let u of [-1.534,.165,1.864])station(q.sub(u,-5.434),l)
 for(let z of [-1.638,-3.311])station(q.sub(3.006,z,pi/2),l)
 for(let i=0;i<5;i++)q.box(-.644,3.167,-.416-i*1.044,2.715,.049,.366,0xffeedc,M.GLOW)
 q.box(-1.693,1.046,-3.774,.621,1.721,2.877,tint(salon,.86),M.PLANK)
 for(let i=0;i<3;i++)q.box(-1.689,.584+i*.529,-2.286,.649,.062,.084,paper,M.STONE)
 counter(q.sub(-.583,-1.412),1.618,1.065,.598,0xaf876e,0xdacac2)
 tablet(q,-.344,-1.432,1.074,l)
 q.box(-.973,1.347,-1.336,.596,.423,.081,0x504258,M.METAL)
 q.front(-.973,1.347,-1.291,.573,.391,paper,M.SIGN,emblem('threading',123,77,[['Angel',61.5,24,101,32,'Script',412],['EYEBROW THREADING',61.5,52,102,14,'Narrow',655],['& HENNA ART',61.5,67,84,11,'Narrow',601]]))
 q.pipe([.151,3.224,-1.823],[.151,2.654,-1.823],.012,gild,M.METAL)
 if(l===2)for(let i=0;i<10;i++){
  let a=i*pi*.2,x=.151+.404*cos(a),z=-1.823+.404*sin(a)
  q.pipe([.151,2.521,-1.823],[x,2.311,z],.021,gild,M.METAL)
  q.ball(x,2.283,z,.075,0xffd197,M.GLOW,.1,.081,7)
 }
 ivy(f.sub(-3.735,.038),l,.533,3.394,()=>.162,411)
 ivy(f.sub(3.293,.019),l,.338,3.364,()=>.17,412)
}
function deskBank(q,l,w){
 if(!l)return
 for(let j=0;j<2;j++){
  let p=q.sub(0,-1.041-j*1.977)
  p.box(0,.911,0,w,.099,.841,0xbe946b,M.PLANK)
  for(let s of [-1,1]){
   p.box(s*(w*.5-.092),.534,0,.091,.714,.684,lead,M.METAL)
   if(l===2)chair(p.sub(s*w*.339,-.574,0,.16),l,pine,lead)
   tablet(p,s*w*.309,-.151,.971,l)
   p.box(s*w*.309,1.267,-.199,.707,.412,.045,iron,M.METAL)
   if(l===2)cups(p,l,s*w*.186,.966,.134)
  }
 }
}
function eastWall(q,l){
 let holes=[[3.958,6.383,.159,3.333],[10.715,5.789,.16,3.344],[14.884,1.242,.161,2.468],[20.776,8.316,.168,3.331],[26.478,1.241,.163,3.334]]
 walls(q,0,28.631,.059,3.558,holes,clay,M.BRICK)
 colorTheory(q.sub(3.958,0),l)
 let a=display(q,l,10.715,5.789,3.344,-1.637,1.111,'408',{trim:alum,sill:.224,spacing:1.661,cross:2.518,d:5.041,coating:.316,paving:0xa98877})
 deskBank(a,l,3.171)
 if(l){
  a.box(.502,3.074,-1.746,3.651,.059,.158,0xfff1d2,M.GLOW)
  sign(a,-1.657,1.554,.071,.763,.126,'Interaction',paper,'Sans',533,1)
  a.box(-.266,1.347,-4.869,2.779,1.468,.097,0x505046,M.METAL)
  a.front(-.266,1.344,-4.814,2.682,1.371,0xe3e6db,M.STUCCO)
 }
 let u=q.sub(14.884,-.044)
 u.box(0,1.331,0,1.242,2.438,.089,teak,M.PLANK)
 u.front(0,1.519,.048,.608,.188,silver)
 if(l){
  u.box(.489,1.218,.073,.104,.034,.078,silver,M.METAL)
  for(let t of [-1,1])q.pole(t*.076+14.023,.068,.186,3.14,.055,copper,M.METAL)
 }
 diffusion(q.sub(20.776,.068),l,8.316)
 door(q,26.478,.037,1.229,3.313,alum,l,'400')
 if(l){
  q.box(26.448,.529,.16,1.108,.671,.084,0xacc5c2,M.GLASS)
  q.box(26.448,1.751,.097,.878,.198,.02,indigo,M.METAL)
  sign(q,26.448,1.747,.114,.684,.126,'400 FLORENCE',paper,'Narrow',547,6)
 }
}
function lyttonWindows(q,l){
 const openings=[[4.992,8.113,.16,3.329],[12.751,6.085,.166,3.351],[18.931,5.182,.16,3.344]]
 walls(q,0,21.915,.07,3.548,openings,clay,M.BRICK)
 diffusion(q.sub(4.992,.051),l,8.113)
 let r=display(q,l,12.751,6.085,3.351,-2.301,1.118,'332',{sill:.254,d:4.244,trim:alum,cross:2.537})
 deskBank(r,l,2.937)
 if(l){
  sign(r,-2.3,1.64,.055,.784,.207,'Attention Engineering',paper,'Sans',658,2)
  r.box(.649,3.186,-2.67,3.144,.082,.676,0xffedd1,M.GLOW)
 }
 let d=display(q,l,18.931,5.182,3.344,1.316,1.033,'330',{trim:teak,sill:.391,d:3.846,cross:2.381,wall:0xc0b293,paving:0x765542})
 for(let s of [-1,1]){
  let x=18.931+s*2.163
  q.box(x,1.686,.308,.596,3.187,.455,0xc4cdab,M.STUCCO)
  q.box(x,2.656,.324,.981,.319,.488,0xc4cdab,M.STUCCO)
 }
 q.box(18.918,3.246,.725,5.983,.602,1.613,0x633f32,M.PLANK)
 q.box(18.906,3.649,1.27,6.036,.478,.504,teak,M.PLANK)
 if(l){
  counter(d.sub(-.334,-1.783),2.782,1.096,.713,teak,0x8e6b54)
  tablet(d,.452,-1.851,1.101,l)
  pendants(d,l,-.272,-1.792,2.01,3.447,2.721,3,0xc6a268)
  for(let x of [17.54,19.231,20.595])q.box(x,2.874,1.098,.123,.204,1.068,copper,M.PLANK)
 }
}
function nfx(b,r,l){
 const Q=new Frame(b)
 shell(b,[66866,2,3.84,0,corner],0,clay,M.BRICK,['E','S'])
 const east=Q.sub(248.957,-104.233,-pi/2),north=Q.sub(248.957,-132.864,pi)
 eastWall(east,l)
 lyttonWindows(north,l)
 // Shared canopy turns back into the side alley at Color Theory.
 for(let [q,w,d] of [[east,28.617,1.441],[north,15.948,1.433]]){
  q.box(w/2,3.557,d/2,w,.449,d,ash,M.STUCCO)
  q.box(w/2,3.823,d/2,w,.088,d+.044,0xaaa595,M.METAL)
  if(l)for(let i=.689;i<w;i+=3.788){
   q.box(i,3.326,d*.604,.274,.056,.28,alum,M.METAL)
   q.box(i,3.296,d*.605,.207,.028,.206,0xf2e6c3,M.GLOW)
  }
 }
 north.box(-.72,3.556,.719,1.448,.448,1.437,ash,M.STUCCO)
 north.box(-.72,3.823,.719,1.45,.087,1.477,0xaaa595,M.METAL)
 north.box(-.31,1.73,.297,.732,3.258,.738,clay,M.BRICK)
 north.box(-.694,1.698,.718,.428,3.297,.456,0x806754,M.CONCRETE)
 for(let i=0;i<3;i++){
  Q.box(233.017+3.889*i,4.192,-122.868,2.285,.767,1.544,0xaea89b,M.METAL)
  Q.box(232.441+4.277*i,4.109,-113.596,1.746,.798,2.189,0x989491,M.METAL)
 }
}
export function cornerBlocks(g,r){
 if(r[0]===66866){g.poly(corner,.091);g.rect(new Frame(null,249.505,-133.331),0,0,1.036,1.142);return true}
}
export const florenceWest={66865:threeArches,66866:nfx}

