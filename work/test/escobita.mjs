// Walk the real sidewalks, driveways, parked cars and gate approaches in
// both directions. Measure from the parcel endpoints, not the house angles.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Batch,Frame,projectToSegment} from '../src/mesh.js'
import {building} from '../src/block.js'
import {M} from '../src/palette.js'
import {checkMesh,checkPaving,follow} from './siteSurvey.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const w=new World(data,null),g=w.nav
const byId=new Map(data.b.map(row=>[row[0],row]))
const origin=[-382.737157,1534.007633],rear=[-414.306532,1528.751177]
const f=new Frame(null,...origin,Math.atan2(origin[0]-rear[0],rear[1]-origin[1]))
function at(s,d){
 const [x,,z]=f.p(s,0,d)
 return [x,z]
}

let trips=0,contacts=0
function outAndBack(waypoints,pad=.357){
 const points=waypoints.map(q=>at(...q))
 for(let i=0;i<2;i++){
  contacts+=follow(g,points,pad,.041).length
  const [x,z]=points[0],p={x,z}
  for(const [X,Z]of points.slice(1)){
   g.move(p,X-p.x,Z-p.z)
   assert(Math.hypot(p.x-X,p.z-Z)<.002,'forced detour at '+[X,Z])
  }
  points.reverse()
  trips++
 }
}

// The intervening lawns stay open up to each side gate. Both full
// sidewalk lines include the paired lane, the single drives and tile joins.
for(const d of [-1.46,-13.97])outAndBack([[-31,d],[38,d]],.46)
outAndBack([[-15.422,-1.38],[-15.746,6.326],[-15.956,9.948]])
outAndBack([[15.2,-1.4],[14.213,7.948],[14.177,10.665],[16.019,13.415],[15.929,14.158]])
outAndBack([[-16.732,-13.76],[-16.634,-16.515],[-15.613,-18.66],[-15.399,-20.512]])
outAndBack([[21.251,-13.728],[21.108,-21.261]])

// Two different destinations at the one opening by the blue house.
// Pass the parked car then turn around its tail before the tree.
const cuts=g.aprons.filter(k=>k[7]===49936||k[7]===49897)
assert.equal(cuts.length,1)
assert(cuts[0][4]>3&&cuts[0][4]<3.3)
outAndBack([[-3.626,-5.1],[-3.52,5.317]])
outAndBack([[.001,-5.1],[.015,4.9],[.002,12.31],[.662,16.07],[.583,19],
 [.531,21.77],[-.241,22.374],[-2.94,23.587],[-2.94,24.61]])

// The garage across the street used to have lawn instead of a ramp.
// Check both sides of the vehicle, and the gate beside the next garage.
for(const [id,s,d]of [[49881,-19.07,-11.43],[49902,20.64,-3.91],[67008,-4.81,-11.45]]){
 const ramps=g.aprons.filter(k=>k[7]===id)
 assert.equal(ramps.length,1,'missing drive at '+id)
 const [x,z]=at(s,d)
 assert(Math.hypot(ramps[0][0]-x,ramps[0][1]-z)<.084,'displaced ramp at '+id)
}
outAndBack([[20.496,-5.022],[20.502,11.78]],.431)
outAndBack([[-20.56,-10.21],[-20.556,-15.09],[-20.41,-20.545]])
outAndBack([[-17.61,-10.21],[-17.575,-14.11],[-17.087,-16.481],[-17.025,-20.524]])
outAndBack([[-5.163,-10.028],[-5.29,-13.334],[-6.665,-14.517],[-6.665,-22.679],[-5.539,-22.868]])
outAndBack([[-4.367,-10.028],[-4.284,-13.51],[-3.682,-15.26],[-3.692,-22.69],[-3.561,-26.061]])

// Test the visible face at waist height as well as its collision.
// A sample belongs to the interior of a board or to the closed gate,
// clear of the common posts, so even the far mesh must cover it.
const runs=[
 [49936,-16.01,10.662], [49936,-18.288,13.614], [49936,-1.839,7.902],
 [49897,18.288,2.018], [49897,16.026,14.836],
 [49902,33.863,13.813], [49881,-15.312,-21.088], [49881,-7.181,-22.171],
 [67008,21.058,-21.863], [67008,-3.566,-26.651]
]
for(const [id,s,d]of runs){
 const [x,z]=at(s,d)
 assert(g.occupied(x,z,.013)&&!g.inside(x,z),'passable gate or misplaced wall at '+[id,x,z])
}
for(const [s,d]of [[-1.56,2.84],[22.808,-18.412],[-14.73,-16.076],[36.259,6.576]])
 assert(g.occupied(...at(s,d),.021),'passable hedge at '+[s,d])
for(const id of new Set(runs.map(q=>q[0])))for(let l=0;l<3;l++){
 const b=new Batch()
 b.growth=[]
 b.surveyed=true
 building(b,byId.get(id),l)
 const points=runs.filter(([i])=>i===id).map(([,s,d])=>at(s,d))
 for(let i=0;i<b.ii&&points.length;i+=3){
  const a=b.i[i]
  if(b.n[a*4+3]!==M.VERTICAL_SIDING)continue
  const abc=[a,b.i[i+1],b.i[i+2]]
  const span=[]
  for(const [j,k]of [[0,1],[1,2],[2,0]]){
   const u=5*abc[j],v=5*abc[k],y=b.v[u+1],Y=b.v[v+1]
   if((y>1)===(Y>1))continue
   const t=(1-y)/(Y-y)
   span.push([b.v[u]*(1-t)+b.v[v]*t,b.v[u+2]*(1-t)+b.v[v+2]*t])
  }
  if(span.length!==2)continue
  const [[x,z],[X,Z]]=span
  for(let p=points.length-1;p>=0;p--){
   const [u,v]=points[p]
   const [a,b]=projectToSegment(u,v,x,z,X,Z)
   if(Math.hypot(a-u,b-v)<.051)points.splice(p,1)
  }
 }
 assert(!points.length,'gap in the rendered fence at '+[id,l,...points])
}
for(const [id,limits,height,budget]of [
 [49881,[-367,1492,-345,1533],6.98,9400],
 [49902,[-421,1546,-383,1570],5.95,7900],
 [67008,[-372,1529,-354,1561],8.04,5900]
])checkMesh(id,building,byId.get(id),limits,height,budget,[])
checkPaving(g,[[building,byId.get(49936)]],[
 [...at(-3.1,1.115),M.HERRINGBONE,.006],
 [...at(0,4.112),M.CONCRETE,.006],
 [...at(0,12.818),M.CONCRETE,.006]
])
checkPaving(g,[[building,byId.get(49881)]],[
 [...at(-18.83,-19.61),M.CONCRETE,.006],
 [...at(-18.50,-16.21),M.CONCRETE,.006]
])
console.log('Escobita',trips,'trips,',contacts,'contacts,',runs.length,'gate and fence sections, three mesh levels')
