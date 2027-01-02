// Check the linked Escobita and Castilleja corners from both streets.
// The drive origins are measured from the actual garage doors, independent
// of which house owns the gate or which tile contains the garage.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {streetCheck,modeledStreetCheck} from '../mac/frontageReview.mjs'
import {World} from '../src/world.js'
import {building} from '../src/block.js'
import {M} from '../src/palette.js'
import {Batch} from '../src/mesh.js'
import {enclosed} from './shell.js'
import {checkMesh,checkPaving} from './siteSurvey.js'
import {checkFences,outAndBack} from './southgateWalk.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const byId=new Map(data.b.map(row=>[row[0],row]))
const sites=[65453,65454,65455,65456,49887]
for(const id of sites){
 const raw=byId.get(id)
 assert.equal(streetCheck(raw).status,id===65454?'partial':'front')
}
const w=new World(data),g=w.nav
for(const id of sites)
 assert.equal(modeledStreetCheck(byId.get(id)).status,id===65454?'partial':'front')

const at=(s,d)=>[-382.737157-.16424294*s-.98641992*d,1534.007633+.98641992*s-.16424294*d]
let trips=0,contacts=0
function visit(points,r=.381,step=.041){
 contacts+=outAndBack(g,points.map(a=>at(...a)),r,step)
 trips+=2
}

visit([[-31,-13.97],[54.32,-13.56],[73.714,-13.541],[76.768,-13.956],[78.515,-14.797],
 [79.123,-17.041],[79.204,-20.439],[80.211,-40.861],[81.015,-60.621],[80.932,-63.071],
 [80.377,-65.035],[79.33,-66.156],[77.565,-66.896],[60.316,-63.904]],.46,.02)

visit([[33.218,-13.961],[33.218,-21.472]],.382,.127)
visit([[24.619,-13.961],[24.619,-16.161],[25.082,-18.556],[25.082,-20.478]])
visit([[67.547,-13.427],[67.547,-22.277]],.395,.124)
visit([[79.947,-35.539],[78.855,-35.539]],.361,.121)
visit([[81.996,-15.107],[79.963,-16.346],[79.161,-16.432]],.358,.05)
visit([[83.245,-67.8],[81.052,-65.246],[80.345,-64.565]],.351,.048)

// One drop per gate, no car blocking the entrance or a route through
// the closed leaves. Test both halves of the pad separately.
for(const [id,s,panel,door,curb] of [
 [65453,47.362,-21.346,-29.211,-11.505],
 [65456,54.271,-20.445,-30.786,-11.513]
]){
 for(const offset of [-1.107,0,1.107]){
  const x=s+offset
  visit([[x,-10.208],[x,panel+.581]],.451,.024)
  visit([[x,panel-.642],[x,door+.588]],.427)
 }
 const [x,z]=at(s,curb)
 assert(g.aprons.some(q=>Math.hypot(x-q[0],z-q[1])<.033),'curb drop '+id)
 assert(!w.life.list.some(([a,b])=>Math.hypot(a-x,b-z)<3.139),'parked across '+id)
 assert(g.inside(...at(s,door-.45)))
}

const gates=[
 [65453,25.082,-21.002],[65453,47.362,-21.346],[65456,54.271,-20.445],
 [65454,41.8405,-20.043],[65454,50.7605,-20.8955],[65454,57.1225,-19.268]
]
checkFences(g,byId,gates.map(([id,s,d])=>[id,...at(s,d)]),M.IRON,1.102)
checkFences(g,byId,[[65456,...at(78.27,-35.533)]],M.VERTICAL_SIDING,1.121)
for(const [s,d]of [[59.177,-15.595],[68.651,-15.595],[77.73,-21.61],[75.446,-39.16]])
 assert(g.occupied(...at(s,d),.053),'missing garden wall '+[s,d])
for(const [id,limits,height,budget]of [
 [49887,[-358,1597,-327,1626],7.91,30000],
 [65453,[-379,1559,-353,1589],8.8,13800],
 [65454,[-377,1576,-352,1597],3.472,2880],
 [65455,[-363,1588,-353,1598],4.685,2100],
 [65456,[-381,1587,-352,1619],[8.147,8.107,8.02],28500]
])checkMesh(id,building,byId.get(id),limits,height,budget,[])
checkPaving(g,[[building,byId.get(65453)]],[
 [...at(24.619,-15.12),M.HERRINGBONE], [...at(25.082,-19.734),M.HERRINGBONE],
 [...at(33.219,-18.585),M.STONE], [...at(47.362,-14.912),M.HERRINGBONE],
 [...at(47.362,-27.733),M.HERRINGBONE]
])
checkPaving(g,[[building,byId.get(65456)]],[
 [...at(54.271,-15.181),M.CONCRETE], [...at(54.271,-29.817),M.CONCRETE],
 [...at(67.547,-14.561),M.STONE], [...at(67.547,-15.193),M.BRICKWALK],
 [...at(67.547,-15.509),M.BRICKWALK], [...at(67.547,-16.048),M.BRICKWALK],
 [...at(67.547,-21.639),M.BRICKWALK], [...at(78.951,-35.539),M.BRICKWALK]
])

// The garage on the second corner opens onto Miramonte, not Castilleja.
// These are survey coordinates in the frame of the front door.
const clay=(x,z)=>[-336.065721+.093613*x+.995609*z,1611.17604-.995609*x+.093613*z]
function nearDoor(points,r=.379,dy=.041){
 contacts+=outAndBack(g,points.map(a=>clay(...a)),r,dy)
 trips+=2
}
nearDoor([[0,10.537],[0,7.097],[0,5.383],[0,-1.228]],.406,.168)
nearDoor([[-14.13,-10.838],[-11.014,-10.812],[-8.105,-10.791],[-4.418,-10.792]],.401)
nearDoor([[-17.299,-14.148],[-15.103,-13.926],[-11.686,-14.164],[-4.552,-14.177]],.368)
nearDoor([[-7.64,7.43],[8.811,5.885]],.471)
const ramp=g.aprons.filter(r=>r[7]===49887)
assert.equal(ramp.length,1)
const [[x,z,u,v,wide,depth]]=ramp
assert(Math.hypot(x+349.97585,z-1626.28117)<.006)
assert(wide>2.52&&Math.abs(depth-1.519)<.005)
const side=(a,b)=>[x+a*u-b*v,z+a*v+b*u]
const parked=w.life.list.filter(([a,b])=>Math.hypot(a-x,b-z)<8)
assert.equal(parked.length,0,'car across drop')
const [cx,cz]=clay(-7.044,-12.345)
assert(g.inside(cx,cz)&&w.life.list.some(([a,b])=>Math.hypot(a-cx,b-cz)<.023),'car and obstacle')
for(const [a,b] of [[-1.182,5.483],[1.184,5.284],[-9.78,5.761],[-8.849,-20.146],
 [-4.091,-10.15],[-13.967,-15.646],[10.422,4.311]])
 assert(g.inside(...clay(a,b))||g.occupied(...clay(a,b),.047),'garden opening '+[a,b])
const visible=[...[-.844,.622,.937,1.24].map(z=>[...clay(0,z),M.STONE]),
 ...[2.611,4.743,5.083,5.731].map(z=>[...clay(0,z),M.HERRINGBONE]),
 [...clay(.071,7.988),M.BRICKWALK]]
for(const offset of [-1.821,0,1.821]){
 for(const d of [1.657,2.382,3.629,4.349])
  visible.push([...side(offset+.88*(d-1.519)/2.971,d),M.CONCRETE])
 for(const a of [-10.086,-7.215,-4.181])
  visible.push([...clay(a,offset-12.669),M.CONCRETE])
}
checkPaving(g,[[building,byId.get(49887)]],visible)

// Test on both sides of the valleys, particularly beside the gallery
// and the sharp step down to the low tiled wing at Castilleja.
const rooms=[
 [65453,at,[[30,-24,2.3],[29,-29,5.4],[38.9,-30,5.3]]],
 [65454,at,[[47.5,-31,2.28]]],
 [65455,at,[[54.627,-31.53,2.37]]],
 [65456,at,[[60.03,-21.64,2.114],[64.871,-24.267,2.619],[63.02,-22.8,4.671],
   [63.02,-28.996,2.351],[70.698,-30.663,4.251],[72.991,-25.582,2.957],
   [62.72,-35.321,2.311],[72.141,-34.472,2.606]]],
 [49887,clay,[[4.205,-2.187,3.134],[1,-3,2.978],[-3.331,-8.456,2.617],
   [-2.95,-12.521,2.749],[8.629,-5.519,2.491],[8.451,-14.626,2.611],
   [5.543,-6.118,5.534],[-3.621,-8.148,5.344],[-1.54,-12.53,5.278]]]
]
for(const [id,f,points]of rooms)for(let l=0;l<3;l++){
 const b=new Batch()
 b.growth=[]
 b.surveyed=true
 building(b,byId.get(id),l)
 for(const [u,v,h]of points){
  const [x,z]=f(u,v)
  assert(g.inside(x,z),'exterior probe '+id)
  enclosed(b,[x,h,z],id+' level '+l)
 }
}

console.log('Miramonte',trips,'trips,',contacts,'contacts, three mesh levels')
