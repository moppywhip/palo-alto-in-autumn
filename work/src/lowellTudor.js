// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail} from '../types/geometry.js' */
import {ring} from './willowApproachCraft.js'
import {lot,walk,axis,archR} from './lowellTudorPlan.js'
import {roof} from './lowellTudorRoof.js'
import {windows} from './lowellTudorWindows.js'
import {joints} from './lowellTudorPaths.js'
import {wicket,gateWalls} from './lowellTudorWicket.js'
import {garden,gardenWalls} from './lowellTudorGarden.js'
import {street,streetWalls} from './lowellTudorStreet.js'

// The city survey follows the eaves. At foot level the upper storey
// steps back, the left bay advances, and the round doorway is inset.
const walls=[
 3.391,-3.365,9.821,-3.365,9.821,-9.179,15.668,-9.179,
 15.668,-21.825,13.581,-21.825,13.581,-26.626,19.457,-26.626,
 19.457,-21.825,19.32,-21.825,19.32,-9.179,19.471,-9.179,
 19.471,-3.393,18.245,-3.393,18.245,2.507,
 axis+archR,2.507,axis+archR,1.915,axis-archR,1.915,axis-archR,2.507,
 10.326,2.507,10.326,1.451,8.594,1.451,8.594,2.112,
 6.247,2.112,6.247,1.451,3.391,1.451
]
export const lowellTudor={
 id:48830,
 extent:[796.848,1629.998,821.397,1681.708],
 /** @param {unknown} _data @param {unknown[]} rec */
 prepare(_data,rec){if(rec[11])rec[11]=null},
 grade:walk.grade,
 /** @param {Batch} b @param {unknown} _rec @param {Detail} l */
 draw(b,_rec,l){
  const f=lot(b)
  walk.draw(b)
  roof(f,l)
  windows(f,l)
  if(l)joints(f)
  wicket(f,l)
  garden(f,l)
  street(f,l)
 },
 /** @param {Obstacles} g */
 walls(g){
  g.poly(ring(lot(null),walls),.042)
  gateWalls(g)
  gardenWalls(g)
  streetWalls(g)
 }
}
