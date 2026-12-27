// 27 University Avenue, at the depot end of the circle.
import {terraceWork,terraceWalls} from './macArthurTerrace.js'
import {diningWork,diningGuests,diningWalls} from './macArthurSupper.js'
import {laneSurvey,laneGrounds,stationHeight} from './macArthurDrive.js'
import {lotSurvey,lotGrounds,lotWalls} from './macArthurLot.js'
import {gardenGrounds,gardenSurvey} from './macArthurGarden.js'
import {memorialGrounds} from './macArthurMemorial.js'
import {terraceTrees} from './macArthurTrees.js'
import {barWork,barPeople,barWalls} from './macArthurBar.js'
import {hallWork,hallWalls} from './macArthurHall.js'
import {house,houseHeight,houseWalls} from './macArthurPlan.js'
import {wings} from './macArthurWings.js'
import {roofs} from './macArthurRoof.js'
import {porchWork} from './macArthurPorch.js'
export function macArthur(b,record,l){
 const q=house(b)
 wings(q,l)
 roofs(q,l)
 porchWork(q,l)
 hallWork(q,l)
 barWork(q,l)
 diningWork(q,l)
 terraceWork(q,l)
}
export function macHeight(x,z){
 if(z> -28||z< -144||x< -322||x> -232.912)return null
 return x< -264?houseHeight(x,z):stationHeight(x,z)
}
export function macSurvey(data){
 if(data.macArthur)return
 data.macArthur=true
 terraceTrees(data)
 laneSurvey(data)
 lotSurvey(data)
 gardenSurvey(data)
}
export function macWalls(g){
 const q=house(null)
 lotWalls(g)
 houseWalls(g)
 hallWalls(g,q)
 barWalls(g,q)
 diningWalls(g,q)
 terraceWalls(g,q)
}
export function macGrounds(world,insert){
 laneGrounds(world,insert)
 lotGrounds(world,insert)
 gardenGrounds(world,insert)
 memorialGrounds(world,insert)
}
export function macGuests(at){barPeople(at);diningGuests(at)}

