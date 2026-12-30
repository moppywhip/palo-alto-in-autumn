// A single doorway serves both coffee windows. Check the final mesh so
// a later shell change cannot silently put a wall back through the café.
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {checkCell} from '../src/verify.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {villageWindows} from '../src/villageWindows.js'
import {suiteFront,suiteBands,withinSuite} from '../src/villageSuitePlan.js'
import {cornerSuites,mamahuhu,peets,coastalLights} from '../src/villageCoastalPlan.js'
import {pinwheel,claySquares} from '../src/villageCoastalFloor.js'
import {villageStructure} from '../src/villageRoofs.js'
import {villageLocal} from '../src/villagePlan.js'
const fixtures=[],lamps=[],mock={nav:{rect(){},post(){}},lotCars:[],light:{add(...args){lamps.push(args)}}}
setPrinter(()=>[0,0,1,1])
villageWindows(mock,(x,z,draw,v,r)=>fixtures.push({x,z,draw,v,r}))
const near=(a,b)=>Math.abs(a-b)<.001
// Each projected triangle must face up. The joints and beveled edges
// complete the floor exactly once, including the small cuts at the walls.
for(const [lay,s] of [[claySquares,mamahuhu],[pinwheel,peets]]){
 const w=s.hi-s.lo-.013,d=s.step?.[0]??s.depth
 for(const l of [0,1,2]){
  const b=new Batch()
  lay(new Frame(b,0,0,0),l,w,d)
  let area=0
  for(let i=0;i<b.ii;i+=3){
   const p=b.i[i]*5,q=b.i[i+1]*5,r=b.i[i+2]*5
   const a=(b.v[q+2]-b.v[p+2])*(b.v[r]-b.v[p])-(b.v[q]-b.v[p])*(b.v[r+2]-b.v[p+2])
   assert(a>0,'Inverted tile in '+s.name)
   area+=a*.5
  }
  assert(Math.abs(area-w*d)<.00001,'Overlapping tiles or uncovered floor in '+s.name)
 }
}
// A narrow fascia can slice through a room even when all three vertices
// and the centroid are outside it. Clip each triangle to the open volume
// between the floor and the ceiling, leaving a 16 cm reveal at each wall.
const volumes=cornerSuites.flatMap(s=>suiteBands(s).map(([a,d,l,r])=>{
 const f=suiteFront(null,s),bounds=[l+.16,.16-r,a+.16,.16-d,f.y+.02,-f.y-2.755]
 return {s,f,bounds}
}))
function clearRooms(b,owner){
 for(const {s,f,bounds} of volumes){
  if(s===owner)continue
  const point=i=>{
   const j=b.i[i]*5,x=b.v[j]-f.x,z=b.v[j+2]-f.z,y=b.v[j+1]
   const u=x*f.u+z*f.v,t=x*f.v-z*f.u
   return [u,-u,t,-t,y,-y]
  }
  for(let i=0;i<b.ii;i+=3){
   let polygon=[point(i),point(i+1),point(i+2)]
   for(let k=0;k<bounds.length&&polygon.length;k++){
    const cut=[]
    for(let j=0;j<polygon.length;j++){
     const a=polygon[j],c=polygon[(j+1)%polygon.length],p=a[k]-bounds[k],q=c[k]-bounds[k]
     if(p>=0)cut.push(a)
     if(p*q<0)cut.push(a.map((x,t)=>x+(c[t]-x)*p/(p-q)))
    }
    polygon=cut
   }
   if(polygon.length)assert.fail((owner?.name||'Outer shell')+' intrudes into '+s.name+' at '+polygon[0])
  }
 }
}
let faces=0
for(const s of cornerSuites){
 const shops=fixtures.filter(q=>q.v.text===s.name)
 assert.equal(shops.length,1,s.name+' has multiple overlapping interiors')
 const {x,z,draw,v,r}=shops[0],front=suiteFront(null,s),h=(s.hi-s.lo)/2
 const light=coastalLights.find(q=>q.name===s.name)
 assert(near(light.x,front.x)&&near(light.z,front.z)&&near(light.y,front.y))
 assert(near(light.ceiling-light.y,2.756))
 for(const [a,y,b,r,k] of light.lights){
  assert(withinSuite(s,a,b)&&y>light.y+2&&y<light.ceiling)
  assert(lamps.some(([u,w,R,K])=>near(u,a)&&near(w,b)&&r===R&&k===K))
 }
 for(const level of [0,1,2]){
  const b=new Batch(),hinges=new Set()
  draw(b,v,level)
  checkCell({x,z,k:s.name,extra:0},b)
  clearRooms(b,s)
  let side=0,forward=0,stamp=0
  for(let i=0;i<b.vi;i++){
   const [a,y,t,u,w]=b.v.subarray(i*5,i*5+5)
   assert(Math.hypot(a-x,t-z)<r,s.name+' outside culling radius')
   const material=b.n[i*4+3]
   if(Math.abs(u)>2048&&w>2048){
    const hinge=front.sub(s.offset+s.hinge*s.opening*.5,-s.recess)
    assert(near(hinge.x,Math.abs(u)-4096)&&near(hinge.z,w-4096))
    hinges.add(u+' '+w)
    if(material===M.SIGN)stamp++
   }else if(material===78&&y>front.y+1.9){
    const X=(a-front.x)*front.u+(t-front.z)*front.v
    const Z=(t-front.z)*front.u-(a-front.x)*front.v
    if(Math.abs(Z)<.05)forward++
    if(Math.abs(X+h)<.05)side++
   }
  }
  assert.equal(hinges.size,1,s.name+' needs one exterior door')
  assert(forward>=4)
  if(s===peets){
   assert(side>=4,'Missing glass on Los Trancos')
   if(level)assert.equal(stamp,4,'The logo must move on the door')
  }
  for(let i=0;i<b.ii;i+=3){
   const p=b.i[i]*5,q=b.i[i+1]*5,t=b.i[i+2]*5
   const a=b.v[q]-b.v[p],d=b.v[q+1]-b.v[p+1],g=b.v[q+2]-b.v[p+2]
   const A=b.v[t]-b.v[p],D=b.v[t+1]-b.v[p+1],G=b.v[t+2]-b.v[p+2]
   assert(Math.hypot(d*G-g*D,g*A-a*G,a*D-d*A)>0,s.name+' degenerate triangle '+i/3)
   faces++
  }
 }
}
const shell=[],covered=new Map()
villageStructure(mock,(x,z,draw,key)=>{
 if(draw.name==='mainRoof'&&key===2)shell.push(draw)
 if(draw.name==='covered'&&[6,7].includes(key))covered.set(key,draw)
})
assert.equal(shell.length,1)
assert.equal(covered.size,2)
for(const level of [0,1,2]){
 const b=new Batch()
 shell[0](b,2,level)
 clearRooms(b)
 for(const [k,draw] of covered){
  const b=new Batch()
  draw(b,k,level)
  clearRooms(b)
  for(const [a,c] of k===6?[[92.38,96.86],[117.52,121.783]]:[[67.33,75.21]]){
   let wood=0
   for(let i=0;i<b.ii;i+=3){
    const mid=j=>(b.v[5*b.i[i]+j]+b.v[5*b.i[i+1]+j]+b.v[5*b.i[i+2]+j])/3
    const [x,z]=villageLocal(mid(0),mid(2)),u=k===6?x:z,v=k===6?z-83.83:x-129.13
    if(u<a+.2||u>c-.2||v<.4||v>3.1||mid(1)<2.42)continue
    const m=b.n[4*b.i[i]+3]
    assert(m!==M.TILE&&m!==M.ROOF,'Clay cover above open timber at '+[x,z])
    if(m===M.PLANK)wood++
   }
   assert(wood>20,'Missing pergola timbers')
  }
 }
}
console.log({rooms:cornerSuites.length,faces})
