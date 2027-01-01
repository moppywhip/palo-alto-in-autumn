// Yale at the south end of Cambridge's gravel path.
import {M,rng} from './palette.js'
import {ash} from './calAshPlan.js'
import {bush,pots,tuft} from './garden.js'
import {fence,cart} from './calYaleEastBlockDetail.js'
import {hedge} from './calYaleLots.js'

const fenceBoard=0x827564,bamboo=0x698048
// These three entrances all fall on the same straight survey segment.
// Use the ramp's actual tangent at the walk, close to the slope edge.
export function mouth(p,x,z,width,tail,shade=0xb7ab96){
 const edge=x-1.273,s=.003061*width/2
 p.put(ash(null),[edge+s,z-width/2,edge-s,z+width/2,...tail],.145,shade,M.CONCRETE)
}
export function cottagePlanting(p){
 mouth(p,-324.1145,-74.98,2.68,[-327.617,-73.59,-327.615,-76.087])
 p.put(ash(null),[-327.629,-76.093,-327.626,-73.59,-344.34,-73.535,-345.462,-76.147],.151,0xab9b86,M.CONCRETE)
 p.slab(-353.924,-344.851,-73.941,-72.651,0xa59779,M.GRAVEL,.147)
 p.slab(-324.819,-324.174,-73.312,-67.829,0x76523b,M.SOIL,.14)
 p.slab(-324.841,-324.212,-66.488,-61.419,0x785745,M.SOIL,.14)
}
export function bellYard(f,l,g){
 hedge(f,g,l,-330.76,-65.31,-330.8,-61.956,.647,.683,.137)
 hedge(f,g,l,-330.557,-68.626,-330.454,-71.066,.737,.538,.121)
 fence(f,l,g,-340.758,-73.271,-344.808,-73.242,1.86,fenceBoard,.151,.01)
 cart(f,l,g,-342.167,-72.77,0x515955,.197,.147)
 cart(f,l,g,-341.432,-72.813,0x435e82,.084,.147,true)
 if(g)return
 const r=rng(247)
 for(let s of [-1,1]){
  const z=s>0?-65.941:-68.219
  if(l)pots(f,-329.824,z,r,l,.731,s>0?0xaf6489:0xebe0c2,.128)
  bush(f,-330.656,.113,z+s*.692,.435,.679,bamboo,r,1)
 }
 if(!l)return
 for(let [x,z,w,h] of [[-328.037,-73.05,.733,.341],[-330.387,-72.757,.76,.47],[-330.44,-61.692,.619,.411]])
  tuft(f,x,.11,z,w,h,bamboo,r)
}
