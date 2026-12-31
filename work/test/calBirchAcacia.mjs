// Grant sidewalk, Acacia court and the seated view of the new entry.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {nearBench,seatApproach} from '../src/benches.js'
import {localSites} from '../src/localSites.js'
import {cal,local} from '../src/calBirchPlan.js'
import {surface} from './surface.js'
import {checkSiteFaces} from './planeFaces.js'
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const ids=[2200231],sites=ids.map(id=>localSites[id])
let steps=0
const where=({x,z})=>local(x,z).map(t=>+t.toFixed(3))
function travel(points,start){
 const q=f.sub(...points[0]),p=start||{x:q.x,z:q.z}
 if(!start)g.stream.spawn(p,false)
 for(let [u,v]of points.slice(1)){
  const {x,z}=p,end=f.sub(u,v),n=Math.ceil(Math.hypot(end.x-x,end.z-z)/.061)
  const du=(end.x-x)/n,dv=(end.z-z)/n
  for(let j=1;j<=n;j++){
   const y=g.floor(p)
   g.move(p,du,dv)
   const h=g.floor(p)
   assert(Math.hypot(p.x-x-j*du,p.z-z-j*dv)<.021,'Blocked at '+where(p)+' toward '+[u,v])
   assert(Math.abs(y-h)<.059,'Step at '+[where(p),y,h])
   steps++
  }
 }
 return p
}
function both(points){
 for(let path of [points,points.slice().reverse()])assert(!travel(path).deck)
}
const routes=[
 [[125.748,210.158],[127.983,209.139],[160.341,209.131],[184.411,209.124],[229.885,209.161],[232.319,209.363]],
 [[123.625,214.928],[124.184,211.83],[126.437,209.711],[131.835,208.991]],
 [[227.124,209.063],[232.967,209.243],[235.183,210.396],[236.373,212.352],[236.452,222.381]],
 [[182.275,208.325],[182.241,220.164]],
 [[180.756,208.621],[180.713,215.532],[181.274,218.682],[182.275,220.193]],
 [[183.939,208.772],[184.014,216.352],[183.135,219.426],[182.135,220.13]],
 [[181.441,218.766],[180.623,216.469],[180.704,214.123],[182.647,213.259],[184.277,215.741]],
 [[128.442,208.888],[131.892,210.023],[131.732,214.832],[129.471,215.207]],
 [[138.512,208.547],[140.376,211.293],[140.481,215.912]],
 [[146.732,208.607],[147.338,210.716],[148.639,211.795]],
 [[157.453,208.956],[157.817,212.036]],
 [[204.116,208.452],[203.676,212.093]],
 [[215.069,208.867],[215.343,212.121]],
 [[225.08,209.379],[225.056,213.061],[227.184,213.066],[228.365,215.683],[228.143,217.763]],
 [[233.892,210.897],[235.186,212.615],[234.954,217.522],[231.758,218.311]]
]
for(let line of routes)both(line)
const seats=g.seatRows.filter(s=>s.site==='Acacia at 231 Grant')
assert.equal(seats.length,6)
for(let s of seats){
 const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d}
 assert.equal(nearBench(world,p),s,'Missing seat approach at '+where(s))
 assert(Math.abs(g.floor(p)-s.base)<.007,'Ground at '+where(p))
 assert(!g.occupied(p.x,p.z,.248)&&!g.inside(p.x,p.z))
 const forward=local(p.x+u*.622,p.z+v*.622)
 travel([where(p),forward],p)
}
function inspect(id,b,l){
 const entrance=f.sub(182.25,221.37,Math.PI)
 for(let [u,y,d]of [[.183,3.197,.161],[.467,1.886,.118],[.279,3.783,1.627]]){
  const hit=surface(b,entrance,u,y,1.988)
  assert(Math.abs(hit-d)<.005,'Obscured entry at '+[l,u,y,hit])
 }
}
const triangles=checkSiteFaces(sites,data,localSites,inspect)
console.log({sites:sites.length,steps,seats:seats.length,triangles})
