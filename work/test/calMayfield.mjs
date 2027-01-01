import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {M} from '../src/palette.js'
import {localSites} from '../src/localSites.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {mayfieldSite} from '../src/calMayfield.js'
import {pitches,turf,walk} from '../src/calMayfieldPlan.js'
import {goalFrames} from '../src/calMayfieldGoals.js'
import {towers} from '../src/calMayfieldRig.js'
import {tarmac} from '../src/calYaleLots.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {district} from '../src/grounding.js'
import {inOldPaloAlto} from '../src/oldPaloAltoBounds.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=ash(null)
const name='Mayfield Soccer Complex'
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
const point=q=>({x:q.x,z:q.z})
assert.equal(M.MAYFIELD&255,207)
assert.equal(M.WEATHERING_STEEL&255,208)
for(const {u,v}of pitches){
 const p=point(f.sub(u,v))
 g.stream.spawn(p,false)
 assert.equal(g.floor(p),turf)
 assert.equal(district(p.x,p.z,data),name)
}
for(const [u,v,h]of [[-290,292,walk+.009],[-232,255,tarmac],[-245,360,walk],[-320,292,turf]]){
 const p=point(f.sub(u,v))
 assert.equal(g.floor(p),h)
 assert.equal(mayfieldSite.grade(p.x,p.z),h)
}

// Start at every end so an error on streamed geometry can't be hidden
// by testing only on the way back. Use small strides across the seams.
let steps=0
function traverse(route){
 const p=point(f.sub(...route[0]))
 g.stream.spawn(p,false)
 for(const vertex of route.slice(1)){
  const {x,z}=p,{x:X,z:Z}=f.sub(...vertex)
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.066),dx=(X-x)/n,dz=(Z-z)/n
  for(let i=1;i<=n;i++){
   const y=g.floor(p)
   g.move(p,dx,dz)
   assert(Math.hypot(p.x-x-i*dx,p.z-z-i*dz)<.026,'Blocked at '+where(p)+' toward '+vertex)
   assert(inOldPaloAlto(p.x,p.z),'Beyond the walking map at '+where(p))
   assert(Math.abs(y-g.floor(p))<.15,'Abrupt step at '+where(p))
   steps++
  }
 }
}
const routes=[
 // El Camino sidewalk, drive, east path, accessible bays and court.
 [[-215.334,193.146],[-215.334,210.456],[-215.782,227.383],[-215.793,244.527],[-215.778,295.119],[-215.836,361.2]],
 [[-215.792,223.671],[-224.01,223.788],[-230.996,228.63],[-232.435,237.356],[-231.911,359.256]],
 [[-215.773,297.704],[-249.344,297.704],[-252.67,294.18],[-253.773,289.236],[-258.773,289.173]],
 [[-236,289.757],[-260.283,289.757]],
 [[-236,291.312],[-255.113,291.312]],
 [[-239.566,287.29],[-245.112,287.319],[-245.926,295.953],[-244.76,307.654],[-244.633,314.053],[-244.874,343.21],[-243.606,352.808],[-243.587,364.938]],
 // Three approaches to the warm-up area and practice pitches.
 [[-241.688,278.518],[-241.578,287.241],[-247.462,287.181],[-253.01,284.173],[-282.37,284.202],[-298.55,284.204],[-303.93,275.29]],
 [[-280.627,292.519],[-286.418,292.385],[-291.821,290.624],[-303.714,290.079],[-311.89,291.24],[-311.494,302.528]],
 [[-239.335,297.801],[-248.004,297.833],[-259.709,301.878],[-269.191,315.224],[-301.048,333.763]],
 // Midfield, inside touchlines, penalty spots and space behind the nets.
 [[-296.262,246.23],[-312.682,246.23],[-312.682,333.763],[-301.045,333.763]],
 [[-345.345,215.91],[-247.374,215.91],[-247.374,238.937],[-250.028,242.849],[-250.028,266.803],[-247.65,276.08],[-345.27,276.08],[-345.27,215.91]],
 [[-345.23,308.028],[-257.443,308.028],[-257.447,359.435],[-345.23,359.435],[-345.23,308.028]],
 [[-345.3,246.091],[-247.201,246.214]],
 [[-345.3,333.583],[-256.604,333.781]],
 [[-348.491,214.125],[-305.274,214.12]],
 [[-242.226,217.51],[-242.209,277.169],[-241.741,284.253]],
 // Follow the bend of the single outbound drive, then take the separate
 // path back past the shelter and across to the playing fields.
 [[-231.86,345],[-232,369],[-237,375],[-243,377],[-258,376.5],[-278,373.788],[-300,371.802],[-337,371.794],[-342,373.933],[-346.41,378],[-346.41,388.27]],
 [[-341,382.65],[-296,382.73],[-283,383],[-271,384],[-257,386.83],[-246,389.58],[-239.24,389.889],[-239.15,382.373],[-241.16,375.1],[-241.513,365.18]],
 // Footpath around the vehicle gate and the north side of Page Mill.
 [[-216.169,219.136],[-225.897,219.214],[-230.785,221.147],[-235.75,225.513],[-237.75,228.949],[-237.656,238.949]],
 [[-346.11,386.65],[-292.44,386.921],[-279.588,386.937],[-277.39,387.68],[-276.733,388.256],[-275.09,388.366],[-269.967,389.103],[-269.05,388.775],[-268.31,388.217],[-267.115,388.085],[-258.062,389.053],[-245.368,390.544],[-232.44,391.598],[-227.825,391.836]],
 // Walk in front of the bench, behind it and along both ends of the apron.
 [[-281.997,386.744],[-277.379,386.327],[-275.361,385.689],[-270.512,385.95],[-268.649,386.609],[-266.692,388.291]],
 [[-278.812,383.83],[-275.704,384.19],[-275.785,387.903],[-274.872,388.343],[-271.71,388.746]],
 [[-272.131,388.776],[-269.591,389.009],[-268.745,388.15],[-268.604,385.57],[-267.777,384.647]]
]
for(const route of routes){
 traverse(route)
 traverse(route.slice().reverse())
}
// Check the full bodies, including the corners extending outside the
// wheelbase. Several tree returns fell into these bays in the first scan.
const parked=world.lotCars.filter(([x,z])=>{
 const [u,v]=atAsh(x,z)
 return (u<-221&&u>-242&&v>229&&v<367)||(u<-245&&u>-342&&v>371&&v<388)
})
assert.equal(parked.length,47)
for(const [x,z,a,k,,h]of parked){
 const q=new Frame(null,x,z,a),[length,width,,wheelbase]=specs[k]
 assert(g.inside(x,z)||g.occupied(x,z,.14),'Missing body at '+where(q))
 for(const s of [-1,1])for(const t of [-1,1]){
  const [X,,Z]=q.p(s*wheelbase/2,0,t*(width/2-.12))
  assert(Math.abs(g.height(X,Z)-h)<.009,'Wheel off the pavement at '+where({x:X,z:Z}))
 }
 for(const [X,Z,,,,b]of data.t){
  if(Math.abs(X-x)>5||Math.abs(Z-z)>5)continue
  const along=Math.abs(q.u*(X-x)+q.v*(Z-z))-length/2
  const across=Math.abs(q.u*(Z-z)-q.v*(X-x))-width/2
  assert(Math.max(along,across)>b/2+.16,'Tree in car at '+where(q))
 }
}
let goals=0
goalFrames(f,(q,[w,h,d])=>{
 goals++
 assert(!g.occupied(q.x,q.z,.118),'Goal mouth blocked at '+where(q))
 for(const a of [q.sub(0,d),q.sub(w,0),q.sub(-w,0)]){
  assert(g.occupied(a.x,a.z,.088),'Missing net collision at '+where(a))
 }
})
assert.equal(goals,8)
assert.equal(towers.length,8)
for(const [u,v]of towers){
 const q=f.sub(u,v)
 assert(g.occupied(q.x,q.z,.1),'Missing mast at '+[u,v])
}
const seats=g.seatRows.filter(s=>s.site==='Mayfield picnic court')
assert.equal(seats.length,16)
const waiting=g.seatRows.filter(s=>s.site==='Page Mill & El Camino')
assert.equal(waiting.length,2)
for(const s of [...seats,...waiting]){
 const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d}
 g.stream.spawn(p,false)
 assert.equal(nearBench(world,p),s,'Wrong seat at '+where(p))
 const walker=new Walker(world)
 Object.assign(walker.p,p)
 assert(walker.sit(),'Seat unreachable at '+where(p))
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-p.x,walker.p.z-p.z)<.001)
}
const triangles=checkSiteFaces([mayfieldSite],data,localSites)
console.log({steps,goals,cars:parked.length,seats:seats.length+waiting.length,triangles})
