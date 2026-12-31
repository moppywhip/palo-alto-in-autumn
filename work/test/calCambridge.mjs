// Cambridge Avenue shopfronts, service courts and parking. All lengths
// are metres in the Ash frame. Check the emitted faces at every distance.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {calCambridge} from '../src/calCambridge.js'
import {cal,local} from '../src/calBirchPlan.js'
import {surface} from './surface.js'
import {survey} from './calWestGrantSurvey.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const measurements=survey(data,world),{where,travel,both,parked,foot}=measurements
const cars=parked(calCambridge,15)
const stop=(x,z,nav=g)=>{
 const p=f.sub(x,z)
 assert(nav.occupied(p.x,p.z,.209)||nav.inside(p.x,p.z),'Missing obstruction at '+where(p))
}
// Continuous sidewalk at 445, beneath the overhanging roof by the low
// planters, to 415 and the yellow door at 409. Turn back down Mayfield.
both([[-59.847,-93.242],[-56.083,-93.382],[-53.036,-93.355],[-50.72,-93.06],[-38.808,-92.757],[-32.211,-92.714],[-19.812,-93.016],[-10.66,-92.828],[.327,-92.941]])
both([[-59.713,-93.621],[-59.636,-64.183],[-59.261,-57.903],[-46.061,-57.696],[-41.197,-57.187],[-23.147,-57.673],[.344,-56.773]])
both([[-22.418,-99.832],[-22.498,-92.767],[-22.363,-66.127],[-22.677,-58.322]])
both([[-32.143,-95.197],[-32.173,-92.029]])
both([[-10.719,-94.582],[-10.708,-91.553]])
both([[-59.364,-86.557],[-57.293,-86.561],[-55.721,-86.519]])
both([[-32.139,-57.919],[-32.205,-63.719]])
both([[-46.681,-57.267],[-46.442,-51.317],[-46.134,-44.412],[-46.106,-38.522]])
both([[-19.861,-56.822],[-17.695,-54.138],[-17.349,-49.441],[-14.391,-47.469],[-14.239,-45.081],[-13.137,-44.92]])
both([[-2.521,-55.705],[-2.696,-49.146],[-1.535,-45.036]])
for(let [u,v]of [[-6.718,-49.726],[-5.792,-52.16],[-32.1,-91.541],[-55.051,-86.438],[-10.668,-90.996],[-29.26,-91.747],[-48.562,-94.068],[-50.526,-60.024],[-19.47,-59.096]])stop(u,v)
function inspect(id,b,l){
 function face(u,v,a,x,y,h){
  const depth=surface(b,f.sub(u,v,a),x,y)
  assert(Math.abs(depth-h)<.009,'Panel at '+[id,l,u,v,x,y,h,depth])
 }
 if(id===44752){
  face(-30.272,-91.676,Math.PI,1.317,1.563,.049)
  face(-45.635,-64.094,0,13.176,1.615,.049)
  face(-55.142,-92.473,Math.PI/2,6.843,1.656,.041)
  for(let z=-91.916;z< -59.363;z+=.444)foot(b,-22.491,z)
  for(let u=-56.417;u< -26.243;u+=.476)foot(b,u,-57.096)
  for(let u=-55.933;u<.11;u+=.436)foot(b,u,-55.37)
  for(let z=-55.894;z< -48.873;z+=.259)foot(b,-46.127,z)
  foot(b,-2.719,-46.154)
  foot(b,-31.785,-92.018)
  foot(b,-32.207,-63.723)
  foot(b,-55.754,-86.338)
 }
 if(id===44739){
  face(-10.695,-91.079,Math.PI,.031,1.521,.063)
  face(-13.416,-64.665,0,5.116,1.673,.107)
 }
}
const triangles=checkSiteFaces(calCambridge,data,localSites,inspect)
console.log(calCambridge.length+' Cambridge sites, '+measurements.steps+' walking steps, '+cars.length+' parked cars, '+measurements.contacts+' ground contacts and '+triangles+' triangles')
