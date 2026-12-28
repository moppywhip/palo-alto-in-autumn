import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {passageAt} from '../src/under.js'
const world=new World(JSON.parse(readFileSync('geo/world.json')),null),g=world.nav
let n=0
function walk(x,z,X,Z,lower=false){
 let N=Math.ceil(Math.hypot(x-X,z-Z)*13),p={x,z,cut:lower?passageAt(x,z):null}
 let last=g.floor(p)
 for(let i=0;i<N;i++){
  g.shift(p,(X-x)/N,(Z-z)/N)
  assert.ok(!g.inside(p.x,p.z),'through a building near '+[p.x,p.z])
  let y=g.floor(p)
  assert.ok(Math.abs(y-last)<.18,'step in the sidewalk at '+[p.x,p.z,last,y])
  assert.ok(Math.abs(p.x-x-(X-x)*(i+1)/N)<.02&&Math.abs(p.z-z-(Z-z)*(i+1)/N)<.02,'obstruction near '+[p.x,p.z])
  last=y;n++
 }
 return p
}
for(let s of [-1,1]){
 const z=9.312*s
 let east=walk(-205,z,-93.557,z,true)
 assert.equal(east.cut,null)
 const west=walk(east.x,east.z,-205,z)
 assert.ok(west.cut&&g.floor(west)<-5,'must stay under the railway')
 assert.ok(g.occupied(-148,s*10.44,.22,true))
 assert.ok(!g.occupied(-131.128,s*10.44,.22,true),'the rail must end before University')
}
const line=world.data.b.find(t=>t[0]===67646)[4]
for(let clearance of [.91,1.25,1.59])for(let j=0;j<20;j+=2){
 const [x,z,X,Z]=line.slice(j,j+4)
 const k=clearance/Math.hypot(x-X,z-Z),a=(z-Z)*k,b=(X-x)*k
 walk(x+a,z+b,X+a,Z+b)
}
walk(-91.043,-15.417,-92.094,-17.233)
walk(-92.094,-17.233,-92.094,-50.416)
walk(-92.094,-50.416,-95.582,-50.416)
assert.ok(g.inside(-96.733,-50.416))
assert.ok(g.occupied(-96.544,-50.416,.286))
const court=[[-139.395,31.024],[-137.505,33.656],[-135.666,36.157],
 [-133.357,39.156],[-130.343,42.811],[-127.913,45.448],[-126.219,47.142],[-125.211,47.855],[-121.629,48.201]]
for(let path of [court,[...court].reverse()])for(let j=1;j<path.length;j++)walk(...path[j-1],...path[j])
console.log(n,'clear steps on the through sidewalks, office arcade and High Street return')


// The open planting sites belong to the island. The two former
// sidewalk positions and the traffic lanes should now be clear.
for(let [x,z] of [[-119.89,8.54],[-104.65,-8.54]]){
 assert(!g.occupied(x,z,.28,true)&&g.height(x,z)>.147)
}
for(let [x,z] of [[-114.24,-.11],[-107.95,-.06]]){
 assert.equal(g.height(x,z),.153)
 assert(g.occupied(x,z,.28,true))
}
for(let d of [-1,1])for(let x=-124;x< -99;x+=.25){
 assert.equal(g.height(x,d*2.92),0)
 assert(!g.occupied(x,d*2.92,.32,true))
}
