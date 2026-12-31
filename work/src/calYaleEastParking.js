// Cambridge, between the light at El Camino and Ash. Parallel cars
// share the game’s street height here. The alley, public garage and
// bank drive are clear. Car types and paint vary from the survey.
import {pi} from './palette.js'
import {specs,paint} from './motors.js'
import {ash} from './calAshPlan.js'

const f=ash(null)
const cars=[
 // Across from the garage, facing west
 [-162.291,-105.875,pi+.006,3,2],
 [-154.754,-105.852,pi-.015,1,14],
 [-147.763,-105.782,pi+.017,6,4],
 [-134.528,-105.869,pi-.005,4,0],
 [-116.718,-105.861,pi-.006,3,10],
 [-110.431,-105.815,pi+.021,8,6],
 [-104.131,-105.872,pi+.014,2,4],
 [-95.944,-105.803,pi-.019,8,3],
 [-89.713,-105.867,pi-.007,11,11],
 [-82.608,-105.889,pi+.005,1,2],
 // Cambridge side of the retail building and garage
 [-159.038,-95.811,.006,9,5],
 [-138.734,-95.872,.016,4,1],
 [-131.356,-95.832,-.015,1,15],
 [-116.195,-95.853,-.016,8,10],
 [-98.024,-95.898,.005,3,7],
 [-89.886,-95.851,.018,10,2],
 [-77.812,-95.817,-.006,6,17]
]
export function parallelCars(world){
 for(let [x,z,a,k,color] of cars){
  const q=f.sub(x,z,a)
  world.lotCars.push([q.x,q.z,q.a,k,paint[color],.003])
 }
}
export function parallelWalls(f,g){
 for(let [x,z,a,k] of cars){
  const [w,d]=specs[k]
  g.rect(f.sub(x,z,a),0,0,w-.148,d-.072,.092)
 }
}
