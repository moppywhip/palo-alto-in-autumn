import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {Walker} from '../src/walker.js'
import {Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {calYale,calYaleGuests} from '../src/calYale.js'
import {ash,atAsh} from '../src/calAshPlan.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert(data.oldPaloAlto,'Requires the California Avenue survey')
const world=new World(data),g=world.nav,f=ash(null)
for(const s of calYale){
 assert(data.b.some(b=>b[0]===s.id),'Missing surveyed outline for '+s.id)
 assert.equal(localSites[s.id],s)
}
const point=([x,z])=>f.sub(x,z)
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
let steps=0
function walk(route,peak=0,jump=.16){
 for(const path of [route,route.slice().reverse()]){
  const {x,z}=point(path[0]),p={x,z}
  g.stream.spawn(p,false)
  let high=g.floor(p)
  for(let k=1;k<path.length;k++){
   const {x,z}=point(path[k-1]),{x:X,z:Z}=point(path[k])
   const n=Math.ceil(Math.hypot(X-x,Z-z)/.073),dx=(X-x)/n,dz=(Z-z)/n
   for(let i=1;i<=n;i++){
    const h=g.floor(p)
    g.move(p,dx,dz)
    const y=g.floor(p)
    assert(Math.hypot(p.x-x-dx*i,p.z-z-dz*i)<.027,'Blocked at '+where(p)+' toward '+path[k])
    assert(y>-.002&&Math.abs(h-y)<=jump,'Abrupt rise at '+[where(p),h,y])
    high=Math.max(y,high)
    steps++
   }
  }
  assert(high+.0001>=peak,'Missed elevation '+peak+' from '+path[0])
 }
}
for(let route of [
 [[-214.821,8.508],[-248.341,8.508],[-290.951,8.012]],
 [[-215.262,-9.565],[-220.291,-7.693],[-260.526,-7.706],[-309.474,-8.145]],
 [[-214.797,-10],[-214.797,-64]],
 [[-214.797,-64],[-213.49,-72.191],[-213.49,-84.77],[-212.827,-87.507],[-213.45,-90.917],[-216.406,-91.88]],
 [[-213.201,-92.081],[-214.62,-90.4],[-221.489,-90.776],[-252.442,-91.051]],
 [[-214.291,-69.687],[-220.526,-69.687],[-220.575,-76.328],[-221.4,-77.32],[-222.587,-77.596],[-222.596,-78.829]],
 [[-213.112,-78.014],[-214.683,-78.014],[-219.732,-77.996],[-220.664,-78.251],[-222.394,-78.173],[-222.407,-78.849]],
 [[-214.724,12.412],[-214.527,15.622],[-214.527,21.012],[-214.902,22.231],[-214.902,46.681]],
 [[-214.873,17.942],[-214.213,17.942],[-214.213,21.276]],
 [[-214.828,28.076],[-214.83,30.43],[-214.268,30.449]],
 [[-214.902,46.681],[-215.683,49.818],[-215.683,77.663],[-215.51,84.311],[-215.495,95.111],[-215.617,108.895],[-215.403,123.391],[-215.586,133.155]],
 [[-215.446,82.011],[-216.479,81.465]],
 [[-215.524,107.146],[-224.916,107.159]],
 [[-215.487,130.403],[-216.97,130.051],[-217.247,129.748]],
 [[-215.517,132.952],[-226.457,132.951],[-227.526,130.61],[-235.597,130.559]],
 [[-235.573,130.559],[-235.473,129.183],[-238.435,129.205],[-238.365,130.437],[-249.647,130.419],[-262.228,130.442]],
 [[-296.96,5.239],[-296.96,8.434],[-296.996,86.215],[-296.645,115.245],[-262.117,115.221],[-262.119,106.764]],
 [[-296.949,67.754],[-284.53,67.8]],
 [[-296.783,95.715],[-262.969,96.734],[-260.736,96.747],[-260.611,90.336]],
 [[-286.883,37.301],[-288.744,39.996],[-288.794,45.845],[-291.038,47.268],[-296.97,47.208]],
 [[-248.244,8.571],[-248.244,36.509],[-287.441,36.509],[-287.441,21.257],[-248.244,21.257]],
 [[-241.43,-8.729],[-241.43,-63.492],[-239.571,-64.123],[-239.48,-68.957],[-220.125,-68.369]],
 [[-228.98,8.309],[-228.98,13.831]],
 [[-231.231,8.306],[-231.231,11.658],[-233.743,11.658],[-233.743,13.687]],
 [[-237.126,8.424],[-237.126,11.779],[-236.592,11.777],[-236.592,13.735]],
 [[-290.786,-6.407],[-290.786,-10.667]],
 [[-261.424,-6.915],[-261.424,-39.012],[-306.021,-39.012]],
 [[-311.728,-8.662],[-311.624,-90.503]],
 [[-319.437,-49.592],[-307.247,-49.592],[-307.247,-51.771]],
 [[-318.105,-77.671],[-307.917,-77.671]],
 [[-279.116,-91.578],[-279.116,-49.387]],
 [[-179.829,-16.056],[-179.829,-51.883],[-180.111,-53.892],[-180.112,-56.074],[-179.846,-60.228]],
 [[-180.229,-37.558],[-179.632,-37.56],[-179.625,-33.734],[-176.166,-33.756]],
 [[-178.583,-30.698],[-179.737,-30.719],[-179.701,-20.947]]
])walk(route)
const visitors=[]
calYaleGuests(()=>assert.fail('Unexpected café patron in old town'),{})
calYaleGuests((q,x,z,a)=>visitors.push(q.sub(x,z,a)),data)
assert.equal(visitors.length,10)
for(const p of visitors){
 const matches=world.life.crowd.patrons.filter(t=>Math.hypot(t.x-p.x,t.z-p.z)<.053)
 assert.equal(matches.length,1,'Café visitor at '+where(p))
}
const siteNames=['Fambrini’s Cafe','El Camino and California, northbound','El Camino and California, southbound']
const available=new Set([...world.benches.values()].flat()),walker=new Walker(world)
const seats=g.seatRows.filter(p=>siteNames.includes(p.site))
assert.deepEqual(siteNames.map(n=>seats.filter(s=>s.site===n).length),[19,2,2])
// A gap in a row is not sufficient. Find each actual chair from
// the nearest public approach and check the way back on foot.
function reachable(x,z,nx,nz,u,v){
 const d=.102,c=(a,b)=>Math.round((a-x)/d)+Math.round((b-z)/d)*nx
 const at=i=>f.sub(x+i%nx*d,z+Math.floor(i/nx)*d)
 const reach=new Int8Array(nx*nz),stack=[c(u,v)]
 while(stack.length){
  const i=stack.pop()
  if(reach[i]||i<nx||i>=nx*(nz-1)||i%nx===0||i%nx===nx-1)continue
  reach[i]=-1
  const {x:X,z:Z}=at(i)
  if(g.inside(X,Z)||g.occupied(X,Z,.292))continue
  reach[i]=1
  for(const k of [i-1,i+1,i+nx,i-nx])if(!reach[k])stack.push(k)
 }
 return s=>{
  const [dx,dz,d]=seatApproach(s),p={x:s.x+dx*d,z:s.z+dz*d}
  assert.equal(nearBench(world,p),s,'Ambiguous seat near '+where(p))
  const i=c(...atAsh(p.x,p.z))
  for(let r=0;r<5;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){
   const k=i+a+nx*b
   if(reach[k]!==1)continue
   const h=at(k)
   if(nearBench(world,h)===s)return h
  }
 }
}
const ways=[reachable(-264,124,524,118,-215.657,132.949),
 reachable(-185,-35,117,133,-179.271,-32.531),reachable(-219,12,96,126,-214.369,17.441)]
for(const seat of seats){
 assert(available.has(seat),'Unused chair at '+where(seat))
 const p=ways[siteNames.indexOf(seat.site)](seat)
 assert(p,'Unreachable from street at '+where(seat))
 Object.assign(walker.p,{x:p.x,z:p.z})
 assert(walker.sit(),'Cannot sit at '+where(seat))
 assert.equal(walker.seat.site,seat.site)
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-p.x,walker.p.z-p.z)<.001)
}
const lotCars=[]
// The Cambridge decks and shops have their own layer-aware parking tests.
for(const id of [44644,67574,44343,44344,44345,44645,67575])localSites[id].extra?.({lotCars})
assert.equal(lotCars.length,119)
for(const [x,z,a,k,color,y]of lotCars){
 const same=world.lotCars.filter(c=>Math.hypot(c[0]-x,c[1]-z)<.19)
 assert.equal(same.length,1,'Parking conflict at '+where({x,z}))
 assert(g.inside(x,z)||g.occupied(x,z,.29),'Unblocked car at '+where({x,z}))
 const [,w,,run]=specs[k],q=new Frame(null,x,z,a)
 for(const s of [-1,1])for(const t of [-1,1]){
  const [X,,Z]=q.p(s*run/2,0,t*(w/2-.12))
  assert(Math.abs(y-g.height(X,Z))<.008,'Tire elevation at '+[where({x:X,z:Z}),y,g.height(X,Z)])
 }
}
console.log({steps,seats:seats.length,patrons:visitors.length,cars:lotCars.length})
