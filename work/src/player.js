import {Batch} from './mesh.js'
import {portrait} from './portrait.js'
import {outerwear} from './windbreaker.js'
import {pack} from './rucksack.js'
import {bicycle} from './person.js'
export const playerModels=[64,65]
export function player(id,l){
 const b=new Batch(l===2?147000:l?52000:37000),onBike=id===65,tone=0xce9575,hair=0x281c18
 portrait(b,l,tone,hair,onBike)
 outerwear(b,l,tone,onBike)
 if(onBike)bicycle(b,l,0x872f23)
 pack(b,l,onBike?0:15)
 return b
}
