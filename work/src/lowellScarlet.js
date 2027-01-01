// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail} from '../types/geometry.js' */
import {ring} from './willowApproachCraft.js'
import {home,path,base,front,face,bay,door,ra} from './lowellScarletPlan.js'
import {house} from './lowellScarletRoof.js'
import {entrance} from './lowellScarletEntrance.js'
import {sash} from './lowellScarletWindows.js'
import {edgings} from './lowellScarletWalk.js'
import {planting,parked,gardenWalls} from './lowellScarletGarden.js'
export {lowellScarletGarage} from './lowellScarletGarage.js'

const footprint=[
 2.827,-6.13,6.976,-6.13,6.976,-12.529,13.518,-12.529,
 13.517,-10.982,15.258,-10.982,15.258,-5.807,16.515,-5.807,
 16.515,face,door+ra,face,door+ra,face-.392,door-ra,face-.392,
 door-ra,face,13.427,face,13.427,front,
 ...bay.slice().reverse().flat(),5.945,front,5.945,3.423,2.878,3.423
]
export const lowellScarlet={
 id:48837,extent:[775.64,1634.743,798.531,1681.812],
 /** @param {unknown} _data @param {unknown[]} rec */
 prepare(_data,rec){if(rec[11])rec[11]=null},
 grade:path.grade,
 extra:parked,
 /** @param {Batch} b @param {unknown} _rec @param {Detail} l */
 draw(b,_rec,l){
  const f=home(b)
  path.draw(b)
  house(f,l)
  sash(f,l)
  entrance(f,l)
  if(l)edgings(f)
  planting(f,l)
 },
 /** @param {Obstacles} g */
 walls(g){
  g.poly(ring(base,footprint),.036)
  gardenWalls(g)
 }
}
