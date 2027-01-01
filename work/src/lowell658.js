// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
import {garden} from './lowell658Garden.js'
import {arrival} from './lowell658Arrival.js'
import {plot,paths,grounds} from './lowell658Plan.js'
import {envelope} from './lowell658Envelope.js'
import {openings} from './lowell658Openings.js'

/** @param {Placement} f @param {Detail} l @param {Obstacles|null} [g] */
function house(f,l,g=null){
 envelope(f,l,g)
 openings(f,l,g)
 arrival(f,l,g)
 garden(f,l,g)
}
export const lowell658={
 id:49079,
 extent:grounds,
 /** @param {unknown} data @param {unknown[]} rec */
 prepare(data,rec){if(rec[11])rec[11]=null},
 grade:paths.grade,
 /** @param {Batch} b @param {unknown} rec @param {Detail} l */
 draw(b,rec,l){
  paths.draw(b)
  house(plot(b),l)
 },
 /** @param {Obstacles} g */
 walls(g){house(plot(null),0,g)}
}
