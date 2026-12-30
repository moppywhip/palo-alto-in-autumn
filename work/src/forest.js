import {avenueTree} from './avenueWood.js'
import {firstMeasured} from './avenueSurvey.js'
import {sequoia} from './sequoia.js'
import {palm} from './palms.js'
import {broadleaf,plant,treeHue} from './botany.js'
export {plant,treeHue}
export function sprout(typ,variant,lod){
 if(variant>=firstMeasured)return avenueTree(variant,lod)
 const seed=11027+variant*219+typ*7
 return typ===4?sequoia(seed,lod,variant===3,variant===4):typ===7?palm(variant,seed,lod):broadleaf(typ,seed,lod)
}
