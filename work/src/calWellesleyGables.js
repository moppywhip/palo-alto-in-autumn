// Wellesley on the short block opposite the library. The driveway turns
// along the park side, then widens again at the detached garage.
import {pi} from './palette.js'
import {site} from './calAshPlan.js'
import {vehicles} from './calYaleEastBlockDetail.js'
import {ring} from './willowApproachCraft.js'
import {main,pavementBase} from './calWellesleyGablesPlan.js'
import {nestedRoof,envelope} from './calWellesleyGablesRoof.js'
import {casements} from './calWellesleyGablesCasements.js'
import {porchSteps} from './calWellesleyGablesPorch.js'
import {frontageGarden} from './calWellesleyGablesYard.js'
export {wellesleyGarage} from './calWellesleyGablesGarage.js'

const cars=vehicles([-494.379,-129.297,.046,4,4,.151],
 [-501.791,-139.141,-pi/2-.011,9,11,.003])
function body(f,l,g){
 const q=main(f)
 if(g){
  g.poly(ring(q,envelope),.043)
  cars.block(g)
 }else{
  nestedRoof(q,l)
  casements(q,l)
 }
 porchSteps(q,l,g)
 frontageGarden(f,l,g)
}
export const wellesleyGables={...site(44396,body,(f,g)=>body(f,0,g),pavementBase),extra:cars.add}
