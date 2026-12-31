import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {localSites} from '../src/localSites.js'
import {Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {calYaleEast} from '../src/calYaleEast.js'
import {ash,atAsh} from '../src/calAshPlan.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert(data.oldPaloAlto,'Requires the California Avenue survey')
const world=new World(data),g=world.nav,f=ash(null)
for(const s of calYaleEast){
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
 [[-179.838,-45.517],[-179.829,-51.883],[-180.111,-53.892],[-180.112,-56.074],[-179.846,-60.228],[-179.409,-64.781],[-178.318,-74.112]],
 [[-180.011,-56.288],[-179.143,-56.288]],
 [[-179.422,-69.767],[-178.577,-69.793]],
 [[-178.318,-74.112],[-178.479,-76.971],[-177.863,-82.252],[-177.172,-87.171],[-176.707,-89.311],[-176.692,-91.411],[-175.224,-92.523],[-149.309,-92.588]],
 [[-178.188,-79.532],[-176.521,-79.371]],
 [[-177.511,-87.231],[-175.715,-87.092]],
 [[-179.816,-45.596],[-171.601,-45.649],[-159.067,-45.649],[-150.844,-45.649],[-144.912,-45.649]],
 [[-145.328,-37.741],[-145.328,-55.442],[-145.741,-75.747],[-145.741,-90.11],[-145.741,-93.537]],
 [[-146.773,-54.179],[-143.215,-54.179],[-141.21,-54.72],[-106.769,-54.72]],
 [[-147.766,-70.127],[-147.766,-58.971],[-148.851,-46.167]],
 [[-145.218,-93.175],[-145.218,-101.187],[-140.853,-101.187],[-140.853,-108.445]],
 [[-166.116,-101.265],[-65.924,-101.265]],
 [[-166.116,-97.618],[-65.924,-97.618]],
 [[-166.116,-104.233],[-65.924,-104.233]],
 [[-168.541,-109.097],[-157.081,-108.894],[-144.003,-108.741],[-126.183,-108.819]],
 [[-167.113,-111.991],[-168.384,-111.131],[-169.744,-111.947],[-170.928,-114.705],[-170.422,-118.461],[-169.813,-121.591],[-165.114,-138.931]],
 [[-126.108,-101.214],[-126.301,-110.632],[-126.784,-139.744],[-126.568,-149.784],[-117.303,-182.213]],
 [[-126.673,-122.281],[-134.291,-122.281],[-137.385,-125.809],[-137.441,-131.36]],
 [[-165.114,-138.931],[-164.54,-141.384],[-163.412,-144.871],[-161.577,-150.568],[-160.91,-154.91]],
 [[-164.886,-140.642],[-164.185,-140.423]],
 [[-162.282,-149.234],[-160.044,-149.257]],
 [[-126.399,-138.631],[-129.287,-140.671],[-129.317,-151.982],[-135.431,-152.751]],
 [[-160.91,-154.91],[-158.637,-162.702],[-157.547,-165.871],
  [-156.542,-168.73],[-154.137,-176.929],[-152.048,-182.229],[-150.592,-183.667]],
 [[-156.542,-168.73],[-153.068,-167.684],[-152.395,-167.481]],
 [[-158.48,-162.48],[-157.235,-162.134]],
 [[-159.981,-157.071],[-158.737,-156.726]],
 // The eastbound stream from El Camino can either follow College
 // to the alley or cut through the open parking under 2209.
 [[-149.916,-183.112],[-143.129,-182.765],[-138.891,-182.742],[-134.495,-182.791],
  [-127.47,-182.684],[-122.419,-182.931],[-118.725,-182.91],[-118.21,-180.054]],
 [[-131.439,-185.576],[-131.439,-181.291],[-130.539,-179.063],[-128.1,-178.004],
  [-126.971,-177.707],[-124.25,-176.991],[-122.647,-176.569],[-119.151,-176.221]],
 [[-120.13,-172.576],[-123.776,-173.121],[-129.053,-174.393]],
 [[-121.127,-169.017],[-124.932,-169.827],[-129.173,-171.065]],
 [[-126.389,-153.668],[-128.262,-157.811],[-131.806,-158.219],
   [-131.876,-162.279],[-126.478,-162.345]],
 [[-149.443,-83.117],[-145.263,-83.117],[-143.117,-83.117],[-131.061,-83.117]]
])walk(route)
// The two folded-parasol seats at the rear entrance are reached from
// the alley. Approach them from the ends of the raised patio.
const seats=g.seatRows.filter(s=>s.site==='2335 El Camino'),walker=new Walker(world)
assert.equal(seats.length,2)
for(const seat of seats){
 const [u,v,d]=seatApproach(seat)
 const p={x:seat.x+u*d,z:seat.z+v*d}, [a,b]=atAsh(p.x,p.z)
 const end=b< -59.895?-61.502:-58.218
 walk([[-146.236,end],[a,end],[a,b]],.26)
 assert.equal(nearBench(world,p),seat,'Seat has no approach at '+where(p))
 Object.assign(walker.p,p)
 assert(walker.sit())
 assert.equal(walker.seat.site,seat.site)
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-p.x,walker.p.z-p.z)<.001)
}
const lotCars=[]
for(const site of calYaleEast)site.extra?.({lotCars})
assert.equal(lotCars.length,38)
for(const [x,z,a,k,color,y]of lotCars){
 const same=world.life.list.filter(c=>Math.hypot(c[0]-x,c[1]-z)<.19)
 assert.equal(same.length,1,'Parking conflict at '+where({x,z}))
 assert(g.inside(x,z)||g.occupied(x,z,.29),'Unblocked car at '+where({x,z}))
 const [,w,,run]=specs[k],q=new Frame(null,x,z,a)
 for(const s of [-1,1])for(const t of [-1,1]){
  const [X,,Z]=q.p(s*run/2,0,t*(w/2-.12))
  assert(Math.abs(y-g.height(X,Z))<.008,'Tire elevation at '+[where({x:X,z:Z}),y,g.height(X,Z)])
 }
}
console.log({steps,sites:calYaleEast.length,cars:lotCars.length,seats:seats.length})
