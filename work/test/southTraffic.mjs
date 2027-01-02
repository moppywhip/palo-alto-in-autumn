// Exercise the real signal, manual movement, crossing reservations and
// station tunnel. For a staged build pass the survey as the first argument.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {point} from '../src/calUnderCuts.js'
import {guideLanes} from '../src/guideCars.js'
import {specs} from '../src/motors.js'
import {signalPhase} from '../src/traffic.js'
import {bounds,inside} from '../src/mesh.js'
import {heights} from '../src/land.js'
import {crossings,hasEvergreen} from '../src/evergreenPlan.js'
import {hasParkPlaza} from '../src/caltrainPark.js'
import {surfaces} from '../src/southHorizonPlan.js'
import {stepInTraffic} from './stepInTraffic.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),{life,nav:g}=world
const roads=life.traffic.filter(l=>l.name==='Alma Street'||l.name==='El Camino Real')
const {abs,min,max,hypot,cos,sin}=Math
assert.equal(roads.length,4)
if(!data.oldPaloAlto){
 for(const l of roads)assert(l.point(l.len)[1]<1850)
 console.log('Alma and El Camino keep the original district limits')
 process.exit(0)
}
// A shared corner at Serra and two small islands on the Stanford
// slip lanes are easy to miss with an axis-aligned ramp. Approach
// from the pavement and follow the paint all the way over and back.
if(hasEvergreen(data))for(const {walks,masts}of crossings){
 for(const [x,z]of masts){
  assert.equal(g.skin(x,z),2)
  assert(g.occupied(x,z,.15))
 }
 for(const [x,z,X,Z]of walks){
  const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L
  const lead=2.07,p={x:x-lead*u,z:z-lead*v}
  g.stream.spawn(p,false)
  const n=Math.ceil((L+2*lead)/.072),d=(L+lead*2)/n
  for(const side of [1,-1]){
   for(let i=1;i<=n;i++){
    const y=g.floor(p),t=(side>0?i:n-i)*d-lead
    g.move(p,side*d*u,side*d*v)
    assert(hypot(p.x-x-u*t,p.z-z-v*t)<.004,'Blocked crossing at '+[p.x,p.z])
    assert(abs(g.floor(p)-y)<.034,'Raised kerb at '+[p.x,p.z])
    if(t>.4&&t<L-.4)assert.equal(g.skin(p.x,p.z),1)
   }
  }
 }
}
// The Stanford Avenue approach and the street survey are separate
// meshes. Cross the join just inside each curb, both lane centres,
// either side of the median and the edges of both sidewalks.
for(const [x,X,kind,y] of [
 [-753.265,-751.796,2,.139],[-751.796,-750.526,0,.105],
 [-750.526,-736.865,1,0],[-736.865,-735.250,0,.105],
 [-735.250,-718.293,1,0],[-718.293,-717.019,0,.105],
 [-717.019,-715.547,2,.139]
]){
 for(const u of [x+.042,(x+X)/2,X-.042])for(const dz of [-.1,-.027,.027,.1]){
  assert.equal(g.skin(u,2140+dz),kind,'El Camino seam at '+[u,dz])
  assert.equal(g.height(u,2140+dz),y)
 }
}
// Walk the full 27 metres to each shopfront and back. On the east
// side step out from the garage to pass behind the pickup counter,
// then return to the inner half of the walk before the next frontage.
for(const route of [
 [[-754.771,2156.03],[-759.226,2183.03]],
 [[-718.998,2156.03],[-721.042,2167.777],[-722.438,2170.983],
  [-723.420,2176.662],[-723.394,2177.823],[-723.696,2183.03]]
]){
 const [x,z]=route[0],p={x,z}
 g.stream.spawn(p,false)
 for(const [X,Z]of [...route.slice(1),...route.slice(0,-1).reverse()]){
  const n=Math.ceil(hypot(X-p.x,Z-p.z)/.08),dx=(X-p.x)/n,dz=(Z-p.z)/n
  for(let i=0;i<n;i++){
   const h=g.floor(p)
   g.move(p,dx,dz)
   assert.equal(g.skin(p.x,p.z),2,'Left Oxford walk at '+[p.x,p.z])
   assert(abs(g.floor(p)-h)<.021,'Step at '+[p.x,p.z])
   assert(!g.occupied(p.x,p.z,.276),'Blocked Oxford walk at '+[p.x,p.z])
  }
  assert(hypot(p.x-X,p.z-Z)<.01,'Detour at '+[X,Z])
 }
}
// The garage at 2051 leads directly to the shoulder. Check the kerb
// and the full incline, including both wheel tracks.
{
 const [x,z,u,v,w,d]=data.surveyedAprons.find(q=>q[7]===62606)
 assert(w>=2.79&&d>=1.26)
 for(const offset of [-.79,0,.79]){
  let h=0
  for(let i=-2;i<=14;i++){
   const a=x+u*offset-v*.1*i,b=z+v*offset+u*.1*i,y=g.height(a,b)
   assert(y>=h-.0001&&y<=h+.0211,'Broken driveway at '+[a,b])
   assert(!g.occupied(a,b,.24))
   h=y
  }
  assert.equal(h,.139)
 }
}
const page=hasParkPlaza(data)
const paving=surfaces.filter(([k,p])=>{
 if(k!==1)return false
 const [x,z,X,Z]=bounds(p)
 return x< -698&&X> -790&&Z>=2929&&z<3113
})
// Outside the playable area the static survey supplies the road,
// including the elevation used by the renderer.
function roadGrade(x,z){
 if(z<2929||!page||x< -753&&z<2941)return g.skin(x,z)===1?g.height(x,z):undefined
 const p=paving.find(([,o,...holes])=>inside(x,z,o)&&!holes.some(q=>inside(x,z,q)))
 return p&&heights[p[0]]
}
const [L,W,,axle]=specs[7] // The longest and widest vehicle in this fleet.
const crowd=life.crowd
const people=[...crowd.static,...crowd.patrons,...crowd.shoppers]
for(const group of [crowd.commuters,crowd.strolls])for(const lane of group.lanes){
 for(const {pos}of new Set(lane.people.map(p=>p.walkline||lane))){
  for(let i=0;i<pos.length;i+=3)people.push({x:pos[i],z:pos[i+2]})
 }
}
let samples=0,closest=Infinity
for(const l of roads){
 const alma=l.name==='Alma Street',first=alma?1815:1490
 assert(l.point(l.len)[1]>=(page&&!alma?3104:2845))
 for(const p of people){
  if(p.z<first||p.x< -875||p.x> -110)continue
  const [t]=l.street.project(p.x,p.z),[x,z]=l.point(t)
  closest=min(closest,hypot(x-p.x,z-p.z))
 }
 assert(closest>2.1)
 const start=l.street.project(alma?-173:-620,first)[0]
 for(let t=start;t<l.len-3.2;t+=.412){
  const [x,z]=l.point(t),[X,Z]=l.point(t+.412)
  assert(abs(hypot(X-x,Z-z)-.412)<.0007,'speed discontinuity at '+[x,z])
  const [a,b]=l.point(t-axle),[A,B]=l.point(t+axle)
  const span=hypot(A-a,B-b),u=(A-a)/span,v=(B-b)/span
  // A complete pickup footprint, with space for the mirrors.
  assert(l.valid[Math.round(t)],l.name+' blocked lane at '+[x,z])
  for(const h of [-L*.5,0,L*.5])for(const k of [-W*.5-.12,0,W*.5+.12]){
   const i=x+h*u-k*v,j=z+h*v+k*u
   assert(abs(roadGrade(i,j))<.01&&!g.occupied(i,j,.165)&&!g.inside(i,j),l.name+' body at '+[i,j])
   samples++
  }
  if(!alma){
   const d=l.side*4.63
   assert(roadGrade(x-v*d,z+u*d)!==undefined,'Entering the bus and cycle lane at '+[x,z])
  }
 }
}

// An arterial approach can be inside a comfortable stopping distance
// at the start of amber. Watch the decision all the way through red.
const stops=roads.flatMap(l=>l.stops.filter(s=>s.arterial).map(s=>({
 l,s,bar:s.t-l.side*s.d,passed:0,held:0
})))
assert.equal(stops.length,(page?6:4)+(hasEvergreen(data)?4:0))
for(const {s,l,bar} of stops){
 assert.equal(s.axis??l.along,false)
 const [x,z]=l.point(s.t)
 if(z<2200){
  const [A,B,C,D]=crossings[z<1900?0:1].bars[l.side>0?0:1]
  assert(x>A&&x<C&&abs(z-B-(x-A)*(D-B)/(C-A))<.002)
  assert(abs(s.t-bar)>L*.5+.35)
  continue
 }
 if(z<2800)continue
 // The middle through lane crosses each 12-inch limit line, with
 // the longest car still clear of the paint when held on red.
 const [X,Z,X2,Z2]=l.side>0?[-762.341,2906.51,-744.47,2906.8]:[-744.607,2954.063,-726.894,2952.511]
 assert(x>X&&x<X2&&abs(z-Z-(x-X)*(Z2-Z)/(X2-X))<.02)
 assert(abs(s.t-bar)>L*.5+.35)
}
life.traffic=roads
const dt=1/20
let gap=Infinity,slow=0,under=0
for(let n=0;n<7200;n++){
 const time=81+n*dt
 // A person beneath Alma must neither reserve nor obstruct the road.
 life.move(dt,time,...point(-172),true)
 for(const l of roads)for(const [j,car]of l.tracks.entries()){
  const next=l.tracks[(j+1)%l.tracks.length]
  gap=min(gap,(next.at-car.at+l.len)%l.len)
  if(l.name==='Alma Street'){
   const [x,z]=l.point(car.at)
   if(abs(z-2490)<2){
    assert(car.v>1)
    under++
   }
  }
 }
 for(const stop of stops){
  const {l,bar}=stop
  for(const car of l.tracks){
   const dist=(car.at-bar)*l.side
   if(abs(dist)<47)slow=max(slow,((car.prior??car.v)-car.v)/dt)
   if(dist>0&&dist<=car.v*dt){
    assert(signalPhase(time,false)!==0,'red at '+l.point(bar))
    stop.passed++
   }
   if(abs(dist)<.15&&car.v<.1)stop.held++
   assert(!(dist>4&&dist<stop.s.clearance-5&&car.v<.1),'queue on crossing at '+l.point(car.at))
  }
 }
 for(const l of roads)for(const car of l.tracks)car.prior=car.v
}
assert(under>50&&gap>5.9&&slow<4.81)
for(const s of stops)assert(s.held&&s.passed)

// Check the front wheel against the side of a stopped car, then back
// away. The rider should be free to leave immediately in either gear.
const nav={move(p,a,b){p.x+=a;p.z+=b},floor(){return 0}}
life.nearby=[{x:-771,z:2546,y:0,U:0,V:1,L:L*.5+.324,W:W*.5+.333,lower:false}]
for(const side of [-1,1])for(const bike of [true,false]){
 const p={x:-771+side*4,z:2546}
 life.pedestrianStep(nav,p,-4*side,0,bike)
 const clearance=abs(p.x+771)-W*.5
 assert(bike?clearance>.89&&clearance<1:clearance>.27&&clearance<.4)
 life.pedestrianStep(nav,p,side,0,bike)
 assert(abs(abs(p.x+771)-W*.5-clearance-1)<.001)
}
life.nearby.length=0

// Both directions at each through crossing, including an underground
// route where no driver should be reserved by the guide.
const w=new Walker(world)
w.targets=w.targets.slice()
let trips=0,body=Infinity,wheel=Infinity
for(const [a,b,tunnel]of [
 [[-798.58,2519.74],[-763.02,2513.46]],
 [[-796.865,2538.95],[-760.395,2537.55]],
 [[-801.215,2421.48],[-764.515,2416.675]],
 [[-803.345,2439.565],[-766.635,2433.58]],
 [[-783.525,2317.155],[-748.005,2323.55]],
 [[-787.535,2337.195],[-751.73,2341.905]],
 [[-181.88,2073],[-165.053,2073]],
 [[-181,2500.863],[-162.11,2500.863]],
 [point(-235.19),point(-136.431),true]
])for(const [from,to,yaw]of [[a,b,0],[b,a,Math.PI]]){
 const id=w.targets.push({x:to[0],z:to[1],a:yaw,b:0})-1
 for(const bike of [false,true]){
  w.go({x:from[0],z:from[1],a:yaw,b:0})
  w.t=bike?12.12:1.5
  w.bike=bike
  assert(w.guide(id),'route from '+from)
  const groups=guideLanes(w.trail,roads)
  assert.equal(groups.flatMap(s=>s.lanes).length,tunnel?0:2)
  let frames=0
  while(w.guiding){
   assert(++frames<=24*75,'blocked at '+from)
   stepInTraffic(w,1/24,0,0,false,1)
   if(w.height< -1)continue
   const {x,z}=w.p,a=w.follow.yaw
   for(const l of roads)for(const car of l.tracks){
    const [u,v]=l.point(car.at)
    if(abs(x-u)>6||abs(z-v)>7)continue
    const [len,width,,base]=specs[car.model]
    const [A,B]=l.point(car.at-base),[C,D]=l.point(car.at+base)
    const span=hypot(C-A,D-B),q=(C-A)/span,s=(D-B)/span
    const dist=t=>{
     const dx=x-u+t*cos(a),dz=z-v+t*sin(a)
     return max(abs(dx*q+dz*s)-len*.5,abs(dz*q-dx*s)-width*.5)
    }
    body=min(body,dist(0))
    if(bike)wheel=min(wheel,dist(-.552),dist(.552))
   }
  }
  assert(hypot(w.p.x-to[0],w.p.z-to[1])<.7)
  trips++
 }
}
assert(body>.42&&wheel>.36)
console.log('Southern traffic',samples,'footprint checks,',stops.reduce((a,b)=>a+b.passed,0),'signal passes,',trips,'trips, minimum body and wheel clearance',body.toFixed(2),wheel.toFixed(2))
