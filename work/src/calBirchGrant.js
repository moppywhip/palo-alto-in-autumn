// 270 Grant Avenue, between Birch and Park. The public doors, concrete
// panels and curved canopy follow the county footprint and 3DEP survey.
import {M} from './palette.js'
import {ring} from './willowApproachCraft.js'
import {site} from './calBirchJoinery.js'
import {cal} from './calBirchPlan.js'
import {pad,court,base,footprint,grantGrade,grantExtent} from './calBirchGrantPlan.js'
import {grantGardens} from './calBirchGrantGardens.js'
import {grantHall} from './calBirchGrantHall.js'
import {grantPorch} from './calBirchGrantPorch.js'
import {grantParking,grantCars} from './calBirchGrantLots.js'
function walls(g,f){
 const q=court(f)
 g.poly(ring(q,footprint))
 grantPorch(q,0,g)
 grantParking(f,0,g)
 grantGardens(f,0,g)
}
function draw(b,r,l){
 const f=cal(b),q=court(f)
 b.poly([ring(f,pad)],base,0x898179,M.ROAD)
 grantHall(q,l)
 grantPorch(q,l)
 grantParking(f,l)
 grantGardens(f,l)
}
export const grant=site(43244,draw,walls,grantGrade,grantExtent)
grant.extra=world=>world.lotCars.push(...grantCars)
