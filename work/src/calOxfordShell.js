// 2200 El Camino Real, College approach, tank lids and service court.
import {M,pi} from './palette.js'
import {paint,specs} from './motors.js'
import {sign} from './atlas.js'
import {site,ash,apron} from './calAshPlan.js'
import {span,square} from './willowApproachCraft.js'
import {tarmac,row,lot,lip,stripedLot,access} from './calYaleLots.js'
import {parkingPole} from './calYaleEastDetail.js'
import {garage,shop} from './calOxfordShellShop.js'
import {pumps} from './calOxfordShellCanopy.js'
import {pylon,news} from './calOxfordShellSign.js'

const metal=M.METAL,white=0xecece2,grey=0x858785,iron=0x545956,rail=0xb5b9b3
const pad=apron(),world=ash(null)
const concrete=[-219.211,-190.86,-189.622,-190.882,-189.278,-189.72,-189.076,-188.213,-189.441,-186.465,
 -201.566,-140.43,-223.692,-140.569,-231.589,-145.234]
pad.put(world,concrete,tarmac,0xaca39b,M.CONCRETE)
// The apron from the rear drive ends square against the pump pad.
pad.put(world,[-218.612,-163.616,-197.075,-158.303,-201.811,-140.441,-223.668,-140.589],
 .148,0x817d79,M.ROAD)
pad.put(shop(world),square(12.872,-4.618,25.71,9.548),.149,0x6a6965,M.ROAD)
pad.put(pumps(world),square(-.828,.649,17.536,12.682),.15,0xbfb6ac,M.CONCRETE)
pad.put(world,[-221.841,-140.601,-239.625,-140.653,-239.706,-146.671,-231.358,-147.623],
 .145,0x8f8c7e,M.ROAD)
const southern=row(-215.492,-143.937,2.719,.008,pi*.54,
 [[2,0,1],[11,17],[4,19],[1,9],[6,4,1]],5.389,false)
const north=row(-217.513,-187.219,2.699,.006,-pi*.503,[[9,1],0,[1,5,1],[4,0]],5.578)
const southLot=lot(southern,north)
const waiting=[
 // The pickup outside the third bay sits parallel to the rack inside.
 [shop(world).sub(12.96,3.272,-pi/2),7,17],
 [shop(world).sub(13.143,-3.019,pi/2),0,4],
 [shop(world).sub(5.054,-2.747,pi/2),4,5],
 [pumps(world).sub(2.297,-1.838,-pi/2),2,0],
 [pumps(world).sub(-6.949,1.53,pi/2),8,7],
 [world.sub(-211.629,-173.877,-1.372),1,18]
]
function parked(w){
 southLot.add(w)
 for(const [q,i,k] of waiting)w.lotCars.push([q.x,q.z,q.a,i,paint[k],tarmac])
}
function steelCage(f,l,g){
 // The vents within the louvred enclosure are visible from College.
 const p=f.sub(-205.281,-188.292)
 if(g)return g.rect(p,0,0,2.173,2.686,.035)
 p.box(0,1.035,0,2.114,1.817,2.598,0x958b78,M.VERTICAL_SIDING,31)
 for(let s of [-1,1]){
  for(let t of [-1,1])p.box(1.035*s,1.355,1.276*t,.109,2.443,.118,0x807662,metal)
  for(let k of [0,1]){
   const v=k?p.sub(1.044*s,0,-pi*s*.5):p.sub(0,1.288*s,s===1?0:pi)
   v.box(0,2.537,0,k?2.599:2.212,.113,k?.103:.107,0x8b816f,metal)
   if(l)for(let i=-5;i<=5;i++){
    const x=i*(k?.207:.174)
    v.box(x,2.167,0,.082,.783,.049,0x857d6d,metal,15)
   }
  }
 }
 for(let i=0;i<4;i++){
  const u=i*.248-.367,d=.127*(i%2)
  p.pole(u,d,1.814,1.915+i*.081,.069,rail,metal,.067,7,false)
  p.pole(u,d,3.709+i*.081,.071,.094,iron,metal,.094,7)
 }
 p.box(0,3.19,0,.911,.052,.566,iron,metal)
}
function dryGoods(f,l,g){
 const q=f.sub(-221.258,-177.596,-1.307)
 if(g)return g.rect(q,0,0,3.392,.858,.06)
 q.box(0,1.244,.005,3.335,2.251,.831,0xc7c2b8,M.VERTICAL_SIDING,31)
 q.box(0,2.342,-.083,3.467,.159,1.022,0x6b6f69,metal)
 q.box(-.652,1.576,.459,.331,.723,.209,rail,metal)
 q.box(.421,1.09,.576,.67,1.168,.333,iron,metal)
 q.box(.408,1.484,.786,.455,.255,.142,white,metal)
 if(!l)return
 q.box(.416,1.488,.869,.32,.16,.043,iron,M.GLASS)
 q.box(.401,1.969,.446,.742,.369,.073,0x315d92,metal)
 sign(q,.394,1.968,.491,.611,.193,'AIR',white,'Sans',743)
 for(let k=0;k<3;k++){
  const h=.694-.032*k,z=.723+k*.041
  let v=[.688,h+.337,z]
  for(let i=1;i<=9;i++){
   const x=i*2*pi/9,a=[.688+.272*Math.sin(x),h+.337*Math.cos(x),z]
   q.pipe(v,a,.021,0x292a28,M.MATTE,.021,5,false)
   v=a
  }
 }
}
function fence(f,l,g){
 const pieces=[[-219.321,-190.481,-231.462,-145.198],[-231.488,-145.201,-236.892,-143.476],
  [-236.892,-143.476,-238.866,-140.72]]
 for(const [x,z,X,Z]of pieces){
  const b=span(f,x,z,X,Z)
  if(g)g.rect(b,0,0,b.len,.139,.059)
  else{
   const n=Math.ceil(b.len/2.714)
   b.box(0,1.082,0,b.len,1.949,.109,0x8f7962,M.VERTICAL_SIDING,31)
   b.box(0,2.066,0,b.len+.138,.091,.164,0x685745,M.PLANK)
   if(l)for(let i=0;i<n;i++)
    b.box((i/n-.5)*b.len,1.123,0,.148,2.082,.162,0x78634d,M.PLANK,31)
  }
 }
}
function plumbing(f,l){
 // Circular flush covers finish level with the lighter pump pad.
 for(let [x,z,s,r,c]of [[-205.713,-180.497,.158,.347,grey],[-204.008,-180.064,.159,.489,0xbbb397],
  [-201.603,-179.698,.157,.374,grey],[-199.503,-179.072,.157,.447,0xb2ac99],[-198.241,-178.722,.155,.21,iron],
  [-206.392,-176.247,.156,.364,grey]]){
  f.pole(x,z,.144,s-.144,r,iron,metal,r,14,'end')
  f.pole(x,z,s-.004,.008,r-.036,c,metal,r-.036,14,'end')
  if(l===2)for(let i=-1;i<=1;i++)f.flat(x+i*r*.473,s+.006,z,r*.244,r*.116,white,M.MATTE)
 }
}
function court(f,l,g){
 garage(f,l,g)
 news(f,l,g)
 pylon(f,l,g)
 steelCage(f,l,g)
 dryGoods(f,l,g)
 fence(f,l,g)
 parkingPole(f,l,g,-193.327,-171.26,-1.346)
 parkingPole(f,l,g,-199.736,-146.804,-1.338)
 lip(f,g,l,-217.442,-140.904,-202.213,-140.903,.144,.081)
 if(g){
  southLot.block(g)
  for(let [q,i] of waiting){
   const [w,d]=specs[i]
   g.rect(q,0,0,w-.144,d-.076,.091)
  }
 }else if(l){
  southLot.mark(f,l)
  plumbing(f,l)
  const q=shop(f)
  access(q.sub(30.021,-4.394,0))
  stripedLot(q.sub(30.003,-2.293,0),l,5.189,1.298)
 }
}
export const shell={...site(44605,court,(f,g)=>court(f,0,g),pad),extra:parked}
