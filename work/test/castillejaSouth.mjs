import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {building} from '../src/block.js'
import {World} from '../src/world.js'
import {facing} from '../src/porchFrame.js'
import {M} from '../src/palette.js'
import {checkMesh,checkPaving,follow} from './siteSurvey.js'
import {checkFences,outAndBack} from './southgateWalk.js'
import {box} from './parkedCars.mjs'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const streetTrees=()=>data.t.filter(t=>t[6]===1&&t[0]> -320&&t[0]< -317&&t[1]>1503&&t[1]<1559)
                            .map(t=>t.slice(0,2))
const trunks=streetTrees()
const w=new World(data,null),g=w.nav
assert.deepEqual(streetTrees(),trunks,'street tree moved to make way for a drive')
const rows=new Map(data.b.map(row=>[row[0],row]))
const north=49879,garage=67010,court=49878
let trips=0,contacts=0
function route(points,pad=.357,limit=.041){
 contacts+=outAndBack(g,points,pad,limit)
 trips+=2
}
function at(id,x,z){
 const [u,,v]=facing(null,rows.get(id)).p(x,0,z)
 return [u,v]
}

// Two continuous lines from the next crossing past both gates.
route([[-317.184,1494],[-317.212,1567]],.46)
route([[-322.421,1494],[-322.441,1567]],.571)
for(const [id,z,width] of [[north,1519.31,3.06],[garage,1535.9,4.889],[court,1556.11,3.451]]){
 const cuts=g.aprons.filter(p=>p[7]===id)
 assert.equal(cuts.length,1,'missing or doubled curb opening '+id)
 const [x,Z,u,v,half,depth]=cuts[0]
 assert(Math.abs(Z-z)<.051&&2*half>width&&depth>1.77)
 for(const a of [-1,0,1]){
  const p=t=>[x+u*a-v*t,Z+v*a+u*t]
  route([p(-.39),p(depth+.983)])
 }
}

// A separate raised pedestrian walk and a closed timber drive gate.
assert(!g.occupied(-309.75,1514.75,.118),'tree touches the raised walk')
assert(g.occupied(-310.132,1513.872,.061),'tree missing from the lawn')
for(const offset of [-.231,0,.231]){
 const points=[at(north,1.779+offset,10.56),at(north,1.779+offset,-.06)]
 route(points,.339,.153)
 const tread=follow(g,points,.339,.153)
 assert.deepEqual([...new Set(tread.map(h=>Math.round(h*1000)))],[139,288,434,579])
}
route([[-320.809,1519.315],[-308.602,1519.218]])
route([[-317.12,1505.5],[-312.603,1505.49],[-312.01,1504.214],[-307.38,1504.159]])

// Pass on either side of the parked car, then turn behind the tall hedge.
route([[-320.732,1534.218],[-317.449,1534.289],[-313.653,1533.861],[-309.377,1533.476]])
route([[-317.051,1537.537],[-312.141,1537.385],[-309.117,1538.712]])
route([[-317.197,1532.42],[-311.94,1532.001],[-311.94,1528.644],[-310.006,1528.613]],.357,.161)
assert(Math.abs(g.height(...at(garage,-5.547,1.668))-.303)<.001)

// The twin gables face an unbroken lawn. The walk comes in from the
// right via the driveway. Leave room to continue past the car.
route([[-317.151,1541.634],[-312.665,1542.238],[-312.665,1549.498],
       [-311.971,1552.173],[-310.791,1552.182]],.357,.134)
route([[-317.16,1556.101],[-315.173,1556.202],[-315.063,1555.03],
       [-312.151,1555.063],[-312.172,1552.214],[-310.791,1552.192]],.357,.134)
route([[-320.371,1556.172],[-315.431,1556.112],[-315.169,1555.079],
       [-309.106,1555.151],[-306.61,1556.027]])
assert(Math.abs(g.height(...at(court,6.603,.659))-.275)<.001)
for(const [x,z] of [[-315.3,1525.778],[-313.66,1522.01],[-312.94,1539.291],[-312.63,1557.918]])
 assert(g.occupied(x,z,.026),'walked through hedge '+[x,z])
for(const [x,z] of [[-314.933,1560.35],at(court,6.603,0),at(court,7.865,0)])
 assert(g.inside(x,z)&&g.occupied(x,z,.339),'walked through wall or arch '+[x,z])

const runs=[
 [north,-308.079,1518.365],[north,-308.079,1520.091],[north,-302,1521.62],
 [north,-306.692,1504.019],[garage,-307.959,1538.632],[garage,-301.51,1539.91],
 [court,-307.976,1540.361],[court,-306.056,1555.593],[court,-306.056,1557.421]
]
checkFences(g,rows,runs)

for(const [id,limits,height,budget,paving] of [
 [north,[-319,1502,-285,1522],7.22,10400,
  [[1.779,9.317],[1.779,8.898],[1.779,4.186],[1.779,.831],[5.271,7.217],[5.271,-3.731]]],
 [garage,[-319,1521,-285,1541],7.61,7200,
  [[-5.547,1.624],[-5.547,2.379],[-4.186,3.314],[-1.213,1.641],[1.272,6.494]]],
 [court,[-319,1539,-292,1562],6.451,18300,
  [[6.603,.663],[6.603,1.671],[7.966,2.274],[10.637,.428],[10.661,-3.413]]]
]){
 const row=rows.get(id)
 checkMesh(id,building,row,limits,height,budget,[])
 const points=paving.map(([x,z])=>[...at(id,x,z),M.CONCRETE,.008])
 if(id!==north){
  const cars=w.life.list.filter(([x,z])=>x> -316.1&&x< -309&&z>limits[1]+.9&&z<limits[3]-.89)
  assert.equal(cars.length,1,'expected one car at '+id)
  const {f,l,w:width,y}=box(cars[0])
  for(const a of [-.5,.5])for(const b of [-.5,.5]){
   const [x,,z]=f.p(l*a,0,width*b)
   assert(Math.abs(g.height(x,z)-y)<.007,'car off drive at '+[id,x,z])
   points.push([x,z,M.CONCRETE,.006])
  }
 }
 checkPaving(g,[[building,row]],points,h=>h+.175)
}
console.log('Castilleja',trips,'trips,',contacts,'contacts,',runs.length,'fence sections, three mesh levels')
