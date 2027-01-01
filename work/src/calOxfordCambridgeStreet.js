// Cambridge street tree wells, high streetlight, newspaper box,
// drinking cup bin and two dark hoops at the sidewalk edge.
import {M,pi,cos,sin} from './palette.js'
import {ash,apron,bollard} from './calAshPlan.js'
import {cobraLight} from './calOxfordBeacons.js'
import {square} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {paint} from './motors.js'
import {teaX,front,teaFloor} from './calOxfordCambridgePlan.js'

const f=ash(null),z=-107.533
const ivory=0xf2eddf,blue=0x297aae,silver=0xadaea8,dark=0x2b2928
const trees=[[-88.463,-107.764],[-74.284,-107.738]]
const sedan=f.sub(-75.806,-105.881,pi+.011)
const lamp=f=>f.sub(-91.865,z,-pi/2,.139)
export function cambridgeExtra(w){
 const p=lamp(f).sub(-3.674,0)
 w.light?.add(p.x,p.z,10.302,.609)
 w.lotCars.push([sedan.x,sedan.z,sedan.a,0,paint[8],.003])
}
export function shopWalk(){
 const p=apron()
 p.slab(-94.708,-72.082,-113.116,-109.258,0xc6b9a5,M.CONCRETE,.149)
 p.slab(-92.513,-82.112,-111.557,-109.489,0xba785e,M.CONCRETE,.155)
 p.slab(-81.115,-72.417,front-.051,-109.38,0xa66952,M.CONCRETE,.156)
 p.slab(teaX-1.928,teaX+1.942,front-7.651,front+.101,0xb6a286,M.TERRAZZO,teaFloor)
 for(let [x,v]of trees)p.put(f,square(x,v,1.689,1.022),.146,0x806043,M.SOIL)
 return p
}
function dispenser(q,l){
 q.box(0,.192,.016,.165,.39,.155,blue,M.METAL,15)
 q.box(0,.035,.007,.328,.051,.339,0x99938a,M.METAL,31)
 q.box(0,.791,0,.527,.847,.429,blue,M.METAL)
 q.box(0,1.198,.019,.55,.082,.495,0x4d9dcc,M.METAL)
 if(!l)return
 q.front(0,.993,.224,.477,.248,0x3888ad)
 q.front(0,.654,.22,.418,.344,0x2f3d3e,M.MATTE)
 q.front(0,.649,.225,.352,.307,0xe3ded8)
 sign(q,0,1.038,.231,.463,.105,'Palo Alto',ivory,'Serif',645)
 sign(q,0,.937,.232,.381,.063,'Weekly',ivory,'Serif',633,8)
 q.box(0,.841,.243,.191,.027,.078,silver,M.METAL)
 if(l===2){
  q.front(0,.751,.229,.306,.051,0x696564)
  q.front(.081,.682,.232,.129,.069,0x617584)
  for(let j=0;j<3;j++)q.front(0,.601-.022*j,.231,.304,.009,0x8b8078)
 }
}
function pebble(q,l){
 const shell=0xb1a698,n=l===2?14:8
 q.pole(0,0,0,.904,.317,shell,M.AGGREGATE,.323,n,'end')
 q.pole(0,0,.861,.089,.342,0xd2c8b8,M.CONCRETE,.329,n,'end')
 q.pole(0,0,.949,.057,.278,dark,M.METAL,.277,n,'end')
 q.ball(0,1.045,0,.284,0xd7cebb,M.CONCRETE,.217,.287,n)
 for(let s of [1,-1]){
  const a=q.sub(0,s*.284,s>0?0:pi)
  a.disk(0,1.058,.009,.172,.092,0x383838,M.MATTE,n)
  a.box(0,1.061,-.025,.194,.132,.067,dark,M.METAL)
 }
}
function hoop(q,l){
 const r=.213,h=.612,n=l===2?9:5
 for(let s of [-1,1]){
  q.pole(s*r,0,.001,h,.028,dark,M.METAL,.028,6,false)
  q.pole(s*r,0,0,.021,.079,dark,M.METAL,.079,7,'end')
 }
 const pt=i=>[r*cos(pi*i/n),h+r*sin(pi*i/n),0]
 for(let i=0;i<n;i++)q.pipe(pt(i),pt(i+1),.029,dark,M.METAL,.029,5,false)
}
export function sidewalk(f,l,g){
 for(let x of [-86.308,-75.872]){
  const t=f.sub(x,-107.572,.019,.139)
  if(g)g.rect(t,0,0,.486,.068,.041)
  else if(l)hoop(t,l)
 }
 if(g){
  bollard(g,f,-91.865,z,.17)
  bollard(g,f,-92.822,z,.341)
  g.rect(f,-91.267,z,.524,.455,.025)
  g.rect(sedan,0,0,4.549,1.772,.092)
  return
 }
 cobraLight(lamp(f),l)
 pebble(f.sub(-92.822,z,pi,.139),l)
 dispenser(f.sub(-91.267,z,pi+.031,.139),l)
 if(!l)return
 const a=f.sub(-91.865,z,0,.139)
 a.box(0,2.686,.125,.334,.486,.037,0xdcddcf,M.METAL)
 sign(a,0,2.773,.148,.289,.199,'2 HR',0x347053,'Narrow',772)
 sign(a,0,2.621,.149,.277,.067,'PARKING',0x347053,'Narrow',691)
 for(let [x,v] of trees){
  for(let side of [-1,1]){
   f.box(x+.846*side,.151,v,.023,.016,1.035,0x907d69,M.METAL,31)
   f.box(x,.15,v+.514*side,1.681,.015,.026,0x716051,M.METAL,31)
  }
 }
 // Two access lids in the verge opposite the easel.
 for(let [x,solid] of [[-81.739,false],[-81.264,true]]){
  const p=f.sub(x,-107.536,-.004)
  p.flat(0,.142,0,.436,.676,0x95897e,M.METAL)
  p.flat(0,.143,0,.413,.657,0xb7ac99,M.CONCRETE)
  p.flat(0,.144,0,solid?.065:.241,solid?.078:.391,0x59534c,M.METAL)
  if(!solid)p.flat(0,.145,0,.173,.297,0x888277,M.METAL)
 }
 // Narrow seams in the red porch concrete. Keep the fastenings
 // above the terrace and leave the walking surface at a steady grade.
 for(let i=0;i<6;i++){
  f.flat(-91.812+1.659*i,.158,-110.418,.013,1.853,0x925443)
  f.flat(-80.819+1.476*i,.16,-110.985,.014,3.071,0x885742)
 }
}
