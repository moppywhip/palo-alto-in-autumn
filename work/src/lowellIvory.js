// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail} from '../types/geometry.js' */
import {ring} from './willowApproachCraft.js'
import {home,path,entry,pass,ra,front} from './lowellIvoryPlan.js'
import {shell} from './lowellIvoryRoof.js'
import {openings} from './lowellIvoryJoinery.js'
import {planting,plantingWalls} from './lowellIvoryGarden.js'
import {edges} from './lowellIvoryWalk.js'
import {parked,street,streetWalls} from './lowellIvoryStreet.js'
export {lowellIvoryGarage} from './lowellIvoryGarage.js'

// The north wall steps back to each of the two lower wings. At the
// front the porch is open up to the door and to the arch on the right.
const ground=[
 2.923,front,2.923,-4.733,2.78,-4.733,2.78,-7.952,7.36,-7.952,
 7.36,-4.733,11.128,-4.733,11.128,-6.682,18.847,-6.682,18.847,-.222,
 16.682,-.222,16.682,front,pass+ra,front,pass+ra,front-.571,
 pass-ra,front-.571,pass-ra,front
]
export const lowellIvory={
 id:49074,extent:[821.403,1649.553,850.625,1681.773],
 /** @param {unknown} _data @param {unknown[]} rec */
 prepare(_data,rec){if(rec[11])rec[11]=null},
 grade:path.grade,
 extra:parked,
 /** @param {Batch} b @param {unknown} _rec @param {Detail} l */
 draw(b,_rec,l){
  const q=home(b)
  path.draw(b)
  shell(q,l)
  openings(q,l)
  if(l)edges(q)
  planting(q,l)
  street(q,l)
 },
 /** @param {Obstacles} g */
 walls(g){
  const q=home(null)
  g.poly(ring(q,ground),.042)
  for(const s of [-1,1])g.rect(q,entry+s*1.011,front+1.467,.742,.372,.033)
  plantingWalls(g)
  streetWalls(g)
 }
}
