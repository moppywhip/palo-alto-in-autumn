// Pre-redevelopment Castilleja. City records split the two early
// shingled buildings and combine the gym and arts wings into one parcel.
// Keep the covered walks, sunken courts and turf on the same walking map.
import {clearUnderstory} from './sitePlants.js'
import {gunnCenter,gunnWalls,gunnFloor,theatre,theatreWalls} from './castillejaCraft.js'
import {rhoades,rhoadesWalls} from './castillejaRhoades.js'
import {campusCenter,centerWalls} from './castillejaCenter.js'
import {lonergan,lonerganWalls} from './castillejaLonergan.js'
import {circleWalk,circleWalls,circleFloor,palms} from './castillejaCircle.js'
import {courtCuts,courts,courtWalls,courtFloor} from './castillejaCourts.js'
import {poolDeck,poolWalls,poolFloor} from './castillejaPool.js'

import {emerson1235,lockeyHouse,northWalls,lockeyWalls,houseFloor} from './castillejaHouses.js'
import {emersonLots,serviceWalls,serviceSurvey,serviceFloor,emersonCars,cycleParking,rackRows} from './castillejaService.js'
import {spiekerField,fieldWalls,fieldFloor} from './castillejaField.js'
import {driveFloor,driveSurvey,bryantDrive,driveWalls,visiting} from './castillejaDrive.js'

const bound=[9.72,1045.81,161.94,1255.83]
const roof={50490:7.049,50500:7.765,50895:9.607,50896:12.315,50899:9.488,59367:10.271,59341:11.163}
export const onCastilleja=(x,z)=>x>=bound[0]&&x<=bound[2]&&z<=bound[3]&&
 z>=1019.57+.625*x&&(x>41.95||z>1069.36)
const moves=[
 [121.5,1160.5,124.506,1160.754],[129.5,1206.5,130.382,1204.337],
 [54,1181,57.738,1185.617],[70.25,1175.25,69.719,1175.22],
 [19.25,1190.25,20.383,1191.57],[28.75,1189.75,28.729,1191.625],
 [95.33,1224.99,95.33,1224.251]
]
const patioTrees=[[66.5,1205],[67.25,1213.75],[71.25,1212.75],[71,1221.5],[75.75,1217.75]]
function trees(d){
 const added=new Set()
 const palm=([x,z,h,r])=>[x,z,7,h,r,.485,3,0,[7,0,0,0,0,0,0],'Phoenix canariensis']
 for(const tree of d.t){
  const [x,z]=tree
  if(!onCastilleja(x,z))continue
  const moved=moves.find(([a,b])=>x===a&&z===b)
  if(moved){tree[0]=moved[2];tree[1]=moved[3]}
  const n=patioTrees.findIndex(([a,b])=>x===a&&z===b)
  if(n>=0){
   tree.splice(0,tree.length,...palm(palms[n]))
   added.add(n)
  }
 }
 for(let i=0;i<palms.length;i++)if(!added.has(i))d.t.push(palm(palms[i]))
}
function prepare(d,p){
 p[1]=p[0]===50490||p[0]===50500?0:3;p[2]=roof[p[0]];p[3]=0
 p[9]=p[10]=p[11]=null
 if(p[0]!==50899)return
 clearUnderstory(d,onCastilleja)
 trees(d)
 courtCuts(d)
 driveSurvey(d)
 serviceSurvey(d)
}
function grade(x,z){
 return gunnFloor(x,z)??courtFloor(x,z)??poolFloor(x,z)??circleFloor(x,z)??driveFloor(x,z)??fieldFloor(x,z)??serviceFloor(x,z)??houseFloor(x,z)
}
function walls(g){
 lonerganWalls(g)
 circleWalls(g)
 courtWalls(g)
 poolWalls(g)
 driveWalls(g)
 fieldWalls(g)
 serviceWalls(g)
}
function extra(w,add){
 add(79.628,1188.278,circleWalk,null,83.241)
 add(92.412,1196.387,courts,null,48.861)
 add(50.621,1217.707,poolDeck,null,25.762)
 add(105.636,1178.191,bryantDrive,null,96.78)
 add(93.05,1093.193,spiekerField,null,72.29)
 add(29.726,1189.987,emersonLots,null,69.562)
 for(const row of rackRows)add(row[0],row[1]+(row[2]-1)*.474,cycleParking,row,5.57)
 w.lotCars.push(...visiting,...emersonCars)
}
export const castilleja=[
 {id:50899,prepare,draw:lonergan,walls,grade,extent:bound,extra},
 {id:50490,prepare,draw:emerson1235,walls:northWalls},
 {id:50500,prepare,draw:lockeyHouse,walls:lockeyWalls},
 {id:50895,prepare,draw:rhoades,walls:rhoadesWalls},
 {id:50896,prepare,draw:campusCenter,walls:centerWalls},
 {id:59367,prepare,draw:gunnCenter,walls:gunnWalls},
 {id:59341,prepare,draw:theatre,walls:theatreWalls}
]
