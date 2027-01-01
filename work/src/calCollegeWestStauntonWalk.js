// The passage beside the two storefronts shares their utility wall.
import {M,pi} from './palette.js'
import {ash,wall} from './calAshPlan.js'
import {lot,row,tarmac} from './calYaleLots.js'
import {cornerWalk} from './calCollegeWestWalk.js'
import {paint,specs} from './motors.js'
const box=0x434343,back=0x27292c,plate=0xd3cbbb
const parked=lot(row(-244.126,-227.596,0,0,pi-.002,[[0,12]],4.762,false))
const along=[[-234.814,-234.101,2,1],[-234.768,-239.886,8,10]]
const f0=ash(null)
cornerWalk.put(f0,[-255.386,-225.936,-255.463,-230.661,-238.396,-230.503,-238.414,-226.062],
 tarmac,0xc2b6a3,M.CONCRETE)
cornerWalk.put(f0,[-239.187,-226.028,-238.433,-226.039,-238.593,-212.841,-239.024,-212.483],
 .154,0xbbb4a5,M.CONCRETE)
export function stauntonCars(w){
 parked.add(w)
 for(let [u,v,k,c] of along){
  const p=f0.sub(u,v,pi/2-.008)
  w.lotCars.push([p.x,p.z,p.a,k,paint[c],0])
 }
}
// The silver car is plugged in on the driver's side of the service lane.
function charge(f,l){
 const q=f.sub(-241.814,-226.231,pi-.006)
 q.box(0,1.214,.071,.322,.445,.163,box,M.MATTE,29)
 q.box(0,1.276,.161,.279,.221,.056,back,M.MATTE,29)
 q.front(.011,1.327,.193,.103,.019,0x5ab291,M.GLOW)
 const pts=[[0,1.008,.121],[.018,.721,.152],[-.044,.507,.221],[-.096,.356,.324],
  [-.053,.312,.429],[.084,.382,.521],[.173,.587,.585],[.218,.842,.62]]
 for(let i=1;i<pts.length;i++)q.pipe(pts[i-1],pts[i],.023,back,M.MATTE,.024,l?6:4,false)
 q.pipe([.218,.842,.62],[.598,.862,.658],.061,back,M.MATTE,.044,7)
 if(l)q.pipe([0,1.454,.05],[0,2.719,.05],.021,plate,M.METAL,.019,6)
}
export function serviceCourt(f,l,g){
 if(g){
  for(let [u,v,k]of along){
   const [w,d]=specs[k]
   g.rect(f.sub(u,v,pi/2-.008),0,0,w-.115,d-.067,.067)
  }
  parked.block(g)
  wall(g,f,-241.745,-226.382,-241.687,-226.779,.041)
  wall(g,f,-255.106,-226.419,-255.11,-230.879,.066)
  return
 }
 f.box(-255.143,.998,-228.681,.163,2.109,4.831,0x958b77,M.STUCCO)
 f.box(-255.143,2.055,-228.673,.202,.123,4.867,plate,M.STONE)
 charge(f,l)
 if(l)for(let j=1;j<=6;j++){
  const q=f.sub(-255.472+2.551*j,-228.402)
  q.flat(0,.149,.038,.014,4.193,0x92877e,M.MATTE)
 }
}
