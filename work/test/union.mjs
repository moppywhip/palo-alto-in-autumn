import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {places as stops} from '../src/places.js'
import {patio,patioDepth} from '../src/unionOutside.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {union271,unionGuests} from '../src/union271.js'
import {windowTables} from '../src/unionSidewalk.js'
import {tour} from './sidewalkTour.mjs'
import {settings,unionTables,tables,archLine,fans271,fanDrops,ventLine,seatSign,serviceEnd,wells271,lights271,counter,kitchen,tall,room,stools,barDepth,barIndex,counterSeat} from '../src/unionTables.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav
const w=new Walker(world)
const b=new Batch(10000),r=data.b.find(k=>k[0]===59643)
setPrinter(()=>[0,0,1,1])
union271(b,r,2)
const center=room(null)
// Test the upper part of each corner pane from two points in the aisle.
// A fifth arch at the façade would mask parts of both end windows.
function frontTriangles(b){
 const triangles=[]
 for(let j=0;j<b.ii;j+=3){
  const k=b.i[j]
  if(b.n[k*4+3]===78)continue
  const i=5*k,r=5*b.i[j+1],s=5*b.i[j+2]
  if(Math.max(b.v[i+1],b.v[r+1],b.v[s+1])<3.7)continue
  if(center.z-Math.max(b.v[i+2],b.v[r+2],b.v[s+2])>1)continue
  const points=[]
  for(const v of [i,r,s]){
   points.push([b.v[v]-center.x,b.v[v+1],center.z-b.v[v+2]])
  }
  triangles.push(points)
 }
 return triangles
}
const front=frontTriangles(b)
function reveal(eye,h,d){
 // Shear along the ray to the glass, then interpolate the depth at
 // the origin. Only consider the final metre of the wall.
 function covered(x,y){
  const u=(eye-x)/(d-.204),v=(h-y)/(d-.204)
  const project=([a,b,z])=>[a-x-u*(z-.204),b-y-v*(z-.204)]
  const cross=([a,b],[c,d])=>a*d-b*c
  return front.some(t=>{
   const [a,b,c]=t.map(project)
   const A=cross(b,c),B=cross(c,a),C=cross(a,b),s=A+B+C
   if(Math.abs(s)<1e-9||Math.min(A/s,B/s,C/s)<-1e-7)return false
   const z=(A*t[0][2]+B*t[1][2]+C*t[2][2])/s
   return z>=.204&&z<=1
  })
 }
 for(let i=-2;i<=2;i++){
  for(let s of [-1,1])for(let y of [4.06,5.468])
   assert(!covered(1.274*i+.302*s,y),'Clipped casement '+i+' from '+d)
  if(i<2)assert(covered(1.274*i+.637,5.41),'Daylight through plaster')
 }
}
reveal(-.394,1.788,14.345)
reveal(.12,1.452,7.871)

// Confirm that the luminous rectangles, ceiling fixtures and fan hubs
// land in the same structural bays on the built mesh. The arch over
// the end of the front skylight covers the last few centimetres.
const glow=[],motors=[]
for(let j=0;j<b.vi;j++){
 const i=j*5,k=j*4
 const x=b.v[i]-center.x,y=b.v[i+1],z=center.z-b.v[i+2]
 if(b.n[k+3]===-111&&Math.abs(y-5.9845)<.001)glow.push([x,z])
 if(b.v[i+3]>8100)motors.push([x,z,y-.162])
}
assert.equal(wells271.length,3)
for(const [x,z,w,d] of wells271){
 for(const s of [-1,1])for(const t of [-1,1])
  assert(glow.some(([u,v])=>Math.hypot(x+s*w-u,z+t*d-v)<.001),'skylight edge '+z)
 assert(!lights271.lights.some(([u,h,v])=>h>5&&Math.hypot(center.x+x-u,center.z-z-v)<.001),
  'daylight must not be baked as a fixed ceiling lamp')
}
for(let i=0;i<fans271.length;i++){
 const d=fans271[i]
 assert(d>=(archLine[i-1]||0)+.9&&d<=archLine[i]-.9)
 assert(wells271.every(([,z,,r])=>Math.abs(z-d)>r+.114),'mount below solid ceiling')
 assert(motors.some(([x,z,y])=>Math.hypot(x,z-d)<.272&&Math.abs(fanDrops[i]-y)<.021),'fan missing')
}
assert(fanDrops[1]<4.05&&fanDrops[2]>4.22)
for(const d of ventLine){
 assert(wells271.every(([,z,,r])=>Math.abs(z-d)>r+.225),'vent over glass at '+d)
 assert(archLine.every(z=>Math.abs(z-d)>.443),'vent crosses plaster at '+d)
}
// Reproject built points into two doorway views and a higher view from
// beside the desk. Measurements are pixels in 1280x720 and 1256x945 crops.
// Distances and heights start at the dining floor below the storefront.
const doorwayPoses=[
 [-.0125,1.3682,1.5837,-.048,.0931,725.44,.012,640,360],
 [-.0469,1.3729,2.7726,-.0404,.0864,725.95,.0107,640,360],
 [.0523,1.7096,1.3849,.2449,-.082,871.15,.0188,628,472.5]
]
function projectRoom([x,y,d],[cx,cy,cd,yaw,pitch,f,roll,x0,y0]){
 const {sin,cos}=Math
 x-=cx;y-=cy;d-=cd
 const h=x*cos(yaw)-d*sin(yaw),z=d*cos(yaw)+x*sin(yaw)
 const v=y*cos(pitch)-z*sin(pitch),u=z*cos(pitch)+y*sin(pitch)
 return [x0+f*(h*cos(roll)+v*sin(roll))/u,y0-f*(v*cos(roll)-h*sin(roll))/u]
}
const cabinetX=serviceEnd.x-serviceEnd.width/2,cabinetD=serviceEnd.depth-serviceEnd.length/2
const anchors=[
 ['cooler lip',[cabinetX,.9655,cabinetD],[[717,468],[729,475],[443,492]],22],
 ['arch crown',[0,5.237,archLine[1]-.211],[[683,43],null,null],12],
 ['well vent',[1.81,5.779,ventLine[2]],[[803,149],[814,113],[565,88]],37],
 ['middle motor',[0,fanDrops[2],fans271[2]],[[680,221],[676,188],[411,164]],11],
 ['kitchen sign',[-.024,3.925,19.689],[[675,327],[671,313],[410,285]],9],
 ['grille',[1.343,4.001,19.79],[[734,324],[731,312],[480,285]],9],
 ['chalkboards',[-3.369,2.427,8.132],[[318,314],[231,285],null],12],
 ['post',[seatSign.x,1.184,seatSign.depth],[[867,507],null,null],37]
]
// Check the surfaces as well as the projected dimensions. Refer to
// the perimeter for an object whose centre is inside a single quad.
function hasCorner(x,y,d,r){
 for(let i=0;i<b.vi*5;i+=5){
  const dx=b.v[i]-center.x-x,dy=b.v[i+1]-center.y-y,dz=center.z-b.v[i+2]-d
  if(dx*dx+dy*dy+dz*dz<r*r)return true
 }
 return false
}
for(const [name,point,marks,limit] of anchors){
 for(const [j,mark] of marks.entries()){
  if(!mark)continue
  const [x,y]=projectRoom(point,doorwayPoses[j])
  assert(Math.hypot(x-mark[0],y-mark[1])<limit,name+' in view '+j+' at '+[x,y])
 }
}
assert(hasCorner(cabinetX,.9655,cabinetD,.007),'steel worktop')
assert(hasCorner(0,5.237,archLine[1]-.211,.021),'underside of arch')
assert(hasCorner(-.024+.6105,3.925+.2465,19.689,.013),'kitchen arrow')
assert(hasCorner(-3.369,2.427,8.132,.06),'frame on third board')
assert(hasCorner(seatSign.x,0,seatSign.depth,.048),'sign foot')
assert(cabinetX>.342&&cabinetX<.49&&cabinetD>7.64&&cabinetD<8.18)
assert(settings[8][2]&&settings[9][2]&&!settings[7][2]&&!settings[6][2])

const playable=unionTables(null),patrons=[]
unionGuests(p=>patrons.push(p),()=>{})
const near=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)<.001
const bases=[]
tables(null,(p,j,lift)=>bases.push({p,lift}),null)
assert.equal(bases.length,settings.length)
assert.equal(playable.filter(t=>t.top>.68).length,3)
assert.equal(playable.filter(t=>t.chair.x>center.x).length,2)
assert.equal(stools.length,11)
const bar=counterSeat(null)
assert.equal(barIndex,4)
assert(!patrons.some(f=>near(f,bar.chair)))
assert(near(bar.chair.sub(0,.449),bar.plate))
assert(!g.occupied(...bar.approach,.31))
assert(barDepth(barIndex)-.449+.156 < .311+.914/2,'Whole burger plate on counter')
for(const [i,k] of stools.entries()){
 const p=counter(null).sub(k,barDepth(i))
 if(i===barIndex)assert(near(p,bar.chair))
 const d=center.z-p.z
 assert(d>archLine[1]-.5&&d<archLine[3])
 assert(p.x>center.x+.73&&p.x<center.x+1.09)
 assert(g.inside(p.x,p.z)||g.occupied(p.x,p.z,.163))
 if(i)assert(Math.abs(stools[i-1]-k)>.64)
}
for(const {p,lift} of bases){
 const d=center.z-p.z
 if(d>archLine[1])assert(p.x<center.x&&lift===tall)
 if(p.x>center.x)assert(d>3&&d<archLine[1])
}
let usable=0
tables(null,null,(p,j,s,d,lift)=>{
 const t=playable.find(t=>near(t.chair,p)),busy=patrons.filter(q=>near(p,q))
 assert(busy.length<=1)
 if(!t)return
 assert(!busy.length)
 assert(Math.abs(t.top-lift-.464)<.0001)
 assert.equal(t.foot,lift?.233:0)
 assert.equal(t.rail,lift?.219:0)
 assert(near(p.sub(0,.388),t.plate))
 assert(Math.abs(t.plate.y-p.y-.7865-lift)<.0001)
 const [x,z]=t.approach
 assert(Math.abs(x-center.x)<.16&&Math.abs(z-p.z)<.01)
 assert(!g.occupied(x,z,.317)&&!g.inside(x,z))
 usable++
})
assert.equal(usable,7)
// Keep the sidewalk open to through traffic and to visitors coming off
// the brick walk. Both sides of the folded glass line have seated guests.
let fronts=0,chairs=0,terrace=0
windowTables(null,p=>{
 assert(g.inside(p.x,p.z))
 fronts++
},(p,i,s,k)=>{
 const guests=world.life.crowd.static.filter(t=>near(t,p))
 assert.equal(guests.length,k?1:0)
 assert(g.inside(p.x,p.z))
 if(k){
  assert.equal(guests[0].k,k)
  assert(Math.abs(Math.sin(guests[0].a-p.a)-1)<.001)
  terrace++
 }
 chairs++
})
assert.deepEqual([fronts,chairs,terrace],[6,12,4])
tour(world,{
 sidewalk:[[131.24,-9.392],[134.911,-9.367],[138.712,-9.354]],
 toDoor:[[131.742,-9.403],[134.716,-9.409],[134.864,-10.129],[134.904,-12.319],[134.94,-16.322]],
 fromBryant:[[138.412,-9.342],[134.908,-9.342],[134.916,-10.612],[134.911,-12.626]]
},{threshold:.74})
// Walk all the way up the center aisle, out past the podium and
// through the outward-swinging leaf. The bar rail must stay clear.
for(let d=-1;d<kitchen-.83;d+=.021){
 const z=center.z-d
 assert(!g.occupied(center.x,z,.342)&&!g.inside(center.x,z),'aisle at '+d)
}
let samples=0,failed=[],blocked=[]
const tested=new Set()
for(let j=0;j<b.vi;j++){
 let i=j*5,x=b.v[i],y=b.v[i+1],z=b.v[i+2]
 if(y<.298||y>1.984||z>-11.43||z<center.z-kitchen)continue
 // If a solid is tall enough to obstruct the walk, no part of its
 // waist-high section should fall outside a modeled collision volume.
 let k=Math.round(50*x)*10000+Math.round(50*z)
 if(!tested.has(k)&&!g.occupied(x,z,.225)&&!g.inside(x,z))blocked.push([x,y,z])
 tested.add(k)
}
if(blocked.length)console.log('Vertices outside colliders',blocked.length,blocked.slice(0,3),blocked.slice(-2))
for(let [id,X,W,D] of [[4,131.12,7.62,kitchen]]){
 for(let i=0;i<W*5;i++)for(let j=0;j<D*5;j++){
  let x=X+i/5,z=-11.43-j/5
  if(g.inside(x,z)||g.occupied(x,z,.287))continue
  assert(Math.abs(g.floor({x,z})-.162)<.003)
  samples++
  let exit=w.planner.fromStore([x,z],id)
  if(!exit){failed.push([x,z,'no route']);continue}
  let p={x,z}
  for(let [X,Z]of exit.slice(1)){
   g.move(p,X-p.x,Z-p.z)
   if(Math.hypot(p.x-X,p.z-Z)>.018){failed.push([x,z,X,Z]);break}
  }
 }
}
console.log(samples,'dining room starts,',failed.length,'failed exits')
if(failed.length)console.log(failed.slice(0,5))
assert.equal(failed.length,0)
assert.equal(blocked.length,0)
for(let [x,z,place] of [[134.93,-14.813],[134.936,-18.514],[135.032,-25.98],[134.967,-27.305],[136.6,-29.843],[133.16,-12.383]].map(p=>[...p,'Local Union 271'])){
 w.go({x,z,a:1.31,b:.011})
 assert.equal(w.place,place)
 assert(w.guide(8),'route from '+[x,z])
 let n=0
 while(!w.trail.finished&&n++<23000){
  w.trail.advance(g,w.p,.154)
  assert(w.trail.stalled<1.1,'stuck on way to Paly '+[w.p.x,w.p.z])
 }
 assert(w.trail.finished)
 console.log('to Paly from',place,x,z,Math.round(w.trail.total),'m')
}


// A shoulder ray can pass the first post and land between a brace
// and the heater. At the map arrival, keep the whole lens on the
// sidewalk side of that row, even with a narrow field of view.
// Model a clear ray through a gap between the posts. CameraWalks
// exercises the renderer’s complete collider separately.
globalThis.cameraLimit=()=>1
const arrival=stops.findIndex(v=>v.id==='local271')
const beam=patio(null,1).z-patioDepth/2
const entry=new Walker(world)
entry.follow.enabled=true
let shift=0
for(const fov of [44,50,60,62,72,84,90]){
 entry.go(arrival);entry.p.fov=fov
 let cam=entry.follow.camera
 for(let i=0;i<8;i++){
  entry.stepFrame(1/60,0,0,false)
  assert(cam.z<beam-.15&&cam.z>entry.p.z+1.99&&cam.y>1.78,
    'Clear the heater and keep the walker visible at '+fov)
 }
 entry.stepFrame(1/60,0,0,false,1,true)
 assert.equal(cam.z,entry.p.z)
 entry.stepFrame(1/60,0,0,false)
 for(let i=0;i<720;i++){
  const {x,y,z}=cam
  entry.aim(Math.PI/360,0)
  entry.stepFrame(1/60,0,0,false)
  shift=Math.max(shift,Math.hypot(cam.x-x,cam.y-y,cam.z-z))
 }
 assert(cam.z<beam-.15)
 entry.go(arrival);entry.p.a=0
 entry.stepFrame(1/60,0,0,false)
 assert(cam.x<entry.p.x-3.18,'Keep the long view down University')
}
console.log('Parklet turn, peak step',shift)
delete globalThis.cameraLimit
assert(shift<.08)
