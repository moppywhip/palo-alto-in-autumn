import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {World} from '../src/world.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {checkSite,checkPaving,follow} from './siteSurvey.js'
import {checkBatchFaces} from './planeFaces.js'
import {surface,roofClearance} from './surface.js'

setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync('geo/world.json')),w=new World(data),g=w.nav
const north=48105,bryant=48106
const find=id=>data.b.find(r=>r[0]===id)
assert(!find(48107),'duplicate square polygon across surveyed garage')
assert.equal(data.b.filter(r=>r[0]===bryant||r[0]===north).length,2)
checkSite(data,bryant,[178.553,2471.04,211.846,2486.519],8.218,8840,['2257'])
checkSite(data,north,[174.683,2448.99,211.989,2474.96],[13.104,13.23,13.23],10700,['310'])
// Check the silhouette, door, upstairs glass and side windows rather
// than assuming an accessible landing also has an unobstructed view.
const probes=[
 [bryant,[
  [187.984,2480.907,Math.PI/2,.132,1.62,2.44,.094,.113],
  [186.28,2477.353,Math.PI/2,-.311,1.93,1.77,.019,.034],
  [186.826,2478.182,Math.PI/2,.954,5.061,1.32,.013,.031],
  [205.039,2483.9715,Math.PI/2,-.222,1.34,1.38,.055,.072],
  [189.794,2481.95,0,.071,1.387,1.01,.05,.065]]],
 [north,[
  [193.386,2460.08,Math.PI,.16,1.672,1.73,.12,.139],
  [207.297,2461.768,Math.PI,-.153,1.236,.955,.064,.089],
  [187.55,2462.62,Math.PI/2,.151,4.154,3.81,.03,.111],
  [200.494,2459.435,Math.PI,.189,1.67,3.17,.031,.132]]]
]
let rays=0,samples=0
for(let l=0;l<=2;l++)for(let [id,views]of probes){
 const b=new Batch()
 b.growth=[]
 building(b,find(id),l)
 if(id===bryant){
  checkBatchFaces(b,l,'2257 Bryant')
  const materials=new Set()
  for(let i=0;i<b.vi;i++)if(b.v[i*5]<182.05)materials.add(b.n[4*i+3])
  assert(materials.has(M.MILLPOND)&&materials.has(M.SPILLWAY),'missing pool or falling water')
 }
 assert.equal(roofClearance(b,new Frame(null),2.23),null)
 for(const [x,z,a,u,y,reach,lo,hi]of views){
  const depth=surface(b,new Frame(null,x,z,a),u,y,reach)
  assert(depth>=lo&&depth<hi,'facade '+[id,l,x,z,y,depth])
  rays++
 }
}
function tour(route,last){
 for(let path of [route,route.slice().reverse()]){
  const ys=follow(g,path)
  if(last)assert.deepEqual([...new Set(ys)],path===route?last:last.slice().reverse())
  samples+=ys.length
 }
}
for(let s of [-.203,0,.203]){
 const route=[[178,2481.138],[181.018,2481.138],[181.018,2479.704],[184.52,2479.013],
  [185.555,2479.021],[185.562,2480.904],[187.49,2480.904]]
 tour(route.map(([x,z])=>[x+s*.426,z+s]),[.139,.145,.255,.366,.477])
 tour([...route.slice(0,4),[185.571,2479.021],[185.571,2475.107]]
  .map(([x,z])=>[x+s*.426,z+s]),[.139,.145,.255,.366,.477])
 tour([[187.304+s,2480.904],[187.33+s,2484.187],[204.47,2484.12+s]],[.477,.366,.255,.145])
 const curved=[[187.631,2450.628],[187.534,2452.916],[187.79,2454.109],[188.578,2455.048],
  [189.546,2455.534],[191.518,2456.018],[192.454,2456.482],[193.368,2457.319],[193.386,2459.623]]
 tour(curved.map(([x,z])=>[x+s,z]),[.139,.156,.244,.332,.421])
}
for(let x of [177.829,178.098,178.357])tour([[x,2451.806],[x,2488.241]])
for(let x of [206.716,207.241,207.756])tour([[x,2446.932],[x,2461.053]])
for(const [x,z] of [[207,2484.12],[207,2481.23],[181.679,2476.166],[180.985,2477.261]])
 assert(g.inside(x,z)||g.occupied(x,z,.16),'absent garage or fountain '+[x,z])
// A closed wooden driveway gate and a separate pedestrian gap.
tour([[176.19,2484.325],[179.083,2484.325]])
assert(g.occupied(179.669,2484.325,.231))
for(let [x,z]of [[176.65,2470.53],[176.75,2455.63],[176.74,2463.22],[176.71,2477.72],
 [181.917,2481.416],[185.961,2472.435],[186.047,2482.033]])assert(g.occupied(x,z,.157),'missing collision '+[x,z])
const aprons=g.aprons.filter(k=>[north,bryant].includes(k[7]))
assert.equal(aprons.length,2)
for(const [x,z,u,v,w,d]of aprons){
 for(let a of [-w+.455,0,w-.455]){
  const p=x+u*a,q=z+v*a
  tour([[p,q],[p-d*v,q+d*u]])
 }
}
checkPaving(g,[[building,find(bryant)],[building,find(north)]],[
 [193.314,2458.751,M.BRICKWALK],[193.614,2458.325,M.BRICKWALK],[193.315,2457.967,M.BRICKWALK],
 [189.901,2455.615,M.BRICKWALK],[207.681,2459.059,M.AGGREGATE],[179.666,2484.232,M.CONCRETE],
 [185.586,2474.973,M.CONCRETE],[185.586,2477.327,M.CONCRETE],[187.472,2482.416,M.CONCRETE],
 [204.713,2484.131,M.CONCRETE],[184.353,2479.152,M.CONCRETE],[184.77,2479.152,M.CONCRETE],[187.083,2481.297,M.CONCRETE]
])
console.log({sites:2,samples,rays,aprons:aprons.length})
