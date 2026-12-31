import {site,apron} from './calAshPlan.js'
import {registerCambridge} from './calYaleGaragePlan.js'
import {structure,garagePaving} from './calYaleGarageDeck.js'
import {parkedWalls,markings,addParking} from './calYaleGaragePark.js'
import {supports,sunroof} from './calYaleGarageSolar.js'
import {exterior} from './calYaleGarageFace.js'

const paving=apron()
garagePaving(paving)
function garage(f,l){
 structure(f,l)
 markings(f,l)
 supports(f,l)
 sunroof(f,l)
 exterior(f,l)
}
function walls(f,g){
 registerCambridge()
 exterior(f,0,g)
 for(const i of [0,1]){
  const deck=g.above(i)
  structure(f,0,deck,i)
  parkedWalls(deck,i)
  if(i)supports(f,0,deck)
 }
}
export const cambridge={...site(44606,garage,walls,paving),extra:addParking}
