import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper,reveal,pane} from './millwork.js'
import {glazing,tablet} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush} from './garden.js'
import {arcade} from './ramona.js'
import {walls,cups} from './laneDetails.js'

import {display,ribbon} from './laneGlass.js'

// East edge of the Lytton block. 390 has four broad framed openings
// along Lytton and a two-storey glazed arch in the taller red brick bay.
const clay=0xa86956,russet=0x985c4f,pale=0xd6cbb5,terra=0x8f5646,
 gunmetal=0x39373a,cinder=0x555153,nickel=0xb3ac98,fog=0x90908b,cedar=0x8a6447
const front=new Frame(null,305.316,-134.134,pi)
const width=18.349,depth=25.776
const mass=[300.216,-134.134,300.216,-104.38,322.567,-104.38,322.567,-106.938,328.87,-106.938,
 328.87,-132.714,310.521,-132.714,310.521,-134.134,307.28,-134.134,307.28,-133.111,
 303.352,-133.111,303.352,-134.134]
function insideOffice(q,l,w,n){
 if(!l)return
 let v=q.sub(-.168,-2.419)
 if(n%3===0){
  let m=v.sub(0,-.185)
  m.box(0,.849,0,w*.743,.123,1.112,0x936446,M.PLANK)
  for(let t of [-1,1]){
   m.box(t*w*.301,.503,0,.21,.644,.641,0x704932,M.PLANK)
   for(let s of [-1,1])chair(m.sub(t*w*.222,s*.698,s>0?pi:0,.143),l,cinder,gunmetal)
  }
  if(l===2)cups(m,l,.297,.913,.117)
 }else{
  v.box(-.023,.842,0,w*.739,.069,.887,pale,M.PLANK)
  for(let s of [-1,1])v.box(s*.324*w,.528,0,.059,.598,.67,iron,M.METAL)
  for(let i=0;i<2;i++){
   let u=(i-.5)*.677
   v.box(u,1.049,.073,.063,.365,.076,gunmetal,M.METAL)
   v.box(u,1.252,.078,.655,.342,.054,iron,M.METAL)
   v.box(u,1.255,.106,.504,.183,.083,gunmetal,M.METAL)
  }
  if(l===2)chair(v.sub(.308,-.581,.337,.149),l,0x656361,iron)
 }
 let R=rng(n+390)
 if(l===2){
  let x=R.pick([1,-1])*w*.29
  v.front(x,2.171,-1.517,.759,.922,cedar,M.PLANK)
  v.front(x,2.171,-1.507,.688,.874,pale,M.MATTE)
  v.front(x,2.16,-1.499,.506,.675,R.pick([0x926249,0x657362,0x896a5f,0x64787d]),M.MATTE)
  q.box(0,3.749,-1.964,w*.694,.045,.242,0xffefce,M.GLOW)
  if(n%4===1)pots(q,w*.291,-2.863,R,l,1.244)
 }
}
function revealSteps(q,l,w,b,t){
 const frame=gunmetal,h=t-b
 for(let s of [-1,1]){
  q.box(s*(w/2-.082),b+h*.5,-.074,.168,h,.174,frame,M.METAL)
  q.box(s*(w/2-.227),b+h*.5,-.138,.126,h,.186,cinder,M.METAL)
  q.box(s*(w/2-.331),b+h*.5,-.211,.087,h,.166,gunmetal,M.METAL)
  if(l)q.front(s*(w/2-.341),b+h*.55,-.119,.031,h*.824,fog,M.METAL)
 }
 const W=w-.672
 q.box(0,b+.221,-.049,W,.45,.213,gunmetal,M.METAL)
 q.box(0,b+.572,-.101,W,.264,.219,cinder,M.METAL)
 q.box(0,b+.784,-.187,W,.158,.217,gunmetal,M.METAL)
 q.box(0,t-.081,-.043,W,.174,.115,gunmetal,M.METAL)
 q.box(0,t-.246,-.112,W,.144,.138,cinder,M.METAL)
 q.box(0,t-.351,-.216,W,.091,.161,gunmetal,M.METAL)
 pane(q,0,W,b+.864,t-.379,1,gunmetal,23,l,-.236,0,.034,0xc4b5a3)
 if(l)q.box(0,t-.481,-.195,W-.104,.157,.063,0xb5a89b,M.BLINDS)
}
function brickBay(f,l,w,i,side){
 const W=w-.825
 walls(f,-w/2,w/2,.077,9.612,[[0,W,.152,8.724]],clay,M.BRICK)
 // Cut the wall all the way through at the glazing, including the
 // deep dark spandrel below the upper office.
 let q=f.sub(0,.001),G=side?3.849:3.843
 if(i===0||i===12){
  let p=reveal(q,0,W,.156,G,.288,terra,M.BRICK)
  glazing(p,0,W,.226,G,2,gunmetal,l,.004,2.779,.045,.409)
  p.box(0,.198,.024,W,.097,.142,cinder,M.METAL)
 }else{
  let p=display(q,l,0,W,G,0,0,'',{depth:.284,sill:.231,trim:gunmetal,frame:terra,
   d:3.909,cross:2.779,spacing:1.936,wall:0xccb99e,paving:0x877868,coating:.417})
  if(i%4===1)p.front(0,1.689,-.211,W-.076,2.678,0xbcb3a2,M.BLINDS)
  insideOffice(p,l,W,i)
 }
 revealSteps(f.sub(0,.046),l,W,3.838,8.722)
 let t=f.sub(0,-.652)
 t.front(0,11.022,-.021,w+.021,2.58,gunmetal,M.METAL)
 ribbon(t.sub(0,.077),l,w-.493,9.852,11.942,3,iron,0x939797,.461)
 t.box(w/2,10.891,.023,.54,2.598,.241,cinder,M.METAL)
 if(l&&i%3===2)t.front(.014,11.594,.166,w-.552,.563,0x93897a,M.BLINDS)
}
function face(q,l,w,n,side){
 for(let j=0;j<n;j++)brickBay(q.sub(w*(j+.5)/n,0),l,w/n,j+(side?7:0),side)
 q.box(w*.5,.152,.047,w,.149,.167,0x6f6258,M.STONE)
 q.box(w*.5,9.678,-.292,w,.173,.906,iron,M.METAL)
 q.box(w*.5,9.762,-.226,w,.069,.876,cinder,M.METAL)
 for(let t of [0,w]){
  q.box(t,10.883,-.338,.387,2.33,.695,cinder,M.METAL)
  q.box(t,9.667,.026,.459,.234,.191,iron,M.METAL)
 }
 q.box(w*.5,12.122,-.557,w+.246,.344,1.908,iron,M.METAL)
 q.box(w*.5,12.31,.271,w+.984,.288,.538,cinder,M.METAL)
 q.box(w*.5,12.476,.382,w+1.129,.074,.431,0x655c55,M.METAL)
 q.b.quad(q.p(-.581,12.494,.58),q.p(w+.593,12.494,.58),q.p(w-1.951,13.589,-1.985),q.p(1.956,13.589,-1.985),0x655e57,M.ROOF)
 q.box(w*.5,13.559,-1.906,w-3.708,.087,.243,cinder,M.METAL)
 if(l){
  for(let j=0;j<7;j++)q.box(w*.5,12.591+.139*j,.347-.325*j,w+.68-.657*j,.044,.034,0x433d36,M.METAL)
  for(let k=0;k<n;k++)q.box(w*(k+.5)/n,11.983,-.09,.112,.132,1.016,iron,M.METAL)
 }
}
function stoneArch(f,l){
 let W=3.935,B=.144,Y=6.793,H=1.841
 let q=arcade(f,W,B,Y,H,9.417,1.093,l,terra,true)
 let r=Y+H
 if(!l)q.front(0,4.281,-.052,W,8.566,0x605b47,M.GLASS)
 if(l){
  let v=q.sub(0,.037)
  v.front(0,6.388,.007,W,4.881,0x747262,M.GLASS)
  v.front(0,3.279,.011,W,1.792,0x867967,M.GLASS)
  for(let j=0;j<5;j++)v.box(-W/2+j*W*.25,4.679,.021,.053,4.514,.097,iron,M.METAL)
  for(let y of [2.648,4.214,6.874])v.box(0,y,.026,W,.068,.109,iron,M.METAL)
  display(v.sub(0,.119),l,0,W,2.623,0,2.091,'390',{trim:gunmetal,depth:.12,sill:.156,cross:2.217,d:4.247,coating:.226,paving:0xad9e8a})
  let a=v.sub(-.211,-2.108)
  a.box(0,.627,0,2.344,.882,.839,cedar,M.PLANK)
  a.box(0,1.127,0,2.455,.111,.947,pale,M.STONE)
  tablet(a,.217,.179,1.234,l)
  a.box(-.472,2.11,-1.931,2.89,1.291,.125,0x4c4a44,M.STONE)
  sign(a,-.474,2.148,-1.862,2.547,.279,'Lowenstein Sandler',paper,'Sans',628,1)
  for(let s of [-1,1])v.box(s*.215,1.212,.166,.062,.841,.081,gunmetal,M.CHROME)
 }
 f.ring(0,Y,.026,W/2,H,.199,iron,M.METAL,18)
 f.ring(0,Y,.042,W/2+.213,H+.203,.069,terra,M.BRICK,22)
 for(let s of [-1,1]){
  f.box(s*(W/2+.093),Y/2,.031,.181,Y,.092,iron,M.METAL)
  f.box(s*(W/2-.017),Y/2,-.173,.073,Y,.324,0x695b4b,M.METAL)
  f.box(s*(W/2-.271),Y/2,-1.071,.068,Y,.118,gunmetal,M.METAL)
 }
 if(l){
  for(let i=0;i<15;i++){
   let a=i*pi/14,z=.046
   f.beam([(W/2-.148)*cos(a),Y+(H-.121)*sin(a),z],[(W/2+.207)*cos(a),Y+(H+.241)*sin(a),z],.22,.289,nickel,M.STONE)
  }
  for(let i=1;i<14;i++)for(let s of [-1,1])f.box(s*(W/2+.021),.473*i,.047,.282,.222,.317,nickel,M.STONE)
 }
 for(let [y,h] of [[5.443,2.512],[4.673,1.716]]){
  let n=l?24:12
  for(let j=0;j<n;j++){
   let a=j/ n*TAU,d=h*.382,z=-.598
   f.pipe([d*cos(a),y,z+.398*d*sin(a)],[d*cos(a+TAU/n),y,z+.398*d*sin(a+TAU/n)],.022,0xf9eac9,M.GLOW,.022,5)
   if(j%(n/4)===0)f.pipe([d*cos(a),y,z+.398*d*sin(a)],[d*cos(a),Y,z+.398*d*sin(a)],.009,cinder,M.METAL,.009,4)
  }
 }
 f.flat(0,.161,-.53,4.06,1.147,pale,M.STONE)
}
function entryBay(f,l){
 walls(f,-5.204,5.102,.064,9.576,[[0,3.935,.144,9.417]],clay,M.BRICK)
 walls(f,-5.204,5.102,9.576,13.681,[[0,2.865,9.878,12.733]],clay,M.BRICK)
 stoneArch(f,l)
 let p=reveal(f,0,2.865,9.878,12.733,.423,cinder,M.METAL)
 p.front(0,11.315,-.009,2.865,2.865,gunmetal,M.METAL)
 pane(p,0,1.825,10.437,12.187,1,cinder,23,l,.043,0,.055,0xbfb19c)
 for(let s of [-1,1])p.box(1.025*s,11.293,.008,.2,2.311,.175,0x4d4849,M.METAL)
 f.box(-.059,13.638,.011,10.465,.192,.311,gunmetal,M.METAL)
 f.box(-.066,13.75,.049,10.677,.097,.372,cinder,M.METAL)
 f.box(-5.145,6.861,-.731,.115,13.639,1.534,clay,M.BRICK)
 if(l){
  sign(f,3.561,1.851,.061,1.664,.253,'Lowenstein',paper,'Sans',711,1)
  sign(f,3.524,1.568,.061,1.594,.236,'Sandler LLP',paper,'Sans',708,1)
  sign(f,3.497,1.337,.061,1.492,.093,'390 LYTTON AVENUE',paper,'Sans',424,4)
 }
}

const racks=[311.65,312.218,312.777]
function trough(q,l,x){
 q.box(x,.443,.218,3.39,.626,.628,0xd5caba,M.STONE)
 q.box(x,.757,.226,3.432,.074,.671,0xded1ba,M.STONE)
 q.flat(x,.796,.224,3.281,.554,0x534534,M.SOIL)
 let R=rng(x)
 for(let j=0;j<5;j++)bush(q,x+j*.68-1.362,.731,.241,.416,R.b(.286,.481),R.pick([0x525d28,0x3f5428,0x696c31]),R,l)
}
function back(q,l,w,t){
 for(let j=0;j<t;j++){
  let y=j*4.189+.224
  q.box(w/2,y+2.066,-.028,w,4.173,.052,clay,M.BRICK)
  q.box(w/2,y+4.196,.074,w+.067,.092,.179,gunmetal,M.METAL)
  for(let i=0;i<floor(w/3.67);i++){
   let a=q.sub((i+.5)*w/floor(w/3.67),.053)
   pane(a,0,2.326,y+.737,y+3.394,2,iron,23,l,0,y+2.681,.045,0x84848a)
  }
 }
 q.box(w/2,4.219*t+.6,-.173,w,.987,.357,clay,M.BRICK)
 q.box(w/2,4.219*t+1.088,-.171,w+.144,.19,.499,cinder,M.METAL)
}
export function lowenstein(b,r,l){
 const Q=new Frame(b),north=Q.sub(328.87,-132.714,pi),east=Q.sub(328.87,-106.938,-pi/2)
 entryBay(Q.sub(front.x,front.z,pi),l)
 face(north,l,width,4,false)
 face(east,l,depth,6,true)
 let corner=north.sub(width/8,-.266)
 corner.box(0,.092,-2.01,4.613,.142,4.08,0x877868,M.STONE)
 corner.box(0,3.92,-2.01,4.613,.159,4.08,0xece3d3,M.STUCCO)
 corner.front(0,2.007,-3.942,4.431,3.738,0xccb99e,M.STUCCO)
 corner.sub(2.172,-1.929,pi/2).front(0,2.007,0,4.044,3.733,0xccb99e,M.STUCCO)
 insideOffice(corner,l,3.907,3)
 if(l)pots(corner,-1.283,-.898,rng(390),l,1.264)
 north.box(0,4.876,-.044,.117,9.563,.156,clay,M.BRICK)
 north.box(0,10.863,-.09,.087,2.317,.146,cinder,M.METAL)
 north.box(width,10.858,-.052,.154,2.232,.259,cinder,M.METAL)
 sign(north,4.941,9.201,.113,7.104,.741,'Lowenstein Sandler',paper,'Sans',714,1,true)
 sign(north,8.787,9.083,.113,.576,.297,'LLP',paper,'Sans',677,2,true)
 if(l){
  for(let i=0;i<4;i++)north.box(i*4.581+2.282,3.111,-.05,3.716,.204,.089,gunmetal,M.METAL)
  for(let j=0;j<3;j++)trough(north,l,[2.289,11.481,15.857][j])
  for(let x of racks)hoop(Q.sub(x,-133.84,pi/2,.138),l)
 }
 // Slate edge returns and three rooftop penthouses set back from both
 // public elevations. The back steps down to a one-storey service bay.
 back(Q.sub(300.216,-134.131,pi/2),l,25.299,3)
 back(Q.sub(300.216,-108.836),l,10.671,3)
 back(Q.sub(310.839,-108.836,pi/2),l,4.457,3)
 back(Q.sub(310.843,-104.38),l,11.712,3)
 back(Q.sub(322.55,-104.388,-pi/2),l,2.589,3)
 back(Q.sub(322.55,-106.921),l,6.342,3)
 Q.box(305.556,2.549,-106.519,10.707,4.928,4.47,clay,M.BRICK)
 Q.box(305.497,5.034,-106.581,10.788,.224,4.444,cinder,M.METAL)
 Q.box(307.339,5.414,-106.581,3.861,.72,2.968,fog,M.METAL)
 Q.box(313.629,13.107,-119.468,26.747,.174,22.061,fog,M.GRAVEL)
 Q.box(305.252,13.353,-130.191,10.146,.592,7.968,clay,M.BRICK)
 Q.box(316.939,13.097,-106.818,11.547,.129,5.028,fog,M.GRAVEL)
 Q.box(318.16,14.222,-119.43,10.781,2.221,5.638,nickel,M.METAL)
 Q.box(316.519,14.223,-111.707,8.217,2.265,2.974,fog,M.METAL)
 Q.box(313.689,13.928,-115.218,2.859,1.747,3.312,fog,M.METAL)
 for(let i=0;i<5;i++){
  Q.box(313.974+2.039*i,15.398,-119.592,1.783,.261,4.036,tint(nickel,.903),M.METAL)
  Q.box(306.21,13.551,-115.13+i*1.916,2.316,.666,1.476,0x7e7671,M.METAL)
 }
}
export function lowensteinWalls(g){
 g.poly(mass,.081)
 for(let x of racks)g.rect(new Frame(null,x,-133.84),0,0,.139,.746)
 for(let x of [2.289,11.481,15.857])g.rect(new Frame(null,328.87-x,-132.959),0,0,3.436,.669)
 return true
}

