import {lotSlabs,lotDetails,jackParked} from './calOxfordJackLot.js'
import {walkPaving,walkDetails} from './calOxfordJackWalk.js'
import {M} from './palette.js'
import {ash,site,apron} from './calAshPlan.js'
import {square} from './willowApproachCraft.js'
import {jackFloor,jackFront,half,back} from './calOxfordJackPlan.js'
import {exterior} from './calOxfordJackFront.js'
import {dining} from './calOxfordJackSeats.js'
import {service} from './calOxfordJackService.js'
import {patio,patioSlab} from './calOxfordJackPatio.js'

const p=apron(),q=jackFront(ash(null))
p.put(q,square(0,-back/2,half*2-.039,back+.036),jackFloor,0xbda589,M.TERRAZZO)
p.put(q,square(0,.946,half*2+.222,2.113),.155,0xc7bca9,M.CONCRETE)
patioSlab(p,q)
lotSlabs(p)
walkPaving(p,ash(null),q)
function restaurant(f,l,g){
 const a=jackFront(f)
 exterior(a,l,g)
 service(a,l,g)
 dining(a,l,g)
 patio(a,l,g)
 lotDetails(f,l,g)
 walkDetails(f,a,l,g)
}
export const jack={...site(44600,restaurant,(f,g)=>restaurant(f,0,g),p),extra:jackParked}
