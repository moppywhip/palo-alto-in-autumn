// Crossing from both paths must leave the creek deck and return to it
// without snapping onto the lower bank or walking through a tree.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame,inside} from '../src/mesh.js'
import {checkSiteFaces} from './planeFaces.js'
import {specs} from '../src/motors.js'
import {willow} from '../src/creekPlan.js'
import {localSites} from '../src/localSites.js'
import {willowApproach} from '../src/willowApproach.js'

const data=JSON.parse(readFileSync('geo/world.json')),world=new World(data),g=world.nav
const ids=[57438,57487,2200677,2208984,2208999,57470,57472,57469,57467,57471,57468,2700339,57436,57466,57437]
assert.deepEqual(willowApproach.map(s=>s.id).sort(),ids.slice().sort())
const pathFrame=new Frame(null,363,-740,-.51)
const point=(p,u,v)=>{
 const [x,,z]=p.p(u,0,v)
 return [x,z]
}
let samples=0,cars=0,aprons=0
function travel(points,minimum=.92,low=-.027){
 for(const path of [points,points.slice().reverse()]){
  const [x,z]=path[0],p={x,z}
  g.stream.spawn(p,false)
  let high=0
  for(const [X,Z] of path.slice(1)){
   const a=p.x,b=p.z,n=Math.ceil(Math.hypot(X-a,Z-b)/.127)
   for(let j=0;j<n;j++){
    const y=g.floor(p)
    g.move(p,(X-a)/n,(Z-b)/n)
    const drift=Math.hypot(p.x-a-(X-a)*(j+1)/n,p.z-b-(Z-b)*(j+1)/n)
    assert(drift<.061,'Path obstruction at '+[p.x,p.z])
    const Y=g.floor(p)
    assert(Y>low&&Math.abs(Y-y)<.158,'Height jump at '+[p.x,p.z,y,Y])
    high=Math.max(high,Y)
    samples++
   }
  }
  assert(high>=minimum,'Path did not reach the expected level at '+[x,z,high,minimum])
 }
}
const start=[willow.point(-1),willow.point(willow.length+1),[346.1,-731.49]]
const end=[[378.58,-748.14],[381.2,-750.03]]
travel([...start,[358.41,-734.64],[363.33,-736.98],...end])
travel([...start,...[[-10.15,.071],[-5.04,-2.167],[-1.595,-3.079],[2.07,-2.488],
 [7.081,-1.337],[11.827,-.143],[15.79,.569]].map(p=>point(pathFrame,...p)),...end])
// From both directions along the bend, up each front stair, through the
// narrower lane beside the closed gate and down to the two garage doors.
travel([[256.58,-716.252],[265,-716.973],[282.419,-716.763],[291.255,-716.79],
 [293.21,-715.662],[294.11,-714.466],[294.08,-700.23],[294.088,-650.38]],.139)
travel([[294.12,-702.5],[289.986,-702.49]],.583)
travel([[265.39,-716.993],[265.36,-712.606]],.477)
travel([[294.11,-672.694],[291.649,-672.81],[289.14,-674.034],[287.39,-674.166]],.273)
travel([[294.05,-676.317],[286.423,-677.817],[277.353,-677.715],[269.33,-677.629]],.149)
travel([[294.09,-696.31],[289.78,-696.29],[281,-696.127],[278.146,-695.783],[276.183,-695.273],
 [275.427,-694.899],[275.307,-690.355],[275.182,-685.34]],.143)
travel([[294.083,-652.431],[288.017,-652.436]],1.143)
travel([[294.081,-661.315],[289.102,-661.452],[278.697,-661.561],[270.827,-661.683]],.152)
// At the next pair of curb cuts the two paths go in opposite vertical
// directions. At the bottom of the ramp a closed grille stops movement.
travel([[223.322,-699.777],[228.773,-702.656],[237.792,-707.333],[245.97,-711.722],
 [249.605,-713.682],[253.34,-715.304],[256.58,-716.252]],.139)
travel([[236.67,-706.869],[236.645,-696.396]],1.524)
travel([[230.658,-706.121],[231.911,-703.671],[231.911,-696.114]],.139,-.944)
travel([[243.421,-713.252],[245.729,-708.555],[245.838,-700.882],[246.54,-694.831]],.139)
assert(g.height(231.91,-696.114)<-.871&&g.occupied(231.91,-695.35,.264))
assert(g.inside(247.58,-668.152)&&g.occupied(244.31,-666.971,.32))
assert(g.groundCuts.some(rows=>rows.some(([kind,p,...holes])=>
 kind===0&&inside(231.913,-698.379,p)&&holes.some(h=>inside(231.913,-698.379,h))
)),'Garage descent is covered by a terrain tile')
for(let p of [[244.312,-714.982],[229.57,-709.358],[236.647,-703.446],[245.74,-704.599],[299.7,-656.4],[299,-721],[299.6,-705.3],[299.8,-690.4],[299.3,-670.2],[265.2,-722.3],[291,-720.7],
 [294.36,-701.9],[294.16,-694.57],[287.66,-676.71],[377.07,-747.72],[367.55,-742.1],[345,-730.98],
 [383,-751],[390,-758],[409,-767],[384,-748],[373.31,-729.51],[500.72,-778.66],[434.52,-759.11]]){
 assert(!g.occupied(...p,.328),'Blocked street view at '+p)
}
for(let [x,z,u,v,w,d,wing,id]of g.aprons){
 if(!ids.includes(id))continue
 for(let a of [0,w-wing-.15,-w+wing+.15]){
  let h=0
  for(let j=0;j<19;j++){
   const k=d*j/19,H=g.height(x+a*u-v*k,z+a*v+u*k)
   assert(H>=h-.002&&H-h<.033,'Apron at '+[id,x,z,a,k,h,H])
   h=H
  }
  assert(h>.122)
 }
 aprons++
}
assert.equal(aprons,10)
const redwoods=data.t.filter(t=>t[0]>469&&t[0]<478&&t[1]>-717&&t[1]<-710&&t[3]>30)
assert.equal(redwoods.length,2)
assert(redwoods.every(t=>t[2]===4))
for(const [x,z,a,k,,y]of world.lotCars){
 if(x<249||x>537||z> -646||z< -852)continue
 const f=new Frame(null,x,z,a),[,w,,axles]=specs[k]
 for(let u of [-1,1])for(let v of [-1,1]){
  const p=point(f,u*axles/2,v*(w/2-.129))
  assert(Math.abs(y-g.height(...p))<.008,'Wheel height at '+p)
 }
 cars++
}
assert(cars>=83)

const triangles=checkSiteFaces(willowApproach,data,localSites)
console.log({sites:ids.length,samples,aprons,cars,triangles})
