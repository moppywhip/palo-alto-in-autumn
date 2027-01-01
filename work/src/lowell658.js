import {garden} from './lowell658Garden.js'
import {arrival} from './lowell658Arrival.js'
import {plot,paths,grounds} from './lowell658Plan.js'
import {envelope} from './lowell658Envelope.js'
import {openings} from './lowell658Openings.js'

function house(f,l,g){
 envelope(f,l,g)
 openings(f,l,g)
 arrival(f,l,g)
 garden(f,l,g)
}
export const lowell658={
 id:49079,
 extent:grounds,
 prepare(data,rec){if(rec[11])rec[11]=null},
 grade:paths.grade,
 draw(b,rec,l){
  paths.draw(b)
  house(plot(b),l)
 },
 walls(g){house(plot(null),0,g)}
}
