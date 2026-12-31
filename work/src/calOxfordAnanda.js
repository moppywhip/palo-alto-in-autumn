import {collegeLights} from './calOxfordBeacons.js'
// Ananda Sangha. Approach, accessible ramp, double-height nave, arcade
// and the small arched bays to the left of Temple parking on El Camino.
import {pi,M,rng} from './palette.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'
import {square,span} from './willowApproachCraft.js'
import {ash,wall,bollard,solids,apron,site} from './calAshPlan.js'
import {lot,row,access,stripedLot,tarmac} from './calYaleLots.js'
import {ananda,limestone} from './calOxfordAnandaBells.js'
import {church,porchOpenings} from './calOxfordAnandaChurch.js'
import {doorSteps,paveSteps} from './calOxfordAnandaLanding.js'
import {garden,polePosition} from './calOxfordAnandaGarden.js'

const p=apron(),f=ash(null),q=ananda(f)
const walking=0xc8b9a1,bark=0x826345
p.put(q,[-10.223,.329,.527,.394,.464,4.43,-10.104,4.233],.153,walking,M.AGGREGATE)
paveSteps(p)
// The hand-set stones along the garden edge part at the second arch.
p.put(q,[4.601,-2.147,22.431,-2.147,22.431,.336,10.485,.336,10.527,4.619,
 8.409,4.581,8.393,.336,4.601,.336],.165,0xb79777,M.AGGREGATE)
p.put(q,[.29,-.013,4.667,-.018,5.232,.576,4.44,2.364,.309,2.996],.213,bark,M.SOIL)
p.put(q,[4.542,.246,8.334,.246,8.334,3.952,5.137,3.862],.181,bark,M.SOIL)
p.put(q,[10.491,.271,22.305,.263,22.408,-2.37,25.989,-1.776,27.745,3.318,26.034,4.081,
 22.623,4.212,10.576,4.027],.189,bark,M.SOIL)
p.put(q,[-12.835,-.166,-11.161,-.181,-9.669,.395,-9.629,2.656,-12.529,2.51],.204,bark,M.SOIL)
// Outside the east drive, local ground has a grass verge. Along the
// shop frontage this is continuous paving up to the road.
p.put(q,[-31.198,5.099,-24.585,5.127,-24.621,6.351,-31.19,6.273],.142,0xc2bbae,M.CONCRETE)
p.put(q,[-18.408,5.121,-10.088,5.256,-10.079,6.508,-18.411,6.413],.144,0xbeb5ac,M.CONCRETE)

const lotEdge=[-131.609,-262.375,-106.534,-262.502,-105.297,-257.921,
 -101.221,-256.983,-101.309,-251.476,-102.001,-248.607,-103.47,-246.943,
 -108.741,-239.673,-110.868,-240.213,-132.117,-245.608,-131.805,-249.682,
 -134.624,-250.831,-133.156,-256.166]
p.put(f,lotEdge,tarmac,0x62605d,M.ROAD)
p.put(q,[-20.477,3.769,-18.982,.032,-12.94,-.106,-12.926,2.573,-10.014,2.688,
 -10.031,3.966,-18.319,3.894],.149,0xbdb59f,M.AGGREGATE)
p.put(q,[-20.007,-21.174,-18.69,-20.69,-14.447,-26.381,-14.242,-32.881,-18.15,-33.032,
 -18.382,-24.287],.156,0xbcae99,M.CONCRETE)
p.put(q,[-18.228,-32.704,-18.115,-36.781,4.866,-36.891,5.885,-33.038],.158,walking,M.CONCRETE)
p.put(q,square(-16.157,2.478,4.97,1.951),.222,bark,M.SOIL)
const vehicles=lot(
 row(-129.072,-259.515,2.583,-.003,-1.358,[[10,1],0,[3,11],[2,19],[7,4,true],[8,1],0,[11,8],[9,3]],5.032),
 row(-124.832,-246.476,2.603,.661,1.81942524,[[9,10],[6,0],0,[2,14],[1,16],0],5.165),
 row(-103.081,-252.272,-.709,2.795,.24863,[[11,1],[0,18]],5.114),
 row(-129.788,-247.662,2.58,.655,1.81942524,[0],5.054)
)
function parking(f,l,g){
 const a=ananda(f)
 if(g){
  vehicles.block(g)
  wall(g,a,-18.7,3.34,-13.803,3.34,.202)
  wall(g,a,-18.14,1.742,-13.898,1.752,.287)
  wall(g,a,-14.02,-3.973,-14.137,-20.492,.427)
  return
 }
 vehicles.mark(f,l)
 if(l){
  access(a.sub(-16.734,-1.039))
  stripedLot(a.sub(-16.722,-3.619),l,5.091,1.95)
  a.box(-13.671,1.373,-1.632,.053,2.548,.061,0x797567,M.METAL)
  const v=a.sub(-13.683,-1.633,pi/2)
  v.box(0,2.315,.04,.361,.566,.05,0xf0eee2,M.METAL)
  v.front(0,2.399,.072,.316,.318,0x235d97)
  sign(v,0,2.158,.077,.293,.063,'PARKING',0x235d97,'Narrow',721)
 }
 const r=rng(23146)
 for(let x=-18.472;x<-13.582;x+=.776)bush(a,x,.192,2.476,.821,.91,0x697333,r,1)
 for(let z=-5.075;z>-20.487;z-=2.127)bush(a,-13.625,.131,z,.947,1.961,0x4f6838,r,1)
 const post=a.sub(-15.352,2.632,-.418)
 for(const x of [-.786,.786])post.box(x,1.055,0,.112,2.011,.093,0x6b4b38,M.PLANK)
 post.box(0,1.539,0,1.967,.902,.233,0x744733,M.PLANK)
 post.box(0,2.012,0,2.085,.116,.326,0x916047,M.PLANK)
 if(l){
  post.front(0,1.54,.128,1.783,.751,0xebe1ca,M.MATTE)
  sign(post,0,1.694,.139,1.223,.197,'ANANDA',0x60402f,'Serif',636)
  sign(post,0,1.359,.141,1.293,.129,'TEMPLE PARKING',0x4d4934,'Sans',613)
 }
}
export const anandaChurch=site(44431,(f,l)=>{
 const a=ananda(f)
 church(a,l)
 doorSteps(f,l)
 garden(a,l)
 parking(f,l)
},(f,g)=>{
 const a=ananda(f)
 solids(g,a,[[-11.194,0,-26.753,.421],[-12.791,1.366,-25.85,-.123],
  [-14.226,5.089,-32.652,-25.855],[.579,5.089,-25.875,-21.584],
  [.107,4.801,-10.037,-.073],[4.4,22.392,-10.984,-2.082],
  [15.925,21.978,-13.238,-10.973],[19.983,22.399,-2.09,.002],
  [4.561,7.391,-.427,0]])
 for(let x of porchOpenings.slice(0,-1))g.rect(a,x+1.5735,-.211,.945,.434,.053)
 wall(g,a,-7.255,.752,-3.927,.752,.057)
 doorSteps(f,0,g)
 garden(a,0,g)
 parking(f,0,g)
},p)
anandaChurch.extra=(w,insert)=>{
 collegeLights(w,insert)
 vehicles.add(w)
 const a=q.sub(...polePosition).sub(0,2.972)
 w.light?.add(a.x,a.z,10.106,.594)
}
