import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {building} from '../src/block.js'
import {localSites} from '../src/localSites.js'
import {Batch,Frame} from '../src/mesh.js'
import {M,pi} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {surface} from './surface.js'
import {checkSite,checkPaving,checkMesh,follow} from './siteSurvey.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const trees=data.t.filter(([x,z])=>x>-44&&x<42&&z>656&&z<695)
const probe=structuredClone({b:data.b.filter(r=>[51609,51622,51631,67636].includes(r[0])),t:trees})
for(let id of [51609,51622,67636])localSites[id].prepare(probe)
assert.deepEqual(probe.t,trees)
setPrinter(()=>[0,0,1,1])
const {nav:g}=new World(data)
const row=id=>data.b.find(r=>r[0]===id)
checkSite(data,51622,[8.751,656.524,41.338,670.266],7.87,9870,['945'])
checkSite(data,51609,[-31.221,659.72,-8.751,674.952],3.622,28300,['948'])
checkSite(data,67636,[-43.561,659.682,-9.137,694.758],4.506,18900,['181','ADDISON AVENUE'])
checkMesh(51631,building,row(51631),[-32.849,667.467,-11.21,696.215],[7.088,7.497,7.497],13600,[])
checkMesh(51610,building,row(51610),[7.214,644.08,40.061,657.061],5.243,4230,['941'])
checkMesh(51623,building,row(51623),[7.02,664.703,25.606,671.289],4.169,6910,['Village','Cobbler'])

let samples=0,rays=0,paving=0
for(const [id,z,w] of [[51622,662.112,1.491],[51609,665.391,2.69]]){
 const cut=g.aprons.find(a=>a[7]===id)
 assert(cut&&Math.abs(cut[1]-z)<.01&&cut[4]>=w)
 assert(g.height(cut[0],z)<.037)
}
for(const [x,z,X,Z,r=.339] of [
 [7.453,654.12,7.453,671.99],[-7.617,657.13,-7.617,672.38],
 [4.586,662.112,19.017,662.112],[-4.535,665.391,-14.027,665.391],
 [7.381,659.615,19.214,659.615],[7.516,662.979,19.073,662.979],
 [-7.501,667.552,-16.076,667.552],[-31.356,695.57,-31.356,669.22],
 [-31.326,669.107,-26.399,669.107],[-27.327,669.61,-27.327,668.283],
 [-22.106,670.27,-17.891,670.27],[-27.356,695.728,-27.356,683.596,.318],
 [-27.356,683.596,-25.409,683.596],[-7.413,671.876,-7.413,688.364],
 [-36.738,695.591,-12.048,695.591]
]){
 for(let s of [-.137,0,.137]){
  const dx=x===X?s:0,dz=z===Z?s:0
  samples+=follow(g,[[x+dx,z+dz],[X+dx,Z+dz]],r,.05).length
 }
}
for(let s of [-.11,0,.11]){
 const through=[[-31.32,695.562],[-31.32,685.146],[-32.8,682.67],[-34.419,678.601],
  [-35.813,673.535],[-38.817,663.511]]
 samples+=follow(g,through.map(([x,z])=>[x+s,z]),.339,.05).length
 const garden=[[-27.303,694.11],[-27.333,692.036],[-27.343,683.593],[-26.692,681.611],
  [-26.518,679.25],[-26.381,677.719],[-26.023,676.51],[-25.321,675.297],
  [-25.26,674.173],[-24.61,673.412],[-24.543,671.154],[-24.329,670.254]]
 const walk=follow(g,garden.map(([x,z])=>[x+s,z]),.324,.048)
 samples+=walk.length
 assert(walk.every(y=>Math.abs(y-.145)<.0031),'uncovered section of the path at 181')
 const path=[[-15.141,667.552],[-16.127,667.561],[-16.447,667.804],
  [-16.619,668.746],[-16.822,669.372],[-17.486,670.249],
  [-17.203,670.914],[-17.274,671.914]]
 const floor=follow(g,path.map(([x,z])=>[x+s,z]),.31,.048)
 samples+=floor.length
 assert(floor.every(y=>Math.abs(y-.142)<.001),'uncovered section of the path at 948')
}
for(let [x,z] of [[-15.393,666.361],[-15.389,668.767],[-20.683,671.513],
 [-19.764,664.117],[-16.643,666.483],[-18.396,671.981],
 [-25.852,693.89],[-27.974,692.931],[-26.557,691.26],[-24.511,683.552],
 [-32.98,672.514],[-9.326,686.471],[-17.411,693.988],[-43.314,680.529],[-36.124,659.881],
 [19.723,662.694],[20.112,659.385],[18.12,657.138],[18.817,664.103]]){
 assert(g.occupied(x,z,.164)||g.inside(x,z),'missing barrier '+[x,z])
}
for(let [id,locations,kind] of [
 [51622,[[9.244,657.997],[13.986,663.788],[16.601,659.945],[19.034,662.109],[10.719,662.442]],M.CONCRETE],
 [51609,[[-9.49,667.63],[-11.043,664.114],[-13.971,663.152]],M.ROAD],
 [67636,[[-27.271,693.532],[-27.363,689.275],[-26.607,683.348],[-26.42,679.441],
  [-25.316,675.25],[-32.975,680.761],[-35.843,673.528],[-37.65,667.982]],M.CONCRETE],
 [51609,[[-15.571,667.658],[-16.558,668.241],[-17.269,671.689],[-22.42,670.385],[-26.873,668.564]],M.CONCRETE]
]){
 checkPaving(g,[[building,row(id)]],locations.map(p=>[...p,kind]))
 paving+=3*locations.length
}
// Cast into the mesh independently of the collision tests. A garage
// door across the wrong end would still close the same walls.
const faces=[
 [51622,19.878,659.501,pi/2,.341,1.332,.477,.061,.144],
 [51622,19.737,662.848,pi/2,.332,1.344,.278,-.053,.062],
 [51622,19.737,662.848,pi/2,-.508,1.332,.427,.061,.126],
 [51622,19.737,662.848,pi/2,.022,2.319,.318,.111,.152],
 [51609,-27.941,667.569,0,.217,1.431,.467,.053,.133],
 [51609,-19.64,673.014,pi,.118,2.011,.451,.125,.235],
 [51609,-15.408,667.564,-pi/2,-1.164,1.144,.421,.166,.269],
 [51609,-17.776,671.973,-pi/2,.106,.238,.218,-.059,.016],
 [51631,-17.545,690.065,.00427,-.438,2.51,.228,.096,.156],
 [51631,-11.705,681.545,-pi/2-.00176,3.736,2.613,.209,.096,.156],
 [51631,-12.98,681.389,-pi/2,.549,5.151,.231,.096,.156],
 [67636,-26.949,693.897,0,.792,1.473,.336,-2.849,-1.256]
]
for(let l=0;l<3;l++){
 for(let id of [51622,51609,51631,67636]){
  const mesh=new Batch()
  mesh.growth=[]
  building(mesh,row(id),l)
  for(let [key,x,z,angle,u,y,limit,a,b] of faces){
   if(key!==id)continue
   const hit=surface(mesh,new Frame(null,x,z,angle),u,y,limit)
   assert(hit>=a&&hit<=b,'missed face '+[id,x,z,u,y,l,hit])
   rays++
  }
  if(id!==67636)continue
  const gate=new Frame(null,-26.949,693.897)
  const leaf=gate.sub(.916,-1.222,1.206).sub(-.926,0)
  const port=new Frame(null,-35.795,673.72,-.3015)
  // A stray solid wall in front of either opening would hide the view
  // despite the clear navigation checks through both gates.
  for(let y of [.739,1.632]){
   for(let x of [-.58,-.42,-.216])assert(surface(mesh,gate,x,y,.438)<-3.13)
   for(let x of [-1.145,0,1.275])assert(surface(mesh,port,x,y,1.436)<-11.4)
   rays+=6
  }
  const plaque=surface(mesh,leaf,.012,1.92,.198)
  assert(Math.abs(plaque-(l?.085:.0415))<.003)
  rays++
 }
}
console.log({samples,paving,rays})
