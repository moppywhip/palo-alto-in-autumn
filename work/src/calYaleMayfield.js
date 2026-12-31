import {site,apron} from './calAshPlan.js'
import {vista} from './calYaleVista.js'
import {bridge,bridgePave} from './calYaleBridge.js'
import {court,courtPave} from './calYaleCourt.js'
import {cafe} from './calYaleCafe.js'
import {terrace,terracePave} from './calYaleTerrace.js'
import {mayParking,mayStalls,parkingFeatures} from './calYaleParking.js'

const p=apron()
mayParking(p)
bridgePave(p)
courtPave(p)
terracePave(p)
const parts=[vista,bridge,court,cafe,terrace,parkingFeatures]
function draw(f,l){for(const part of parts)part(f,l)}
function walls(f,g){for(const part of parts)part(f,0,g)}
export const mayfield={...site(67575,draw,walls,p),extra:mayStalls.add}
