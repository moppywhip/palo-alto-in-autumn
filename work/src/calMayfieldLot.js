// The parking ribbon off El Camino has one throat, a bowed turnout
// around a tree in the middle, and four accessible stalls at the plaza.
// Turf, road and planting islands are separate walkable surfaces.
import {M,pi,sin,cos,rng} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {lot,row,access,stripedLot,tarmac} from './calYaleLots.js'
import {addEdging} from './calMayfieldCurb.js'
import {sign} from './atlas.js'
import {tuft} from './garden.js'
import {southDrive,southPaving,southWalls,addSouth} from './calMayfieldSouth.js'
import {walk} from './calMayfieldPlan.js'
import {square} from './willowApproachCraft.js'

const c=0xb6afa3,stem=0x494944,brim=0x343a38,blue=0x2d5c89
const banks=[
 row(-225.351,233.564,.004,2.581,.001,[[8,10],[2,1],[3,0],0,[11,7]],5.302,false),
 row(-225.306,248.168,.004,2.632,.001,[0,[1,18,1],[4,5],[0,0],0,[2,4],[11,0,1],[10,6]],5.302,false),
 row(-225.29,270.878,.002,2.665,.001,[[3,15],[8,10],[6,1,1],[1,5]],5.302,false),
 row(-225.374,302.259,0,2.571,0,[[4,3,1],0,[10,6],[11,12]],5.279,false),
 row(-225.374,316.151,0,2.584,0,[[6,1],0,[1,4,1],0,[8,16],[0,4]],5.279,false),
 row(-225.374,334.022,0,2.63,0,[0,[8,14],[2,2],0,[3,10],0],5.279,false),
 row(-225.374,351.541,0,2.604,0,[[5,18],0,0,0,0],5.279,false),
 row(-237.891,316.221,-.009,2.574,pi,[[6,4],[2,2,1],0,[3,5],[10,12],[8,4]],5.413,false),
 row(-237.949,334.081,-.008,2.608,pi,[[1,7,1],0,[11,5],[9,6,1],0],5.413,false),
 row(-237.989,351.569,0,2.585,pi,[0,0,[0,11],0,0,[11,20]],5.413,false)
]
const fleet=lot(...banks)
const nearCourt=lot(row(-237.877,303.702,0,1,pi,[[2,14]],5.38,false))
const lamps=[[-239.304,226.686],[-240.53,241.123],[-240.41,259.37],[-240.16,277.82],
 [-220.864,287.271],[-243.476,316.673],[-244.014,338.495],[-245.016,357.311],[-222.307,317.19],[-221.762,343.42],
 [-237.719,382.763],[-339.452,384.489]]
const dividers=[
 [-225.351,245.662,1.164],[-225.322,269.004,.997],[-225.351,313.202,2.172],
 [-237.909,313.183,2.282],[-225.351,331.581,1.727],[-237.909,331.583,1.718],
 [-225.351,348.943,1.648],[-237.969,348.915,1.643]
]
const pavers=0xc9c1b1
const gatePath=[-216.479,220.078,-224.762,220.257,-228.653,220.937,-232.774,223.708,-235.051,226.741,
 -236.495,229.592,-236.603,241.42,-238.772,241.42,-238.706,228.773,-236.355,224.602,-232.971,221.436,
 -228.003,218.526,-224.763,218.08,-216.481,218.08]
const turn=[
 -222.391,280.189,-225.414,280.189,-225.699,280.594,-225.361,281.125,-224.033,282.798,
 -222.994,284.904,-222.556,287.011,-222.614,290.715,-223.284,292.885,-224.739,294.92,
 -225.922,295.883,-225.906,296.636,-222.391,296.636
]
const bow=[-240.905,278.349,-239.573,278.349,-238.709,280.682,-239.729,282.603,-240.29,285.369,
 -240.427,288.021,-240.182,290.83,-239.63,293.527,-238.772,295.731,-238.456,296.536,-240.905,296.536]
export function lotPaving(p){
 const f=ash(null)
 // One continuous road base. The gate path and the concrete ribbon
 // across the head of the accessible bays stand a little above it.
 p.put(f,[...southDrive,-222.635,231.406,-222.055,229.576,
  -220.874,227.904,-219.758,227.254,-216.484,227.051,-216.467,219.976,-226.75,219.966,
  -230.791,220.935,-234.836,223.897,-237.121,227.801,-238.766,234.803,-238.772,280.106,
  -240.904,280.919],tarmac,0x706d68,M.ROAD)
 southPaving(p,f)
 p.put(f,gatePath,walk,pavers)
 p.put(f,bow,walk+.006,pavers)
 p.put(f,turn,.211,0x778446,M.GRASS)
 p.put(f,[-296.605,280.995,-243.068,280.995,-243.068,212.718,-238.985,212.718,
   -238.985,224.315,-240.575,228.02,-240.575,278.756,-240.92,282.91,-240.92,292.73,
   -239.559,296.405,-239.559,296.587,-216.548,296.587,-216.548,298.719,
   -240.994,298.719,-240.994,365.196,-246.962,365.196,-246.962,303.187,
   -252.353,303.187,-252.353,300.61,-296.605,300.61],walk,pavers)
 for(const [x,z,w]of dividers)p.put(f,square(x,z,5.263,w),.219,0x8b7c59,M.SOIL)
}
function lamp(q,l){
 q.pole(0,0,.101,.34,.287,0xb9b5a4,M.CONCRETE,.281,10)
 q.pole(0,0,.422,.21,.137,stem,M.METAL,.116,10)
 q.pole(0,0,.621,3.821,.082,stem,M.METAL,.059,8)
 q.pole(0,0,4.402,.108,.341,brim,M.METAL,.327,14)
 q.pole(0,0,4.51,.194,.327,stem,M.METAL,.096,14,'end')
 q.pole(0,0,4.686,.096,.101,brim,M.METAL,.078,9)
 q.ball(0,4.338,0,.238,0xf7edd1,M.GLOW,.117,.236,l?10:6)
 if(!l)return
 for(let s of [-1,1])q.pipe([s*.026,3.975,0],[s*.207,4.421,0],.019,stem,M.METAL)
 for(let y of [.614,3.963,4.081])q.pole(0,0,y,.038,y<1?.125:.093,brim,M.METAL)
}
function baySigns(f,l,g){
 for(const z of [299.866,303.702,306.783,311.354]){
  const q=f.sub(-240.794,z,-pi/2)
  if(g){bollard(g,q,0,0,.061);continue}
  q.pole(0,0,.137,2.235,.039,0x7f847d,M.METAL,.039,7)
  q.box(0,2.169,0,.38,.532,.053,0xe5e6d8,M.METAL)
  q.front(0,2.169,.031,.352,.499,blue,M.MATTE)
  if(!l)continue
  q.ball(-.032,2.317,.038,.026,0xeae9d9,M.MATTE,.026,.008,7)
  for(let i=0;i<10;i++){
   const a=pi*(.23+i*.144),b=a+pi*.144
   q.pipe([-.025+.071*cos(a),2.187+.071*sin(a),.04],[-.025+.071*cos(b),2.187+.071*sin(b),.04],.01,0xe9e6d7,M.MATTE,.01,4,false)
  }
  q.front(-.02,2.238,.046,.024,.088,0xf1eddf,M.MATTE)
  q.front(.02,2.202,.047,.079,.021,0xf1eddf,M.MATTE)
  sign(q,0,2.056,.038,.311,.067,'PARKING',0xfffbf0,'Helvetica',660)
  sign(q,0,1.986,.038,.226,.054,'ONLY',0xfffbf0,'Helvetica',660)
 }
}
function markings(b,i,l){
 const f=ash(b),bank=banks[i]
 lot(bank).mark(f,l)
}
const reserved=[299.866,303.702,306.783,311.354]
function accessPaint(b,_,l){
 const f=ash(b)
 if(l){
  for(const v of reserved)access(f.sub(-236.195,v,pi))
  for(const z of [301.801,309.093])stripedLot(f.sub(-237.896,z,pi),l,5.518,1.536)
  for(const z of [298.734,305.216,312.402])f.flat(-237.86,tarmac+.005,z,5.41,.085,0xe3dfc7,M.WHITELINE)
 }
 baySigns(f,l,null)
}
function planted(b,[x,z,d],l){
 const f=ash(b).sub(x,z)
 for(const s of [-1,1])f.box(0,.204,s*(d*.5-.041),5.209,.123,.095,c,M.CONCRETE,31)
 if(!l)return
 const r=rng(Math.round(z*4267+x*273))
 for(let i=0;i<12;i++){
  const u=r.b(-2.262,2.262),v=r.b(-d*.258,d*.258)
  tuft(f,u,.204,v,r.b(.289,.397),r.b(.328,.55),r.pick([0xb88845,0xbdaa5c,0x849650]),r)
 }
}
function lotLamp(b,[x,z],l){lamp(ash(b).sub(x,z),l)}
export function lotWalls(g,f){
 fleet.block(g);nearCourt.block(g);southWalls(g)
 baySigns(f,0,g)
 for(const [x,z] of lamps)bollard(g,f,x,z,.286)
}
export function addLot(w,insert){
 const f=ash(null)
 addEdging(insert)
 fleet.add(w);nearCourt.add(w);addSouth(w,insert)
 for(const [i,bank] of banks.entries()){
  const q=f.sub(bank.x,bank.z+bank.park.length*bank.dz/2)
  insert(q.x,q.z,markings,i,bank.park.length*bank.dz/2+3.4)
 }
 const q=f.sub(-237.754,305.157)
 insert(q.x,q.z,accessPaint,null,8.302)
 for(const group of dividers){
  const a=f.sub(group[0],group[1])
  insert(a.x,a.z,planted,group,3.052)
 }
 for(const p of lamps){
  const a=f.sub(...p)
  insert(a.x,a.z,lotLamp,p,.541)
  w.light.add(a.x,a.z,4.364,.348)
 }
}
