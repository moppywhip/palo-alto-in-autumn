// Both sides of Cambridge as far as the small post office and the
// connection to the market lot. Trace working paths in either direction.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {cambridgeEast} from '../src/calCambridge.js'
import {ash} from '../src/calAshPlan.js'
import {surface} from './surface.js'
import {survey} from './calWestGrantSurvey.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),f=ash(null),measurements=survey(data,world)
const {both,parked,foot}=measurements
const all=cambridgeEast.filter(s=>s.id!==59593)
parked(all,9)
for(const path of [
 [[121.76,-92.875],[212.82,-92.875],[231.787,-92.875],[240.861,-92.875],[273.868,-92.875]],
 [[228.19,-95.313],[228.135,-93.692],[228.135,-91.858]],
 [[241.547,-94.252],[241.547,-57.254],[239.966,-55.882],[219.55,-55.882]],
 [[244.086,-92.877],[254.157,-92.877],[254.193,-88.961],[254.193,-60.841],[254.431,-55.585],[260.552,-54.403]],
 [[215.557,-92.892],[215.557,-93.53],[215.557,-96.478],[215.557,-104.722]],
 [[235.494,-108.208],[235.494,-98.184],[236.886,-96.4],[237.672,-93.303],[241.72,-92.879]],
 [[152.586,-108.38],[253.423,-108.38]]
])both(path)
function inspect(id,b,l){
 if(id!==44758)return
 const face=f.sub(234.237,-91.934,Math.PI)
 for(const [x,y,z]of [[5.88,1.573,-.427],[7.72,1.629,-.017],[2.81,1.944,-.017]]){
  const d=surface(b,face,x,y,.123)
  assert(Math.abs(d-z)<.044,'Postal glazing at '+[l,x,y,d,z])
 }
 for(const [x,z]of [[241.289,-70.429],[242.179,-81.296],[254.491,-69.174],[254.519,-61.414]])foot(b,x,z)
 for(const x of [233.653,234.323,235.018,235.691]){
  const p=f.sub(x,-94.014,Math.PI)
  assert(world.nav.inside(p.x,p.z))
  assert(surface(b,p,0,.852,.56)>.245,'Missing collection box at '+x)
 }
}
const triangles=checkSiteFaces(all,data,localSites,inspect)
console.log({steps:measurements.steps,foot:measurements.contacts,triangles})
