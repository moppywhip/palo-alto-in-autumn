// Rear lot and Oxford approach. The sidewalk ends at the drive
// re-entry, and the narrow strip of stalls follows the house fence.
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {ash,bollard,wall} from './calAshPlan.js'
import {bush} from './garden.js'
import {paint} from './motors.js'
import {span,square,ring} from './willowApproachCraft.js'
import {lot,row,tarmac,access,stripedLot,hedge} from './calYaleLots.js'
import {parkingPole} from './calYaleEastDetail.js'
import {cobraLight} from './calOxfordBeacons.js'
import {bin} from './calOxfordWesleyLane.js'
import {shopRow} from './calOxfordOdoriPlan.js'

const f=ash(null),streetCar=f.sub(-112.36,-298.594,.007)
const cars=lot(
 row(-95.471,-291.355,-.705,2.697,.252,[0],5.155),
 row(-96.678,-286.396,-.714,2.696,.252,[0,[0,14],0,[11,17],0]),
 row(-108.208,-273.952,0,-2.699,pi,[0,[8,0,true]],5.061,false),
 row(-102.097,-267.531,-2.53,-.683,1.831,[[6,8,true]],5.068,false))
const lamp=q=>q.sub(22.873,1.925,-pi/2,.145)
// The concrete runs all the way to the curb. The mailbox and light
// leave enough room to pass on the shop side of the tree wells.
const pavement=[-.868,-.942,31.771,-.995,32.071,2.542,-.243,2.52]
function frontage(g,q){
 const {x,z,u,v}=q.sub(15.25,.802)
 const lane=[-1,31.5].map(a=>{const p=q.sub(a,.802);return [p.x,p.z]})
 g.frontWalks??=[]
 g.frontWalks.push({x,z,u,v,lane,reach:3.7,loop:ring(q,pavement)})
}
const trees=[[5.344,1.876],[17.178,1.918],[28.898,1.948]]
const oxTrees=[[-117.464,-296.777],[-107.139,-296.603]]
const stalls=[-108.216,-294.77,-90.783,-294.779,-91.896,-292.662,
 -99.981,-262.331,-106.563,-262.762,-105.911,-263.698,-103.913,-271.496,
 -113.782,-271.288]
export function parked(w){
 cars.add(w)
 w.lotCars.push([streetCar.x,streetCar.z,streetCar.a,6,paint[1],0])
 const q=lamp(shopRow(f)).sub(-3.674,0)
 w.light?.add(q.x,q.z,10.292,.607)
}
export function streetSlabs(p,q){
 p.put(f,stalls,tarmac,0x76716b,M.ROAD)
 p.put(q,pavement,.145,0xc8c0b3,M.CONCRETE)
 p.put(f,[-121.155,-297.257,-104.43,-297.247,-104.43,-293.779,
  -121.151,-293.765],.142,0xc6beaf,M.CONCRETE)
 // The triangular infill begins at the head of the diagonal ramp.
 p.put(f,[-123.093,-295.281,-121.101,-296.125,-121.105,-293.668,
  -123.127,-293.617],.144,0xc2b9a8,M.CONCRETE)
 p.put(f,[-97.343,-297.195,-91.041,-297.179,-91.002,-294.701,
  -97.335,-294.698],.143,0xbfb5a5,M.CONCRETE)
 for(let t of [f,q])for(let [x,z] of t===f?oxTrees:trees)
  p.put(t,square(x,z,1.088,.868),.15,0x735743,M.SOIL)
 p.put(f,square(-110.496,-294.141,4.991,.611),.436,0x6c5441,M.SOIL)
 p.put(f,[-121.976,-263.721,-118.032,-263.65,-105.721,-263.643,-106.187,-262.294,
  -131.25,-262.262,-131.446,-263.48],.197,0x75533e,M.SOIL)
}
function notThrough(q,l){
 q.pole(0,0,.125,2.778,.042,0x92918b,M.METAL,.039,6)
 for(let [o,y,c] of [[.04,.534,0x353636],[.052,.512,0xd7ba59],[.061,.48,0x333632],[.068,.464,0xe5c355]]){
  const p=(x,y)=>q.p(x,2.59+y,o)
  q.b.quad(p(-y,0),p(0,-y),p(y,0),p(0,y),c,M.MATTE)
 }
 const a=q.sub(0,0,pi),p=(x,y)=>a.p(x,2.59+y,.012)
 q.b.quad(p(-.534,0),p(0,-.534),p(.534,0),p(0,.534),0x898b83,M.METAL)
 if(l)for(let [name,y,w] of [['NOT A',2.734,.383],['THROUGH',2.594,.58],['STREET',2.456,.442]])
  sign(q,0,y,.077,w,.121,name,0x2d2622,'Narrow',672)
}
function fence(q,l){
 q.box(0,1.004,0,q.len,1.876,.096,0x725644,M.VERTICAL_SIDING,31)
 q.box(0,1.972,0,q.len+.094,.087,.132,0x8a6245,M.PLANK)
 if(!l)return
 for(let i=-q.len/2;i<q.len/2;i+=2.345)q.box(i,1.018,0,.123,2.02,.142,0x5e402d,M.PLANK)
}
export function street(f,q,l,g){
 parkingPole(f,l,g,-97.121,-296.902,pi)
 parkingPole(f,l,g,-106.196,-296.669,pi)
 const t=span(f,-91.146,-294.758,-100.012,-261.778)
 const can=f.sub(-105.718,-272.06,-pi*.044)
 hedge(f,g,l,-129.236,-262.91,-107.007,-262.883,.867,1.025)
 if(g){
  frontage(g,q)
  g.rect(streetCar,0,0,4.521,1.766,.069)
  g.rect(t,0,0,t.len,.148,.049)
  g.rect(can,0,0,1.983,1.304,.065)
  cars.block(g)
  g.rect(f,-110.495,-294.135,5.024,.647,.023)
  bollard(g,f,-119.303,-296.749,.062)
  bollard(g,q,22.873,1.925,.216)
  wall(g,f,-100.122,-261.759,-105.826,-262.263,.372)
  return
 }
 cars.mark(f,l)
 bin(can,l)
 fence(t,l)
 fence(span(f,-100.012,-261.778,-105.841,-262.263),l)
 const c=lamp(q)
 cobraLight(c,l)
 c.box(0,2.446,.153,.361,.532,.066,0xf6eee1,M.METAL)
 notThrough(f.sub(-119.303,-296.749,pi/2+.064),l)
 f.box(-110.483,.267,-294.145,5.109,.321,.671,0xa37b63,M.BRICK,31)
 if(!l)return
 for(let [label,y]of [['NO',2.604],['PARKING',2.51],['ANY',2.413],['TIME',2.312]])
  sign(c,0,y,.194,.331,.099,label,0xb9342c,'Narrow',713)
 access(f.sub(-97.123,-291.698,.252))
 stripedLot(f.sub(-96.237,-288.972,.252),l,5.142,1.917)
 const r=rng(19643)
 for(let i=0;i<6;i++)bush(f,-112.549+i*.796,.403,-294.095,.279,.305,0x758042,r,1)
 for(let x=.843;x<=31.67;x+=1.75)q.flat(x,.148,1.301,.014,2.412,0x988e7c,M.MATTE)
 for(let x=-120.411;x<-104.431;x+=1.65)f.flat(x,.145,-295.48,.016,3.424,0xa19683,M.MATTE)
}
