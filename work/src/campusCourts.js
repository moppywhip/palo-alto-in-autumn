// @ts-check
// Add each courtyard's place labels and population together. Keep the
// order stable so the existing seats, visitors and names don't shift.
import {codaArea,codaVisitors} from './coda.js'
import {huangArea,huangVisitors} from './huang.js'
import {shriramArea,shriramVisitors} from './shriram.js'
import {spilkerArea,spilkerVisitors} from './spilker.js'
import {varianArea,varianVisitors} from './varian.js'
import {sequoiaArea,sequoiaVisitors} from './sequoiaHall.js'
import {hewlettArea,hewlettVisitors} from './hewlett.js'
import {packardArea,packardVisitors} from './packard.js'

const courts=[
 {area:codaArea,visit:codaVisitors},
 {area:huangArea,visit:huangVisitors},
 {area:shriramArea,visit:shriramVisitors},
 {area:spilkerArea,visit:spilkerVisitors},
 {area:varianArea,visit:varianVisitors},
 {area:sequoiaArea,visit:sequoiaVisitors},
 {area:hewlettArea,visit:hewlettVisitors},
 {area:packardArea,visit:packardVisitors}
]

/** @param {number} x @param {number} z @param {number} y */
export function courtName(x,z,y){
 for(const court of courts){
  const area=court.area(x,z,y)
  if(area)return area
 }
}

/** @param {import('./crowd.js').Crowd} crowd */
export function courtVisitors(crowd){
 for(const court of courts)court.visit(crowd)
}
