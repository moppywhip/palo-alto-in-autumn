// California Avenue between Birch Street and the station. The optional
// argument selects a survey before its publication as geo/world.json.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {specs} from '../src/motors.js'
import {setPrinter} from '../src/atlas.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {calPark} from '../src/calPark.js'
import {calParkGuests} from '../src/calParkSeats.js'
import {cal,point,local,west,east,south} from '../src/calParkFrame.js'
import {localSites} from '../src/localSites.js'
import {checkSiteFaces} from './planeFaces.js'
import {surface} from './surface.js'
import {checkPaving} from './siteSurvey.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const ids=[44757,44759,59455,59456,59454,59453,43243,59734,59735,43237,43238,
 59737,59736,65537,65538,65539,2200149,65545,65547,65548,65549,59265,59266]
assert.deepEqual(calPark.map(s=>s.id),ids)
function position([u,v]){
 const [x,z]=point(f,u,v)
 return {x,z}
}
const where=({x,z})=>local(x,z).map(a=>+a.toFixed(3))
let steps=0
function travel(points,peak,jump=.14){
 for(let path of [points,points.slice().reverse()]){
  const p=position(path[0])
  g.stream.spawn(p,false)
  let high=g.floor(p)
  for(let i=1;i<path.length;i++){
   const {x,z}=position(path[i-1]),{x:X,z:Z}=position(path[i])
   const n=Math.ceil(Math.hypot(X-x,Z-z)/.087),u=(X-x)/n,v=(Z-z)/n
   for(let j=1;j<=n;j++){
    const y=g.floor(p)
    g.move(p,u,v)
    const h=g.floor(p)
    assert(Math.hypot(p.x-x-u*j,p.z-z-v*j)<.025,'Blocked route toward '+path[i]+' at '+where(p))
    assert(h>=-.002&&Math.abs(h-y)<=jump,'Grade break at '+[where(p),y,h])
    high=Math.max(h,high)
    steps++
   }
  }
  assert(high>=peak-.0001,'Missing elevation '+peak+' from '+path[0])
 }
}
// Routes around both sides of the new median and along each shopfront.
travel([[112,0],[118,-2.362],[146,-2.611],[175,-2.613],[181,0],[301,0],[320,0]],0,0)
travel([[137,-11.12],[137,-6.784],[141,-6.784],[147.231,-2.13],[147.231,0.89],[143.407,1.768],[132,2.52],
 [121,1.92]],.139)
travel([[120.5,-12.088],[153,-12.334],[155.5,-11.844],[158,-11.845],[160,-10.557],[163,-10.962],[165,-11.514],
 [171,-11.265],[175.663,-11.291],[179,-12.473],[204,-12.591],[242,-12.419],[244,-10.89],[249,-10.937],
 [252,-12.561],[278,-12.418],[287,-11.929],[302,-11.764]],.139)
travel([[121.42,12.12],[138,12.09],[155,12.11],[157,11.76],[159,11.66],[162,10.709],[171.591,11.323],
 [174.12,10.241],[176.87,11.33],[179,12.39],[197,12.383],[218,12.44],[227,12.215],[230,12.15],[236.474,11.541],
 [237.045,9.763],[251.287,9.763],[257,12.32],[265.13,12.713],[301,12.345]],.151)
// Ascend all seventeen treads, turn twice and approach the closed upper door.
travel([[242.36,-11.231],[242.36,-14.394],[239.842,-14.394],[239.842,-17.374],[241.16,-17.374]],3.174,.18)
// The covered 220–230 arcade, Mayfield Lane, garage and Birch service apron.
travel([[210.62,-10.77],[210.62,-52.41]],.151)
travel([[194.76,-12.44],[195.51,-23.94],[195.34,-50.22],[194.71,-56.02]],.141)
travel([[166.215,-56.82],[166.215,-45.567]],.146)
travel([[120.483,-14.3],[120.51,-34.3],[120.402,-42.3],[120.792,-45.6],[120.81,-48.1],[120.19,-51.3]],.139)
// Both ends of the Bistro parklet and the long west approach into the market.
travel([[120.248,-40.11],[119.155,-40.11]],.151)
travel([[120.326,-37.574],[119.155,-37.574]],.151)
travel([[271,-11.88],[272.817,-14.044],[272.816,-19.9],[272.667,-31.05],[274.914,-33.314],[275.428,-37.601],
 [272.451,-39.396],[272.261,-43.844]],.16)
travel([[263.501,-9.1],[263.501,-44.028],[263.5,-54.2],[266,-64],[266,-90]],.147,.028)
travel([[272.54,-30.197],[275.644,-30.608],[275.989,-28.812],[275.428,-22.244],[274.824,-17.528]],.158)
// The passage under the sign and the full length of the inner garden.
travel([[256.69,15.397],[258.737,18.314],[262.69,22.663],[276.449,37.61],[280.472,41.036],[284.576,40.648]],.151)
travel([[280.472,41.036],[277.289,41.6],[274.741,46.495],[274.22,55.417],[274.182,74.387]],.151)
// The Farm ramp, the entry through its railing and the opposite Park sidewalk.
travel([[236.993,13.2],[237.405,22.32],[236.95,27.66],[235.564,30.74],[235.541,34.61],[236.194,39.971],
 [236.07,48.23],[236.154,51.322]],.314)
travel([[237.623,45.1],[236.902,45.1],[235.728,45.1],[235.63,41.39]],.314,.089)
travel([[253.833,15.49],[253.835,25.312],[253.785,45.633],[252.832,47.342],[252.814,48.733],[253.786,51.544],
 [253.797,87.09]],.151)
// The narrow corner at Sherman, both entrances off Park, the service arch
// and the side-by-side doors at the clinic.
travel([[253.797,84.54],[253.98,99.871],[253.79,101.36],[254.432,102.081],[285.67,102.08]],.151)
travel([[253.841,89.872],[256.225,89.872]],.151)
travel([[253.861,85.294],[257.899,85.294]],.151)
travel([[259.687,102.08],[259.687,100.282]],.151)
travel([[272.17,102.08],[272.178,100.093]],.151)
travel([[275.474,102.08],[275.478,100.085]],.151)
// Along the mural and paper boxes, and by the paired north staircases.
travel([[281,12.371],[298,12.419],[303,13.413],[311.05,17.015],[316,19.528],[322.22,22.148],[328.58,22.159],
 [337.89,27.33],[344.267,28.494]],.143)
travel([[296.16,12.36],[297.749,13.036],[303,12.12],[309,16.02],[313.59,18.97],[316.87,20.281],
 [322.099,21.899],[328.632,22.086]],.143)
travel([[329,-11.721],[363.95,-11.722]],.146)

const interiors=[[126,-24],[164,-19],[202,-21],[218,-22],[232,-19],[244,-22],[284,-43],
 [131,24],[138,47],[162,17],[194,24],[228,17],[225,42],[276,17],
 [262,46],[263,71],[267,92],[284,66],[298,30],[316,37],[337,40],[336,-27],[348,-24]]
for(const [i,p]of interiors.entries())assert(g.inside(...point(f,...p)),'Missing footprint at '+ids[i])

// Each seed is on one of the tested public routes. Check for a continuous
// approach around the tables and the two tree wells beside the benches.
const zones=[
 ['Bistro Elan',117,-42.5,121.21,-35.24,120.30,-40.11],
 ['Mollie Stone’s',271,-37,278.5,-12.5,272.45,-30.4],
 ['The Farm',234,37,238.17,46,236.18,40],
 ['Palo Alto Central',255,14,269,28,256.72,15.38],
 ['Palo Alto Central garden',272,40,280.57,82.44,280.16,41.08],
 ['California Avenue by the station',307,15,329,25.97,309,16.02]
]
const available=new Set([...world.benches.values()].flat())
const seats=g.seatRows.filter(s=>zones.some(([site])=>site===s.site)),diners=[]
calParkGuests((q,x,z,a)=>{
 const t=q.sub(x,z,a)
 const person=world.life.crowd.patrons.find(e=>Math.hypot(e.x-t.x,e.z-t.z)<.01)
 assert(person,'Missing diner at '+where(t))
 diners.push(person)
},data)
assert.equal(new Set(diners).size,8)
assert.equal(seats.length,34)
const people=seats.concat(diners)
for(let [i,s]of people.entries()){
 assert(Math.abs((s.base??s.y)-g.floor(s))<.004,'Floating seat at '+where(s))
 for(let p of people.slice(i+1))assert(Math.hypot(p.x-s.x,p.z-s.z)>.57,'Overlapping seats at '+[where(s),where(p)])
}
for(let s of seats){
 const [x,z,r]=seatApproach(s),t={x:s.x+x*r,z:s.z+z*r}
 assert(available.has(s),'Missing seat at '+where(s))
 assert(!g.occupied(t.x,t.z,.293)&&!g.inside(t.x,t.z),'Obstructed seat approach at '+where(t))
 assert.equal(nearBench(world,t),s,'Wrong seat available at '+where(t))
}
function explore([site,u,v,U,V,a,b]){
 const n=1+Math.round((U-u)*10),m=1+Math.round((V-v)*10)
 const seen=new Uint8Array(n*m)
 const idx=(x,z)=>Math.round((x-u)*10)+n*Math.round((z-v)*10)
 const here=i=>position([u+(i%n)*.1,v+Math.floor(i/n)*.1])
 const q=[idx(a,b)]
 seen[q[0]]=1
 for(let i=0;i<q.length;i++){
  const k=q[i]
  for(let j of [k-1,k+1,k-n,k+n]){
   if(j<0||j>=seen.length||seen[j]||Math.abs(k%n-j%n)>1)continue
   const {x,z}=here(j)
   if(!g.occupied(x,z,.293)&&!g.inside(x,z)){seen[j]=1;q.push(j)}
   else seen[j]=2
  }
 }
 for(let s of seats.filter(s=>s.site===site)){
  const [x,z,r]=seatApproach(s)
  const i=idx(...local(s.x+x*r,s.z+z*r))
  let found=false
  for(let a=-3;a<=3&&!found;a++)for(let b=-3;b<=3;b++){
   const j=i+n*a+b
   if(seen[j]===1&&nearBench(world,here(j))===s){found=true;break}
  }
  assert(found,'No way to reach '+site+' seat at '+where(s))
 }
}
zones.forEach(explore)

const cars=[]
for(let s of calPark)s.extra?.({lotCars:cars})
assert.equal(cars.length,25)
for(let car of cars){
 const [x,z,a,k,,y]=car
 const hits=world.lotCars.filter(c=>Math.hypot(c[0]-x,c[1]-z)<.219)
 assert.equal(hits.length,1,'Duplicate or missing parked car at '+where({x,z}))
 assert.deepEqual(hits[0],car)
 assert(g.occupied(x,z,.286)||g.inside(x,z),'Unblocked car at '+where({x,z}))
 const [,w,,wheelbase]=specs[k],q=new Frame(null,x,z,a)
 for(let dx of [-1,1])for(let dz of [-1,1]){
  const [X,,Z]=q.p(dx*wheelbase/2,0,dz*(w/2-.12))
  assert(Math.abs(y-g.height(X,Z))<.007,'Wheel off ground at '+where({x:X,z:Z}))
 }
}

setPrinter(()=>[0,0,1,1])
const samples=[
 [118.93,-37.58,M.PLANK],[119.74,-40.01,M.METAL],[166.23,-48.39,M.CONCRETE],
 [195.532,-46.21,M.ROAD],[149.264,-16.19,M.TERRAZZO],[210.612,-28.79,M.TERRAZZO],
 [208.92,-14.618,M.TERRAZZO],[198.412,-14.614,M.TERRAZZO],[223.18,-14.61,M.TERRAZZO],
 [255.54,-14.569,M.ROAD],[263.55,-28.08,M.ROAD],[273.39,-25.6,M.CONCRETE],[271.402,-44.15,M.CONCRETE],[264.01,-70,M.ROAD],
 [236.102,39.872,M.CONCRETE],[237.544,46.54,M.BRICKWALK],
 [254.331,14.641,M.CONCRETE],[260.32,20.08,M.CONCRETE],[274.65,35.29,M.BRICKWALK],
 [255.64,89.72,M.BRICKWALK],[256.01,85.688,M.BRICKWALK],[263.141,101.865,M.BRICKWALK],
 [271.891,100.61,M.BRICKWALK],[276.081,101.814,M.BRICKWALK],[259.691,100.742,M.CONCRETE],
 [275.46,48.31,M.CONCRETE],[309.186,14.587,M.CONCRETE],[315.88,19.88,M.CONCRETE],[356.81,-11.661,M.CONCRETE]
]
checkPaving(g,calPark.map(s=>[s.draw,null]),samples.map(([u,v,m])=>[...point(f,u,v),m,.006]))

const treads=[[242.36,-14.394],[240.684,-14.394],[239.842,-16.113],[241.16,-17.374]]
checkPaving(g,[[localSites[59453].draw,null]],treads.map(p=>[...point(f,...p),M.AGGREGATE,.004]),3.4)

// Check the plane of the lettering, including the door sticker at The Farm.
// At 260 the broad spandrel can hide a whole row of second-floor windows.
const targets={
 44757:[[134.28,-13.705,0,-9.146,3.981,.607],[121.756,-43.746,west,23.381,3.981,.607],
  [121.91,-47.174,west,0,3.545,.127],[138.544,-47.801,west,-.214,3.336,.21]],
 44759:[[183.482,-13.397,0,-.079,2.821,.343],...[157.645,163.349,168.917,174.461].flatMap(u=>
  [-1.07,1.07].map(x=>[u,-13.885,0,x,6.087,.152]))],
 59454:[[226.38,-13.262,0,.035,3.787,.029]],
 59453:[[247.192,-13.857,0,-1.884,2.788,.198]],
 43243:[[277.87278,-19.57545,west+.094,0,4.11,.196]],
 59734:[[130.3968,13.211,south,.035,1.844,.303]],
 59735:[[122.336,45.866,west,.013,3.243,.504]],
 43237:[[167.026,12.166,south,0,4.272,.058],[159.946,13.206,south,.636,3.268,.802]],
 43238:[[183.866,14.122,south,.93,3.236,1.771],[196.546,14.092,south,.831,2.996,1.773]],
 59737:[[212.023,14.249,south,1.471,1.802,.068],[228.965,14.245,south,.682,1.881,.101]],
 59736:[[234.195,44.069,east,2.702,2.863,.143],[234.195,44.069,east,-5.269,1.692,.121]],
 65537:[[262.747,22.617,2.401,0,3.565,.143],[267.953,13.644,west,2.463,2.064,.213]],
 65538:[[254.875,52.454,west,0,3.041,.087]],
 65539:[[254.649,72.838,west,2.996,2.966,-1.992]],
 2200149:[[272.136,99.525,0,.399,2.694,.293],[276.224,99.518,0,-.659,2.621,.262]],
 65545:[[285.0495,41.6005,2.268481,-.145,3.129,.28]]
}
// Representative surface heights from the 2020 Santa Clara County
// 3DEP building classification. Each is the median in a 54 cm radius.
// In particular, check the low wells on Park alongside their high rims,
// both roof levels at Mollie Stone's and the open side of 260.
const roofs={
 44757:[[125,-36,7.75],[135,-16,8.47],[133.75,-28.67,9.21]],
 44759:[[165.03,-40,11.38],[176.54,-31.71,4.02]],
 59455:[[204,-24,6.64]],59456:[[217,-22,6.65]],
 59454:[[227,-42,6.12]],59453:[[244,-37,5.93]],
 43243:[[275,-49.64,6.61],[300,-45.51,4.16],[302.78,-37.25,6.16],[291.831,-68.045,7.28],[284.927,-70.385,3.7]],
 59734:[[130,20,10.66]],59735:[[134,45,7.45]],
 43237:[[159,29,6.25]],43238:[[188,34,4.14]],
 59737:[[220,22,3.64]],59736:[[225,45,3.23]],
 65537:[[275.01,19.48,16.85],[284.21,22.08,9.35],[263.07,33.143,16.12]],
 65538:[[260.393,47.934,9.39],[265.771,53.582,9.32]],
 65539:[[263.01,72.39,13.11],[260.982,67.722,17.26],[259.437,72.532,15.76]],
 2200149:[[269.514,97.289,15.62],[263.489,94.74,13.17]],
 65545:[[282.556,83.963,10.99],[283.721,74.592,5.72]],
 65547:[[304.3,28.2,8.41]],65548:[[320.8,36.2,8.48]],
 65549:[[337.922,35.952,5.65]],59265:[[343.14,-40.233,8.41]],59266:[[354.43,-25.834,8.34]]
}
function roofHeight(b,x,z){
 let top=-Infinity
 for(let i=0;i<b.ii;i+=3){
  const a=b.i[i],v=b.v
  if(b.n[4*a+1]<11)continue
  const A=a*5,B=b.i[i+1]*5,C=b.i[i+2]*5
  const u=v[B]-v[A],w=v[C]-v[A],s=v[B+2]-v[A+2],t=v[C+2]-v[A+2]
  const det=u*t-w*s
  if(Math.abs(det)<.0009)continue
  const X=x-v[A],Z=z-v[A+2],p=(X*t-w*Z)/det,q=(u*Z-X*s)/det
  if(p<0||q<0||p+q>1)continue
  top=Math.max(top,v[A+1]+p*(v[B+1]-v[A+1])+q*(v[C+1]-v[A+1]))
 }
 return top
}
function inspect(id,b,l){
 for(const [u,v,h] of roofs[id]){
  const height=roofHeight(b,...point(f,u,v))
  assert(Math.abs(height-h)<.16,'Roof at '+[id,l,u,v]+' expected '+h+' got '+height)
 }
 for(const [u,v,a,x,y,z]of targets[id]||[]){
  const d=surface(b,f.sub(u,v,a),x,y,z+.17)
  assert(Math.abs(d-z)<.004,'Covered window or sign at '+[id,l,u,v,x,y,z,d])
 }
}
const triangles=checkSiteFaces(calPark,data,localSites,inspect)
console.log({sites:ids.length,steps,seats:seats.length,diners:diners.length,cars:cars.length,triangles})
