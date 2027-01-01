import assert from 'node:assert/strict'
import {lots} from './calYaleLots.js'
import {stepInTraffic} from './stepInTraffic.js'
import {Walker} from '../src/walker.js'
import {rooms,roomAt,approachAt} from '../src/rooms.js'
import {targetsFor,walkInsFor} from '../src/directory.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {loggiaName} from '../src/calWellesleyLibraryWest.js'
import {terraceLibrary} from '../src/calWellesleyLibrary.js'
import {brickY,crossing,doorX,doorZ,doorWall,terraceRoom,terraceArrival,
        cx,cz,floor,deckY,porchY,terracePoint} from '../src/calWellesleyLibraryPlan.js'

const {f,g,world,both,where,finish}=lots([terraceLibrary],[44397],0,6)
const q=crossing(f),local=([x,z])=>[cx+x,cz+z]
const loop=points=>both(points.map(local))
const level=(p,y,eps=.001)=>assert(Math.abs(g.floor(p)-y)<eps,'Grade at '+[...where(p),g.floor(p),y])

// The two parking courts and the path from Mayfield Park meet the
// brickwork on actual seams. Test both directions on stairs and ramp.
for(let d of [-.21,.24]){
 for(let [u,v]of [[-479.872+d,-93.512],[-499.671,-92.5+d],[-500.062,-111.76+d]])
  level(f.sub(u,v),brickY,.002)
}
loop([[13.087,10.035],[9.977,10.035],[-4.902,10.035],[doorX,10.035],[doorX,5.87],[doorX,doorZ],[doorWall,doorZ],[-3.582,doorZ]])
loop([[-9.671,9.912],[-9.671,5.347],[-9.671,1.977],[doorX,doorZ]])
loop([[-8.451,-9.678],[-8.451,-7.284],[-4.803,-7.284],[-4.803,-4.443]])
loop([[-8.938,11.916],[doorX,9.88],[doorX,8.923],[doorX-.368,doorZ],[doorWall,doorZ],[-3.491,doorZ]])
const lobby=[-2.17,1.832]
loop([[doorWall,doorZ],lobby,[-2.171,-1.228],[-2.119,-3.019],[-1.764,-4.411],[-1.228,-4.849],[-.683,-5.183],[-.467,-5.734],[-.032,-6.498]])
loop([lobby,[1.978,1.782],[4.529,1.987],[9.831,2.056]])
for(let x of [4.894,6.439,7.964,9.362])loop([[4.633,1.947],[x,1.988],[x,-2.093],[6.034,-2.13]])
loop([[doorWall,doorZ],lobby,[-1.971,2.841],[-1.701,3.289],[-.909,4.021],[-.329,4.638],[-.115,5.598],[-.039,8.287]])

// Follow both public ways to the closed school gates. Leave a path
// behind the north bay and across the full breadth of the forecourt.
both([[-498.581,-92.836],[-505.339,-93.27],[-512.148,-93.283],[-512.151,-93.613]])
both([[-499.568,-111.216],[-506.632,-111.212],[-512.401,-111.218]])
both([[-516.479,-114.92],[-518.581,-114.866],[-521.463,-114.91]])
for(let [x,z]of [[-512.13,-94.049],[-519.519,-114.124],[-537.051,-100.26],
                  [-502.947,-110.108],[-522.941,-98.491]]){
 const a=f.sub(x,z)
 assert(g.occupied(a.x,a.z,.175),'Gap at school boundary '+[x,z])
}

const walker=new Walker(world),p=walker.p,follow=walker.follow
const dest=walkInsFor(world.data).find(t=>t.room===terraceRoom.name)
assert.deepEqual([dest.x,dest.z,dest.a],terraceArrival)
assert.equal(walkInsFor({}).find(t=>t.room===terraceRoom.name),undefined)
assert.equal(roomAt(dest.x,dest.z),-1)
// The arcade stays outdoors, but the fine routing grid follows it
// from either landing to the brick path beyond the two arches.
const landing=approachAt(dest.x,dest.z)
assert.equal(rooms[landing].name,terraceRoom.name)
for(const at of [dest,q.sub(-9.671,1.977),q.sub(doorX,5.87)]){
 assert.equal(approachAt(at.x,at.z),landing)
 const aisle=walker.planner.fromStore([at.x,at.z],landing)
 assert(aisle?.length>=2)
 const [u,v]=terracePoint(...aisle.at(-1))
 assert(u> -8.6&&u< -6.68&&v>9.7&&v<10.9)
 assert.equal(approachAt(...aisle.at(-1)),-1)
}
p.fov=60
follow.enabled=true
walker.go(targetsFor(world.data).indexOf(dest))
for(let i=0;i<21;i++)stepInTraffic(walker,1/30,0,0,false,2)
assert(follow.active&&follow.visibility>.927&&!g.occupied(p.x,p.z,.34))
level(p,deckY)
for(let i=0;i<82;i++)stepInTraffic(walker,1/30,0,1,false,2)
const [x,z]=terracePoint(p.x,p.z)
assert(x> -2.4&&Math.abs(z-doorZ)<.08)
for(let point of [p,q.sub(...lobby),q.sub(5.013,1.868),q.sub(-.12,5.736),q.sub(.42,-6.338)]){
 level(point,floor)
 assert.equal(rooms[roomAt(point.x,point.z)].name,terraceRoom.name)
}
assert.equal(terraceRoom.lights.length,17)
for(let [x,y,z]of terraceRoom.lights){
 assert(terraceRoom.contains(x,z))
 assert(y<terraceRoom.ceiling&&y>2.7)
}

// Approach every usable reading chair from a point already reached
// above. The two seats at the north end are around the coffee table.
const seats=g.seatRows.filter(o=>o.site===terraceRoom.name)
assert.equal(seats.length,9)
const outdoor=g.seatRows.filter(o=>o.site===loggiaName)
assert.equal(outdoor.length,2)
const northTable=[-.032,-6.498],eastTable=[4.529,1.987],sofa=[-.115,5.598]
for(let seat of [...seats,...outdoor]){
 const [u,v,h]=seatApproach(seat)
 const p={x:seat.x+u*h,z:seat.z+v*h}
 const [x,z]=terracePoint(p.x,p.z),s=Math.sign(x)
 const porch=seat.site===loggiaName
 const route=porch?[[doorX,10.035],[-15.927,9.43],[x,9.021]]:
             z<-7?[northTable,[s*.53,-6.937],[s*.666,-7.14],[s*.874,-7.34],
                   [s*1.281,-7.561],[s*1.619,-7.523],[s*1.875,-7.728]]:
             z<-5?[northTable]:z>5?[sofa,[1.464,5.79],[1.798,6.634]]:
             x>8?[eastTable,[9.366,1.913]]:[eastTable,[4.556,z]]
 loop([...route,[x,z]])
 level(p,porch?porchY:floor)
 assert.equal(nearBench(world,p),seat,'Missing seat at '+where(p))
 Object.assign(walker.p,p)
 assert(walker.sit())
 assert.equal(walker.seat.site,seat.site)
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-p.x,walker.p.z-p.z)<.001)
}
finish()
