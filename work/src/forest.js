import {avenueTree} from './avenueWood.js'
import {firstMeasured} from './avenueSurvey.js'
import {sequoia} from './sequoia.js'
import {palm} from './palms.js'
import {broadleaf,plant,treeHue} from './botany.js'
export {plant,treeHue}
// Keep the private-lot silhouette, palms and conifers. On short trees
// along maintained walks, encode the raised fork in the sign of the
// stem radius. The projected width still uses its absolute value.
export function plantedModel(t,y){
 const row=plant(t,y)
 const [,,k,v,,h,,,,site]=row
 if(v<firstMeasured&&h<.64&&(site===1||site===2||site===4||site===5)&&
    k!==4&&k!==7&&k!==12&&!t[11])row[12]=-row[12]
 return row
}
export function sprout(typ,variant,lod){
 if(variant>=firstMeasured)return avenueTree(variant,lod,typ)
 const seed=11027+variant*219+typ*7
 return typ===4?sequoia(seed,lod,variant===3,variant===4):typ===7?palm(variant,seed,lod):broadleaf(typ,seed,lod)
}
