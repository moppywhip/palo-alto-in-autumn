// Two independent signals, the market exit and the approach behind PAC.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {targets} from '../src/directory.js'
import {paly} from '../src/places.js'
import {villagePos as P,villageLocal as L,southLandings} from '../src/villagePlan.js'
import {cross,east,west,eastPoint,walkDepth,embarcaderoLights} from '../src/losTrancosPlan.js'
import {tour} from './sidewalkTour.mjs'
const {hypot,cos,sin,abs}=Math
const w=new World(JSON.parse(readFileSync('geo/world.json')),null),g=w.nav
const routes={
 oak:[[166.442,82.405],[165.51,83.939],[164.627,89.453],[166.692,96.306],[168.438,103.448],[173.593,112.221],[173.596,117.255],[172.391,121.629]],
 accessible:[[182.372,84.017],[182.361,88.227],[182.817,92.381]],
 palms:[[253.423,90.243],[253.17,95.629],[253.224,99.125],[253.967,110.641],[254.262,113.603],[249.734,117.284],[249.968,126.454],[249.261,145.819],[254.61,151.048],[256.101,154.747],[257.622,156.734],[258,162.568]],
 side:[[237.659,115.651],[249.861,115.902]],
 cross:[[249.947,126.57],[249.301,146.521],[254.93,153.752]],
 walk:[[248.708,162.81],[242.734,161.38],[236.687,160.036],[228.135,157.81],[223.82,157.23]],
 street:[[138.7,119.743],[153.614,118.247],[160.408,118.519],[186.647,119.47],[201.09,121.844]],
 eastWalk:[[179.221,143.133],[179.246,145.326],[179.865,158.121]],
 westWalk:[[163.272,153.9],[163.044,145.006],[163.188,142.511]],
 drive:[[164.061,142.398],[166.083,142.397],[172.287,142.658],[177.777,142.909],[179.108,142.862]]
}
const walk=tour(w,Object.fromEntries(Object.entries(routes).map(([name,r])=>[name,r.map(p=>P(...p))])))
const local=(a,x,z)=>[x*cos(a)+z*sin(a),z*cos(a)-x*sin(a)]
const ramps=g.aprons.filter(p=>p[7]==='Embarcadero')
assert.equal(ramps.length,5)
for(let [x,z,X,Z]of southLandings){
 const d=hypot(x-X,z-Z),u=(X-x)/d,v=(Z-z)/d
 for(let s of [-.215,0,.215])for(let t=-.24;t<=1.8;t+=.05){
  const p=P((x+X)*.5+s*u-t*v,(z+Z)*.5+s*v+t*u)
  assert(!g.occupied(...p,.316))
  assert(abs(g.height(...p)-(t<0?.278:t>walkDepth?.162:.278-.111*t/walkDepth))<.007)
 }
}
assert(g.occupied(...P(170.787,151.23),.324),'missing drive island')
assert(g.occupied(...P(174.157,90.906),.324),'missing oak')
const roads=w.life.traffic.filter(t=>t.name==='Embarcadero Road')
assert.equal(roads.length,2)
for(let s of roads)for(let [i,stop] of s.stops.slice(-2).entries()){
 const sig=embarcaderoLights[i],side=s.side
 const [x,z]=L(...s.point(stop.t-stop.d*side)),[u,v]=L(...sig)
 const [t,d]=local(!i&&side>0?west:east,x-u,z-v)
 assert(stop.signal)
 assert(abs(stop.d-sig[side>0?2:3]-3.202)<.001)
 assert(abs(t+side*stop.d)<.041&&abs(d-side*1.717)<.022)
}

// Both directions of guided walking should use the gap in the raised
// arcade between the palms and the yellow school crossing to the east.
const market=targets.find(t=>t.room==='Trader Joe’s'),player=new Walker(w)
const [cx,cz]=eastPoint(cross),distance=[]
for(let [a,b]of [[market,paly],[paly,market]]){
 player.go(a)
 assert(player.guide(targets.indexOf(b)))
 const path=player.trail
 let yellow=0,arcade=0
 const route=path.line.map(p=>L(...p))
 for(let i=1;i<route.length;i++){
  let [x,z]=route[i-1],[X,Z]=route[i]
  const n=Math.ceil(hypot(x-X,z-Z)*50)
  for(let j=0;j<n;j++){
   const u=x+(X-x)*j/n,v=z+(Z-z)*j/n
   const [t,d]=local(east,u-cx,v-cz)
   if(abs(d)<=6.52&&abs(t)<10){
    assert(abs(t)<1.99,'off school crossing')
    yellow++
   }
   if(abs(v-98.7)<.23&&abs(u-253.5)<10){
    assert(u>251.75&&u<255.38,'off market ramp')
    arcade++
   }
  }
 }
 assert(yellow>=650&&arcade>=21)
 for(let i=0;i<9200&&!path.finished;i++)path.advance(g,player.p,.145)
 assert(path.finished)
 distance.push(path.total)
}
console.log({walk,ramps:ramps.length,distance})
