// Surface court reached from Staunton Court. Paving meets the high
// edge of the depressed kerb. A separate strip runs past the arcades.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {bollard,wall} from './calAshPlan.js'
import {lot,row,hedge,access,tarmac} from './calYaleLots.js'
import {paint,specs} from './motors.js'
import {bush} from './garden.js'
import {span} from './willowApproachCraft.js'
import {shutter,service} from './calAshMasonry.js'
import {gray,bronze,base,white} from './calOxfordTerracePlan.js'
const cars=lot(
 row(-219.368,-254.211,2.782,-.138,-pi/2-.0494,[[6,2],0,[1,9],0,[11,12],[0,3]],5.044),
 row(-219.337,-241.393,2.787,.012,pi/2+.004,[[2,0],0,0,[0,17],0,[10,7]],5.133))
const parallel=[
 [-226.132,-283.813,pi/2-.007,6,0],[-226.132,-272.267,pi/2+.003,2,7],
 [-226.088,-263.411,pi/2+.013,9,3],[-226.183,-232.291,pi/2-.012,0,5],
 [-226.286,-222.538,pi/2+.007,1,11],
 [-192.215,-305.288,.006,9,6],[-184.467,-305.214,.011,3,2],
 [-176.268,-305.186,.004,6,0],[-170.271,-305.149,.003,0,7]]
const stems=[[ -224.592,-252.571],[-224.481,-289.955]]
const wood=0x584c46,metal=0x656565,grayPole=0x91928e,lipTan=0xbfa98c
export function addCars(w,f){
 cars.add(w)
 for(let [x,z,a,k,c]of parallel){
  const q=f.sub(x,z,a)
  w.lotCars.push([q.x,q.z,q.a,k,paint[c],0])
 }
 if(w.light)for(let [x,z]of stems){
  const q=f.sub(x-1.996,z+.019)
  w.light.add(q.x,q.z,7.181,.467)
 }
}
export function paving(p,f){
 p.put(f,[-223.491,-252.112,-222.461,-252.112,-222.496,-257.216,
  -205.319,-257.921,-194.593,-258.847,-198.352,-237.135,-222.418,-237.342,
  -222.506,-244.963,-223.49,-244.961],tarmac,0xbcb1a0,M.CONCRETE)
 p.put(f,[-223.057,-238.581,-212.619,-238.529,-212.632,-211.862,
  -195.621,-211.658,-189.81,-211.997,-193.43,-208.288,-222.514,-208.435,-223.394,-209.703],
  .152,0xcdc0af,M.CONCRETE)
 // Keep a strip of darker paving between the box hedges and colonnade.
 p.put(f,[-221.883,-236.579,-218.231,-236.507,-218.201,-211.534,-222.515,-211.533],.161,0x99816a,M.BRICKWALK)
 p.put(f,[-222.357,-301.922,-202.685,-301.965,-202.661,-276.183,-222.991,-278.735],
    .145,0xc0ad9a,M.CONCRETE)
 p.put(f,[-219.432,-294.547,-207.415,-294.493,-207.411,-282.938,-219.266,-282.784],.186,0x89705b,M.SOIL)
 p.put(f,[-222.138,-292.328,-220.427,-292.337,-220.44,-284.894,-222.238,-284.814],.188,0x735d44,M.SOIL)
}
function timberFrame(q,l,g,north){
 const w=16.967,a=2.538
 for(let z of [-2.118,2.066])for(let x of [-8.267,-2.767,2.775,8.257]){
  if(g){
   g.rect(q,x,z,.159,.168,.017)
   continue
  }
  q.box(x,1.543,z,.16,2.766,.172,wood,M.PLANK,15)
  if(l){
   q.box(x,.407,z,.219,.519,.239,gray,M.CONCRETE,31)
   for(let y of [2.616,2.934])q.box(x,y,z,.181,.084,.202,metal,M.METAL,47)
  }
 }
 if(g)return
 for(let z of [-2.115,2.061])q.box(0,2.909,z,w+.776,.234,.226,wood,M.PLANK)
 for(let i=0;i<=10;i++){
  const x=(i/10-.5)*w
  q.box(x,3.115,0,.108,.203,5.834,wood,M.PLANK)
  if(l){
   q.box(x,3.146,a+.465,.112,.153,.213,0x695a50,M.PLANK,31)
   for(let s of [-1,1])q.box(x+.072*s,3.046,-2.059,.033,.136,.272,metal,M.METAL)
  }
 }
 if(!l)return
 for(let x of [-5.789,0,5.589])q.box(x,2.784,north?.224:-.141,1.433,.099,.119,0xe6d7bd,M.GLOW)
}
function trough(f,l,g,x,z,X,Z,w,h){
 const q=span(f,x,z,X,Z),n=Math.ceil(q.len/1.779)
 if(g)return g.rect(q,0,0,q.len,w,.046)
 for(let i=0;i<n;i++){
  const t=q.sub(((i+.5)/n-.5)*q.len,0)
  t.box(0,.543,0,q.len/n-.031,.816,w,lipTan,M.CONCRETE,31)
  if(l){
   t.flat(0,.955,0,q.len/n-.147,w-.116,0x6e5137,M.SOIL)
   t.box(0,.952,0,q.len/n-.007,.036,w+.019,0xc0ae91,M.STONE,15)
  }
 }
 hedge(f,null,l,x,z,X,Z,w*.981,h,.944)
}
function lamps(f,l,g){
 for(let [x,z] of stems){
  if(g){bollard(g,f,x,z,.159);continue}
  const a=f.sub(x,z,pi/2)
  a.pole(0,0,.137,.233,.174,grayPole,M.METAL,.15,9)
  a.pole(0,0,.366,6.686,.107,grayPole,M.METAL,.071,8)
  a.pipe([0,6.984,0],[.024,7.299,1.745],.062,grayPole,M.METAL,.043,7)
  a.ball(.022,7.272,1.987,.226,metal,M.METAL,.129,.427,l?8:5)
  if(l){
   a.ball(.021,7.219,2.063,.192,0xffeac0,M.GLOW,.124,.301,7)
   a.pipe([0,6.806,0],[.013,7.178,1.009],.019,metal,M.METAL,.02,4,false)
  }
 }
}
function fence(f,l,g,x,z,X,Z){
 if(g){wall(g,f,x,z,X,Z,.11);return}
 const q=span(f,x,z,X,Z),n=Math.ceil(q.len/(l?.154:.527))
 q.box(0,.322,0,q.len,.458,.227,lipTan,M.CONCRETE,31)
 for(let y of [.616,1.473,1.598])q.box(0,y,0,q.len,.036,.056,base,M.METAL)
 for(let i=0;i<=n;i++){
  const w=i%14?.023:.05
  q.box((i/n-.5)*q.len,1.084,0,w,1.066,w,metal,M.METAL,15)
 }
}
function retreat(f,l,g){
 for(let a of [[-222.316,-279.289,-222.671,-301.098],[-222.702,-301.141,-203.088,-300.913],
 [-203.224,-301.039,-202.995,-278.58],[-202.985,-278.643,-206.488,-278.492]])fence(f,l,g,...a)
 if(g)return
 const shed=f.sub(-219.263,-296.936,.015)
 shed.box(0,1.629,0,3.359,2.986,3.063,0xcbbea2,M.STUCCO,31)
 shed.box(0,3.169,0,3.47,.119,3.17,0x897764,M.METAL)
 service(shed,l,0,1.555,bronze)
 if(l){
  shutter(shed.sub(-1.674,0,pi/2),l,0,2.562,.032,1.697,.335,metal)
  shed.box(1.529,.597,-1.833,.967,.933,.348,grayPole,M.METAL)
  for(let s of [-1,1])shed.pole(s*1.455,-1.487,.13,2.174,.069,bronze,M.METAL,.067,7,false)
 }
 const cabin=f.sub(-219.094,-281.056,.064)
 cabin.box(0,1.206,0,5.364,2.229,2.686,0xcdbfa8,M.STUCCO,15)
 cabin.box(0,2.391,0,5.516,.156,2.792,0x69655c,M.METAL)
 for(let x of [-1.257,1.252])service(cabin.sub(x,-1.368,pi),l,0,.059,0x657164,1.65,1.871)
 for(let [x,z,w]of [[-209.44,-292.519,3.061],[-209.362,-285.334,2.491],
   [-215.438,-286.062,3.42],[-215.761,-291.096,3.813]]){
  f.box(x,.488,z,w,.606,1.66,lipTan,M.CONCRETE,31)
  f.flat(x,.801,z,w-.088,1.517,0x684433,M.SOIL)
  for(let s of [-1,1])hedge(f,null,l,x-w*.46,z+s*.411,x+w*.406,z+s*.411,.879,s>0?1.06:.688,.81)
 }
 hedge(f,null,l,-221.731,-292.199,-221.576,-285.011,.947,.836)
 // High bare branches around the low beds are visible over the wall.
 const r=rng(863)
 for(let x of [-210.271,-214.462])for(let z of [-292.256,-285.836]){
  const t=f.sub(x,z)
  t.pole(0,0,.778,1.41,.052,0x765742,M.PLANK,.026,6,false)
  for(let k=0;k<5;k++){
   const a=t.sub(0,0,k*pi*.4)
   a.pipe([0,1.862,0],[.626,3.319,0],.023,0x6f543d,M.PLANK,.017,4,false)
   bush(a,.534,2.091,0,.581,1.633,tint(0x996632,r.b(.883,1.133)),r,l?1:0)
  }
 }
}
function curb(f,l,g){
 // Parallel spaces by the fenced beds, and the green short stay
 // fronting the display cases on Oxford.
 if(g){
  bollard(g,f,-173.671,-303.682,.068)
  bollard(g,f,-190.021,-303.534,.068)
  bollard(g,f,-221.868,-208.669,.157)
  return
 }
 for(let [x,z] of [[-173.671,-303.682],[-190.021,-303.534]]){
  const t=f.sub(x,z,pi)
  t.pole(0,0,.082,2.375,.027,grayPole,M.METAL,.027,6)
  t.box(0,2.229,.042,.344,.517,.041,white,M.METAL)
  if(l)for(let [y,s,h] of [[2.397,'15',.121],[2.277,'MINUTE',.054],[2.205,'PARKING',.055],[2.088,'8 AM TO 6 PM',.029]])
   sign(t,0,y,.069,.322,h,s,0x2c7556,'Narrow',674)
 }
 const band=span(f,-193.927,-304.039,-170.07,-303.907)
 band.flat(0,.145,0,band.len,.151,0x4d8058,M.MATTE)
 band.sub(0,-.088,pi).front(0,.085,0,band.len,.119,0x4a875e,M.MATTE)
 for(let [z,Z] of [[-257.618,-252.915],[-244.137,-239.562]]){
  const side=span(f,-224.916,z,-224.891,Z)
  side.flat(0,.147,0,side.len,.148,0xa24632,M.MATTE)
  if(l){
   side.front(0,.078,.08,side.len,.12,0xa44b3d)
   sign(side,0,.083,.084,2.321,.091,'NO PARKING     FIRE LANE',white,'Sans',645,4)
  }
 }
 const hydrant=f.sub(-221.868,-208.669)
 hydrant.pole(0,0,.117,.708,.143,0xd07930,M.METAL,.11,7)
 for(let y of [.192,.791])hydrant.pole(0,0,y,.074,.165,0xc36622,M.METAL,.169,8)
 hydrant.ball(0,.847,0,.151,0xdd8b3b,M.METAL,.104,.151,7)
 for(let i=0;i<3;i++){
  const q=hydrant.sub(0,0,pi*i/2)
  q.pipe([0,.576,.041],[0,.578,.216],.076,0xc77837,M.METAL,.082,7)
 }
}
export function rearYard(f,l,g){
 timberFrame(f.sub(-212.426,-254.579,-.0494),l,g,true)
 timberFrame(f.sub(-212.393,-241.313,.004),l,g,false)
 retreat(f,l,g)
 lamps(f,l,g)
 curb(f,l,g)
 for(let [x,z,X,Z,w,h] of [
  [-222.117,-237.832,-221.821,-229.136,.997,1.196],
  [-221.709,-227.327,-222.318,-211.447,1.027,1.176],
  [-222.05,-243.313,-222.101,-239.932,.872,.677],
  [-222.052,-256.441,-222.058,-253.173,.823,.478]])trough(f,l,g,x,z,X,Z,w,h)
 if(g){
  cars.block(g)
  for(let [x,z,a,k]of parallel){
   const [w,d]=specs[k]
   g.rect(f.sub(x,z,a),0,0,w-.108,d-.058,.067)
  }
  return
 }
 cars.mark(f,l)
 if(!l)return
 access(f.sub(-206.967,-241.279,pi/2))
 for(let i=0;i<6;i++){
  const q=f.sub(-212.837,-251.362+i*1.236,-.009)
  q.flat(0,tarmac+.004,0,19.227,.023,0x87776d,M.MATTE)
 }
 for(let x of [-221.902,-218.611,-214.573,-210.431,-206.091,-201.859])
   f.flat(x,tarmac+.006,-247.323,.026,13.997,0x857970,M.MATTE)
}
