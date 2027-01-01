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
const cars=parked(calCambridge,63)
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
// The two narrow alleys both have walkable connections from Cambridge.
// A parked sedan fits on the lower tray at 450, beside an empty stacker.
both([[-70.428,-103.676],[-70.344,-120.173],[-70.531,-128.014],[-65.118,-127.74],[-63.203,-129.321],[-59.203,-129.069]])
both([[-70.531,-128.014],[-70.643,-137.218]])
both([[-41.716,-105.104],[-41.402,-123.086],[-41.744,-131.832],[-49.303,-132.436],[-51.218,-133.143]])
both([[-71.776,-108.527],[-60.267,-108.632],[-54.965,-108.611],[-43.581,-108.594],[-39.491,-108.806],[-28.549,-108.483],[-20.62,-108.645]])
both([[-58.404,-108.467],[-58.471,-109.313]])
both([[-52.811,-108.327],[-52.807,-109.497]])
both([[-29.697,-108.445],[-29.847,-110.664]])
for(let [x,z]of [[-67.918,-109.534],[-61.504,-110.101],[-64.774,-135.478],[-51.463,-107.597],[-50.729,-109.575],[-43.702,-118.329],[-45.193,-124.689],[-39.884,-115.419],[-36.527,-109.983],[-29.769,-111.055]])stop(x,z)
// Cross the four Cambridge Plaza mouths and step into both porch
// recesses. The upper homes and the slatted garage doors are closed.
both([[-20.72,-108.647],[-17.932,-108.686],[-13.757,-108.67],[-9.507,-108.502],[-1.344,-108.674]])
both([[-14.174,-108.757],[-14.123,-110.025]])
both([[-8.173,-108.492],[-8.246,-109.416]])
both([[-2.833,-108.729],[-2.826,-110.478]])
for(let [x,z]of [[-15.568,-118.461],[-7.091,-117.948],[-17.549,-133.113],[-6.869,-135.811],[-6.619,-109.938],[-14.103,-110.801],[-14.286,-107.559]])stop(x,z)
// 388 Cambridge has an indented entry and a screened service drive.
// The café terrace itself is public and connects to the sidewalk.
both([[-1.344,-108.674],[9.277,-108.678],[28.752,-108.782],[47.86,-108.741],[53.028,-108.719]])
both([[2.647,-101.963],[2.729,-108.912],[2.714,-114.539]])
both([[8.81,-108.616],[8.771,-109.621]])
both([[22.245,-108.564],[22.359,-111.388]])
both([[44.637,-108.562],[44.616,-112.983],[49.348,-112.961],[49.477,-122.97]])
for(let [x,z]of [[-1.186,-111.536],[4.517,-115.256],[22.308,-112.002],[35.609,-110.372],[45.846,-114.025],[51.152,-121.332]])stop(x,z)
// The one-way lanes meet beyond the end of the median. Walk the loop
// both ways, including the two sloped sidewalk aprons and the court end.
both([[52.079,-108.679],[81.236,-108.763],[90.044,-108.724]])
both([[58.858,-102.416],[58.88,-112.267],[58.823,-138.241],[68.232,-138.182],
 [74.613,-137.569],[74.768,-112.967],[76.191,-108.632],[76.221,-101.653]])
both([[85.038,-108.511],[85.024,-109.728]])
for(const [u,v] of [[69.305,-107.474],[66.579,-126.048],[65.647,-110.576],
 [67.868,-110.043],[63.211,-111.11],[66.588,-133.887],[85.131,-110.967]])stop(u,v)
const facadeTriangles=[]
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
 if(id===62567){
  foot(b,-14.177,-110.041)
  foot(b,-8.466,-109.641)
  foot(b,-2.765,-110.461)
  face(-20.391,-110.561,0,6.157,1.881,0)
 }
 if(id===59743){
  facadeTriangles[l]=b.ii/3
  for(let z=-109.496;z> -114.754;z-=.293)foot(b,2.726,z)
  foot(b,22.355,-111.285)
  foot(b,46.262,-112.516)
  for(let z=-109.511;z> -123.448;z-=.402)foot(b,49.744,z)
  face(-1.808,-109.827,0,11.988,1.581,-.328)
  face(-1.808,-109.827,0,24.576,5.224,.033)
  face(-1.808,-111.861,0,24.329,1.228,.0815)
  face(-1.808,-109.827,0,35.158,1.816,-.328)
 }
 if(id===44688){
  for(let x of [58.831,74.62])for(let z=-109.713;z> -137.233;z-=.375)foot(b,x,z)
  for(let x=58.824;x<74.66;x+=.33)foot(b,x,-137.559)
  face(81.578,-109.938,-.00521,4.214,1.883,-.252)
  face(81.578,-109.938,-.00521,2.173,4.361,-.252)
 }
 if(id===44747){
  for(let v=-109.682;v> -139.667;v-=.365)foot(b,-70.212,v)
  for(let v=-109.851;v> -132.762;v-=.374)foot(b,-41.467,v)
  for(let u=-68.199;u< -56.439;u+=.275)foot(b,u,-128.999)
  foot(b,-52.958,-109.816)
  foot(b,-58.319,-109.678)
  face(-68.148,-109.665,0,9.617,1.918,-.337)
  face(-54.854,-109.972,0,1.963,1.974,-.044)
 }
 if(id===44737){
  foot(b,-29.902,-110.116)
  face(-31.148,-111.038,0,1.322,1.879,0)
  face(-39.206,-109.812,0,2.492,1.827,-.075)
 }
 if(id===44739){
  face(-10.695,-91.079,Math.PI,.031,1.521,.063)
  face(-13.416,-64.665,0,5.116,1.673,.107)
 }
}
const triangles=checkSiteFaces(calCambridge,data,localSites,inspect)
assert(facadeTriangles[0]<facadeTriangles[1]&&facadeTriangles[1]<facadeTriangles[2],
 '388 Cambridge should use each level of detail, got '+facadeTriangles)
console.log(calCambridge.length+' Cambridge sites, '+measurements.steps+' walking steps, '+cars.length+' parked cars, '+measurements.contacts+' ground contacts and '+triangles+' triangles')
