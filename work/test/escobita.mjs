// Walk the real sidewalks, driveways, parked cars and gate approaches in
// both directions. Measure from the parcel endpoints, not the house angles.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Frame} from '../src/mesh.js'
import {building} from '../src/block.js'
import {face} from '../src/escobitaBrick.js'
import {M} from '../src/palette.js'
import {checkMesh,checkPaving} from './siteSurvey.js'
import {checkFences,outAndBack as walk} from './southgateWalk.js'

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
 contacts+=walk(g,waypoints.map(q=>at(...q)),pad)
 trips+=2
}

// The intervening lawns stay open up to each side gate. Both full
// sidewalk lines include the paired lane, the single drives and tile joins.
for(const d of [-1.46,-13.97])outAndBack([[-31,d],[38,d]],.46)
outAndBack([[-15.422,-1.38],[-15.746,6.326],[-15.956,9.948]])
outAndBack([[15.2,-1.4],[14.213,7.948],[14.177,10.665],[16.019,13.415],[15.929,14.158]])
outAndBack([[-16.732,-13.76],[-16.634,-16.515],[-15.613,-18.66],[-15.399,-20.512]])
// The brick house has a walled front garden. Enter through the opening
// in the railing, then follow the path to the porch and side passage.
const front=face(null)
const p=(x,z)=>[front.sub(x,z).x,front.sub(x,z).z]
const enter=points=>{
 contacts+=walk(g,points.map(a=>p(...a)),.357,.144)
 trips+=2
}
const approach=[[-2.799,6.74],[-2.799,4.81],[-2.57,4.055],[-1.73,3.659],[3.074,3.659],[4.13,3.29]]
enter([[-13.74,6.6],[-12.26,2.44],[-11.047,.918],[-11.047,-2.731]])
enter([[-13.74,9.2],[-13.77,6.4],[-13.68,-2.879]])
enter([...approach,[4.661,2.1],[4.661,-.613]])
enter([...approach,[6.946,2.135],[12.684,1.531],[12.683,-.202]])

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
outAndBack([[-4.367,-10.028],[-4.284,-13.51],[-3.682,-15.26],[-3.692,-22.69],[-2.71,-23.083]])

// Test the visible face at waist height as well as its collision.
// A sample belongs to the interior of a board or to the closed gate,
// clear of the common posts, so even the far mesh must cover it.
const runs=[
 [49936,-16.01,10.662], [49936,-18.288,13.614], [49936,-1.839,7.902],
 [49897,18.288,2.018], [49897,16.026,14.836],
 [49902,33.863,13.813], [49881,-15.312,-21.088], [49881,-7.181,-22.171],
 [67008,21.058,-21.863]
]
checkFences(g,byId,runs.map(([id,s,d])=>[id,...at(s,d)]))
for(const [s,d]of [[-1.56,2.84],[-14.73,-16.076],[36.259,6.576]])
 assert(g.occupied(...at(s,d),.021),'passable hedge at '+[s,d])
for(const [id,limits,height,budget]of [
 [49881,[-367,1492,-345,1533],6.98,9400],
 [49902,[-421,1546,-383,1570],5.95,7900],
 [67008,[-372,1528,-353,1561],[7.316,7.55,7.55],17900],
 [67009,[-359,1530,-350,1537],[2.994,3.017,3.017],562]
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
checkFences(g,byId,[[67008,...p(-9.932,3.612)],[67008,...p(-6.791,5.528)],
 [67008,...p(4.26,5.703)],[67008,...p(13.917,2.671)]],M.IRON,1.102)
checkFences(g,byId,[[67008,...p(-11.264,-3.191)]],M.IRON,1.274)
checkPaving(g,[[building,byId.get(67008)]],[
 [...p(-13.674,4.097),M.HERRINGBONE,.004],
 [...p(-11.182,-2.38),M.HERRINGBONE,.004],
 [...p(-2.799,5.784),M.BRICKWALK,.004],
 [...p(-2.799,5.301),M.BRICKWALK,.004],
 [...p(2.64,3.66),M.BRICKWALK,.004],
 [...p(4.661,.871),M.BRICKWALK,.004],
 [...p(4.661,.149),M.BRICKWALK,.004]
])
console.log('Escobita',trips,'trips,',contacts,'contacts,',runs.length+5,'gate and fence sections, three mesh levels')
