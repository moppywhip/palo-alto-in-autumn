// On Yale the curb boxes sit over a narrow grass strip between
// a former drive and a side garden entrance. The drop bends toward the mast at
// College, with the service cables on both sides of the communications run.
import {M,pi} from './palette.js'
import {bollard,ash} from './calAshPlan.js'
import {light,span} from './calCollegeWestLines.js'
import {timed} from './calOxfordNorthGardens.js'
import {sign} from './atlas.js'
import {paint,specs} from './motors.js'
import {hydrant} from './hydrant.js'
const iron=0x4a4b44,bark=0x855633,amber=0xe1ad3b,linen=0xece7d8,steel=0x9c9789
const power=[
 [-311.16,-279.285,12.146],
 [-311.256,-258.481,12.481],
 [-308.578,-208.177,12.491]
]
const redSUV=ash(null).sub(-312.806,-267.119,-pi/2+.009)
export function yaleCar(w){w.lotCars.push([redSUV.x,redSUV.z,redSUV.a,8,paint[18],0])}
export function oxfordStop(f,l,g){
 const h=f.sub(-311.127,-299.833,pi/2-.13,.116)
 const n=f.sub(-311.216,-300.841,pi+.035)
 timed(f,l,g,-306.959,-304.06,pi-.154)
 if(g){
  bollard(g,n,0,0,.044)
  bollard(g,h,0,0,.218)
  return
 }
 hydrant(h,l,0)
 // Small yellow warning facing the Oxford crossing.
 const panel=(r,z,c,s=1)=>{
  const at=(x,y)=>n.p(x*s,2.71+y,z)
  n.b.quad(at(0,-r),at(r,0),at(0,r),at(-r,0),c,M.METAL)
 }
 n.pole(0,0,.115,2.963,.039,steel,M.METAL,.033,8)
 panel(.518,.041,steel,-1)
 panel(.523,.059,0xe6ab25)
 if(l){
  panel(.501,.062,0x2c2c28)
  panel(.482,.065,0xf5bb24)
  for(let [t,y,w]of [['NO',2.8,.243],['OUTLET',2.643,.612]])
   sign(n,0,y,.071,w,.127,t,0x26231c,'Narrow',690)
  for(let y of [2.343,3.071])n.disk(0,y,.077,.013,.013,steel,M.METAL,7)
 }
}
function pole(a,l,h,j){
 a.pole(0,0,.078,h-.043,.151,bark,M.BARK,.121,l===2?11:7)
 a.box(0,h-.217,0,.18,.168,1.759,bark,M.PLANK)
 if(!j)light(a,l,8.728)
 if(!l)return
 for(let z of [-.681,0,.681]){
  a.pole(0,z,h-.166,.237,.054,steel,M.GLAZE,.081,8)
  if(z)a.pipe([0,h-1.259,.123],[0,h-.243,z],.022,steel,M.METAL,.022,6)
 }
 for(let y of [1.167,1.417,1.794,2.924,5.612,6.239,7.28])
  a.pole(0,0,y,.048,.161,y<2?amber:iron,M.METAL,.164,l===2?10:7,false)
 const t=a.sub(0,.208,0,j?5.335:2.347)
 t.box(0,0,.027,j?.361:.67,.819,.208,0xbbbbbb,M.METAL)
 t.box(-.007,.014,.15,j?.351:.623,.768,.052,linen,M.METAL)
 t.box(.128,-.148,.191,.042,.086,.032,iron,M.METAL)
 t.box(0,.393,.031,j?.394:.689,.071,.336,0xd8d8cb,M.METAL)
 a.pole(.136,0,.104,j?6.394:2.166,.021,steel,M.METAL,.022,7)
 for(let y of [6.247,7.193]){
  a.box(0,y,.11,.541,.121,.157,iron,M.METAL)
  a.pipe([-.251,y+.089,.125],[.208,y+.089,.125],.057,0x333336,M.MATTE,.064,8)
 }
 a.pipe([0,6.118,.106],[0,7.078,.142],.026,0x272724,M.MATTE,.027,6)
}
function run(f,l,j){
 const [x,z,h]=power[j],[X,Z,H]=power[j+1]
 const t=f.sub(x,z,pi/2)
 pole(t,l,h,j)
 const y=7.274
 span(f,l,x-.135,z,y,X-.07,Z,y-.089,.03,.421)
 span(f,l,x-.061,z,6.289,X-.073,Z,6.346,.026,.31)
 if(l){
  span(f,l,x+.089,z,7.379,X+.116,Z,7.357,.015,.337)
  for(let n=-1;n<=1;n++){
   const r=j?0:-n*.681,v=j?n*.632:0
   span(f,l,x-n*.681,z,h,X+r,Z+v,H,.013,j?.842:.382)
  }
  const u=j?-299.785:-303.547,v=j?-257.214:-274.527,Y=j?6.22:3.231
  span(f,l,x,z,7.062,u,v,Y,.014,.358)
  f.pole(u,v,Y-.383,.443,.021,steel,M.METAL,.022,6)
 }
}
export function yaleEdge(f,l,g){
 timed(f,l,g,-311.22,-281.476,.139)
 timed(f,l,g,-311.172,-256.292,pi-.089)
 const [w,d]=specs[8]
 if(g){
  for(let [u,v]of power.slice(0,2))bollard(g,f,u,v,.161)
  g.rect(redSUV,0,0,w-.1,d-.055,.067)
  return
 }
 run(f,l,0)
 run(f,l,1)
 // Round manhole lid beside the short length of faded red.
 const u=f.sub(-312.44,-280.024,pi/2),r=f.sub(-311.575,-279.906,pi/2+.0013)
 r.flat(0,.145,.031,2.464,.138,0xb96155,M.MATTE)
 r.front(0,.076,.029,2.466,.126,0xa75547,M.MATTE)
 u.pole(0,0,-.037,.044,.365,0x6f6c60,M.ROAD,.365,l?18:8)
 u.pole(0,0,-.024,.034,.313,0x575850,M.IRON,.313,l?18:8)
 if(l)for(let i=-2;i<=2;i++)u.flat(.111*i,.014,0,.008,.568-.077*Math.abs(i),steel,M.IRON)
}
