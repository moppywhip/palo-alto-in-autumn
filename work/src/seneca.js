// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail, Bounds} from '../types/geometry.js' */
import {pi} from './palette.js'
import {surveyAprons} from './surveyAprons.js'
import {ring} from './willowApproachCraft.js'
import {cottage,carriage,lot,outbuilding,rooms} from './senecaCottage.js'
import {approach,arrive,garden} from './senecaGarden.js'

export const senecaHouse={
 id:56775,
 radius:29,
 extent:/** @type {Bounds} */([1205.1,290,1221.09,337.727]),
 grade:approach.grade,
 extra:arrive,
 /** @param {unknown} data @param {unknown[]} rec */
 prepare(data,rec){
  rec[11]=null
  surveyAprons(data,[[1202.334,332.218,-pi/2,2.256,1.246,.462]],56748)
 },
 /** @param {Batch} b @param {unknown} _rec @param {Detail} l */
 draw(b,_rec,l){
  const f=lot(b)
  approach.draw(b)
  cottage(f,l)
  garden(f,l)
 },
 /** @param {Obstacles} g */
 walls(g){
  const f=lot(null)
  g.poly(ring(f,rooms),.027)
  garden(f,0,g)
 }
}
export const senecaGarage={
 id:56748,
 /** @param {Batch} b @param {unknown} _rec @param {Detail} l */
 draw(b,_rec,l){carriage(lot(b),l)},
 /** @param {Obstacles} g */
 walls(g){g.poly(ring(lot(null),outbuilding),.026)}
}
