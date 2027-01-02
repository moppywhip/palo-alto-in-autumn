// @ts-check
import {fixture} from './fixture.js'
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import hopper from '../geo/fixtures/depotBin.json' with {type:'json'}
import single from '../geo/fixtures/depotLamp.json' with {type:'json'}
import twin from '../geo/fixtures/depotTwin.json' with {type:'json'}
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */

/** @param {Frame} f @param {Detail} l */
export function depotBin(f,l){
 fixture(f,l,hopper)
}

/** @param {Frame} f @param {Detail} l @param {boolean} paired @param {boolean} marker */
export function platformLight(f,l,paired,marker){
 // The shade reaches across the platform, toward the boarding strip.
 fixture(f.sub(0,0,pi/2),l,paired?twin:single)
 if(!marker)return
 f.box(0,2.803,.095,1.032,.281,.043,0x454846,M.METAL)
 f.front(0,2.803,.119,.991,.237,0xeae9df,M.MATTE)
 if(l){
  for(const v of [-1,1])f.box(0,2.803+.083*v,.025,.178,.036,.148,0x818884,M.METAL)
  sign(f,0,2.803,.123,.776,.156,'Palo Alto',0x282c2d,'Sans',720,0,false,true)
 }
}
