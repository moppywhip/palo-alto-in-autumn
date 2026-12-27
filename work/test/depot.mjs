import {passageAt,isOver} from '../src/under.js'
import {low,center} from '../src/depotPlan.js'
import {between} from '../src/pathPaving.js'
import {World} from '../src/world.js'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const d=JSON.parse(readFileSync('geo/world.json'))
const w=new World(d,null),g=w.nav
// Street, both ramps and both platforms share some of the same
// plan coordinates. A straight walk must reject the other level's
// furniture and preserve a continuous floor on each approach.
const bore=[-215.78,center]
const walks=[
 [[-251.682,-96.367],[-234.015,-96.367],[-234.015,center],bore,[-203.678,center],[-203.678,-125.776]],
 [[-230.776,-110.35],[-230.776,-138.196],[-228.28,-138.196],[-228.28,center],bore,[-199.764,center],[-199.764,-142.735]],
 [[-199.69,-142.2],[-199.69,center],[-203.646,center],[-203.646,-93.916]],
 [[-197.996,-121.244],[-197.996,-110.823],[-193.881,-110.823],[-193.881,-101.643],[-203.681,-101.643],[-203.681,center],[-234.024,center],[-234.024,-95.631]],
 [[-204.011,-103.152],[-204.011,-90.288],[-202.81,-87.466]],
 [[-195.173,-93.99],[-204.176,-93.99]],
 [[-204.07,-53.44],[-187.232,-53.44]],
 [[-208.024,-137.445],[-208.024,76.132]],
 [[-225.314,-137.445],[-225.314,76.132]],
 [[-225.042,-111],[-234.335,-111],[-234.335,-118]],
 [[-204.091,-80.183],[-204.091,-64.21],[-198.366,-64.21],[-200.241,-64.21],[-200.241,-71.143],[-200.241,-56.57],[-202.582,-56.57],[-204.116,-55.273]],
 [[-193.881,-119.471],[-193.881,-99.119],[-194.111,-89.013]]
]

let peak=0,steps=0,inside=0
for(let i=0;i<walks.length;i++)for(const reverse of [false,true]){
 const points=reverse?walks[i].slice().reverse():walks[i]
 const [x,z]=points[0],p={x,z,cut:isOver(x,z)?null:passageAt(x,z)}
 const stepFree=i===1
 let crossed=false
 for(let j=1;j<points.length;j++){
  const a=points[j-1],b=points[j],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.093)
  for(let k=1;k<=n;k++){
   const [X,Z]=between(a,b,k/n),y=g.floor(p)
   g.move(p,X-p.x,Z-p.z)
   const drift=Math.hypot(p.x-X,p.z-Z),rise=Math.abs(g.floor(p)-y)
   if(rise>(stepFree?.043:.172)||drift>.004)assert.fail(JSON.stringify({i,reverse,X,Z,rise,drift}))
   if(p.cut&&Math.abs(g.floor(p)-low)<.001)inside++
   if(Math.hypot(p.x-bore[0],p.z-bore[1])<.1&&p.cut)crossed=true
   peak=Math.max(peak,rise);steps++
  }
 }
 assert.equal(crossed,[0,1,3].includes(i))
}
for(const x of [-225.314,-208.024]){
 assert.equal(g.floor({x,z:center}),.455)
 assert.equal(g.floor({x,z:center,cut:passageAt(x,center)}),low)
}
const people=w.life.crowd.static.filter(p=>p.z> -97&&p.z< -54&&p.x> -235&&p.x< -197)
assert(people.filter(p=>p.x> -200).length>=5)
assert(people.filter(p=>p.x< -231).length>=6)
assert.equal(w.lotCars.filter(([x,z])=>x> -192.782&&x< -186.551&&z> -139&&z< -106).length,3)
console.log({steps,peak,inside,passengers:people.length})
