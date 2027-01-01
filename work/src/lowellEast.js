// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail} from '../types/geometry.js' */
import {ring} from './willowApproachCraft.js'
import {plot,paths,walls} from './lowellEastPlan.js'
import {roof} from './lowellEastRoof.js'
import {envelope} from './lowellEastWindows.js'
import {entrances,entryWalls} from './lowellEastEntry.js'
import {garden,gardenWalls} from './lowellEastGarden.js'

export const lowellEast={
 id:49073,
 extent:[813.012,1690.472,850.718,1724.475],
 grade:paths.grade,
 /** @param {Batch} b @param {unknown} _rec @param {Detail} l */
 draw(b,_rec,l){
  const f=plot(b)
  paths.draw(b)
  envelope(f,l)
  roof(f,l)
  entrances(f,l)
  garden(f,l)
 },
 /** @param {Obstacles} g */
 walls(g){
  g.poly(ring(plot(null),walls),.042)
  entryWalls(g)
  gardenWalls(g)
 }
}
