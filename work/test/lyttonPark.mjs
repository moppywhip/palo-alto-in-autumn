import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {localSites} from '../src/localSites.js'
import {checkMesh,checkSite,follow} from './siteSurvey.js'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav
checkSite(data,900002,[-242.6,-298.8,-225.15,-284.221],6.1,2980,[])
const extras=[]
localSites[900002].extra(world,(x,z,f,p)=>extras.push([f,p]))
checkMesh('garden at the bend',...extras[0],[-258.21,-322.51,-224.9,-280.87],[.62,.62,.79],1820,[])
checkMesh('park approach',...extras[1],[-269.56,-304.58,-225.12,-247.06],[.18,.78,.74],1510,[])
assert(g.inside(-240.94,-296.213)&&g.inside(-230.829,-285.018)&&g.inside(-232.954,-292.55))
assert(!g.inside(-241.531,-291.983))
for(let level of [0,1,2]){
 const b=new Batch()
 localSites[900002].draw(b,null,level)
 const mats=new Set()
 for(let j=3;j<4*b.vi;j+=4)mats.add(b.n[j])
 assert(!mats.has(M.WINDOW)&&!mats.has(M.BLINDS))
 assert(mats.has(M.GROUND_FACE))
}
// From the press box along the rail fence, around the planting island
// and out to the bus turnaround. The grove returns to the Quarry path.
const line=[[-221.321,-416.948],[-221.08,-408.441],[-223.911,-405.213],[-224.364,-398.446],
 [-223.917,-389.362],[-223.57,-376],[-223.158,-372],[-223.182,-363],
 [-222.966,-341.777],[-222.825,-330.96],[-223.446,-324.607],
 [-228.804,-319.834],[-233.561,-318.433],[-241.243,-317.367],
 [-245.338,-314.974],[-245.669,-310.61],[-246.047,-305.483],[-249.247,-301.24],
 [-252.454,-292.254],[-250.279,-286.438],[-247.481,-284.514],
 [-246.22,-279.002],[-243.342,-275.073],[-238.375,-270.702],[-237.849,-266.333],[-237.839,-261.344]]
const grove=[[-248.873,-285.418],[-253.108,-283.457],[-258.704,-282.752],[-266.416,-282.079],[-274.249,-282.162],
 [-282.536,-283.203],[-287.892,-284.049],[-293.451,-284.049],[-298.181,-283.695],[-302.348,-283.812],
 [-306.218,-285.224],[-308.064,-286.694],[-311.44,-290.042],[-315.028,-292.59],[-317.14,-293.058],[-318.317,-293.002]]
for(const lineOfTravel of [line,grove]){
 const h=follow(g,lineOfTravel,.488,.022)
 assert(h.every(v=>v>.12&&v<=.146),'gap in the trail')
}
assert.equal(g.here({x:-250.231,z:-286.924}),'El Camino Park')
assert.equal(g.here({x:-237.83,z:-261.344}),'Palo Alto Transit Center')
for(const t of data.t){
 const [x,z]=t
 if(x> -315&&x< -220&&z> -411&&z< -263)
  assert.equal(g.skin(x,z),0,'trunk crosses pavement or playing field at '+[x,z])
 if(x> -316&&x< -228&&z> -409&&z< -321)
  assert(!(x===-282||x===-263.8||x===-245.6),'inventory row inside the diamond')
}
const seats=new Set([...world.benches.values()].flat().filter(s=>s.site==='El Camino Park'))
assert.equal(seats.size,10)
const walker=new Walker(world)
for(const s of seats){
 const x=s.x+s.u*.781,z=s.z+s.v*.781
 assert(Math.abs(s.base-g.height(x,z))<.003)
 Object.assign(walker.p,{x,z,y:s.base+1.68,a:s.center,b:0})
 assert.equal(walker.bench,s)
 assert(walker.sit())
 assert(Math.abs(walker.seat.y-1.389)<.001)
 walker.sit()
 assert(!walker.seat)
 assert.equal(walker.p.x,x)
 assert.equal(walker.p.z,z)
}
console.log({publicSeats:seats.size,pathStations:line.length+grove.length})
