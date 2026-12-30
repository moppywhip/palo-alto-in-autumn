// Render the real gallery and every furnished room into CPU batches.
// Catch a sealed side window, a second backing wall or a misplaced hinge
// even when the navigation mesh still admits the walker.
import assert from 'node:assert/strict'
import {Batch,edge} from '../src/mesh.js'
import {checkCell} from '../src/verify.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {villageWindows} from '../src/villageWindows.js'
import {suiteFront,suiteBands,withinSuite} from '../src/villageSuitePlan.js'
import {villageStructure,runs} from '../src/villageRoofs.js'
import {village,villageWalls} from '../src/villagePlan.js'

const near=(a,b)=>Math.abs(a-b)<.001
// A narrow fascia can slice through a room even when all three vertices
// and the centroid are outside it. Clip each triangle to the open volume
// between the floor and the ceiling, leaving a 16 cm reveal at each wall.
function volumeCheck(suites){
 const volumes=suites.flatMap(s=>suiteBands(s).map(([a,d,l,r])=>{
  const f=suiteFront(null,s),bounds=[l+.16,.16-r,a+.16,.16-d,f.y+.02,-f.y-2.755]
  return {s,f,bounds}
 }))
 return function clearRooms(b,owner){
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
}

export function checkFronts(suites,lights,bays,inspect){
 const fixtures=[],lamps=[],mock={nav:{rect(){},post(){}},lotCars:[],light:{add(...args){lamps.push(args)}}}
 setPrinter(()=>[0,0,1,1])
 villageWindows(mock,(x,z,draw,v,r)=>fixtures.push({x,z,draw,v,r}))
 const clearRooms=volumeCheck(suites)
 let faces=0
 for(const s of suites){
  const shops=fixtures.filter(q=>q.v.text===s.name)
  assert.equal(shops.length,1,s.name+' has multiple overlapping interiors')
  const {x,z,draw,v,r}=shops[0],front=suiteFront(null,s),h=(s.hi-s.lo)/2
  const doors=[s,...(s.extraDoors||[])].map(d=>front.sub(d.offset+d.hinge*d.opening*.5,-d.recess))
  const walls=villageWalls[s.building]
  const slope=s.corner?1/Math.tan(edge(walls,(s.wall+s.corner)%(walls.length/2)).a-edge(walls,s.wall).a):0
  const light=lights.find(q=>q.name===s.name)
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
     const j=doors.findIndex(p=>near(p.x,Math.abs(u)-4096)&&near(p.z,w-4096))
     assert(j>=0,s.name+' hinge outside frame')
     hinges.add(j)
     if(material===M.SIGN)stamp++
    }else if(material===78&&y>front.y+1.9){
     const X=(a-front.x)*front.u+(t-front.z)*front.v
     const Z=(t-front.z)*front.u-(a-front.x)*front.v
     if(Math.abs(Z)<.05)forward++
     if(s.corner&&Math.abs(X-s.corner*h-Z*slope)<.05)side++
    }
   }
   assert.equal(hinges.size,doors.length,s.name+' door count')
   assert(forward>=4)
   if(s.corner)assert(side>=4,s.name+' missing side window')
   inspect(s,level,{b,stamp,side,hinges,forward,front})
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
  if(draw.name==='covered'&&bays[key])covered.set(key,draw)
 })
 assert.equal(shell.length,1)
 assert.equal(covered.size,Object.keys(bays).length)
 for(const level of [0,1,2]){
  const b=new Batch()
  shell[0](b,2,level)
  clearRooms(b)
  for(const [k,draw] of covered){
   const b=new Batch(),f=village(null).sub(...runs[k].slice(0,3))
   draw(b,k,level)
   clearRooms(b)
   for(const [a,c] of bays[k]){
    let wood=0
    for(let i=0;i<b.ii;i+=3){
     const mid=j=>(b.v[5*b.i[i]+j]+b.v[5*b.i[i+1]+j]+b.v[5*b.i[i+2]+j])/3
     const x=mid(0)-f.x,z=mid(2)-f.z,u=x*f.u+z*f.v,v=z*f.u-x*f.v
     if(u<a+.2||u>c-.2||v<.4||v>3.1||mid(1)<2.42)continue
     const m=b.n[4*b.i[i]+3]
     assert(m!==M.TILE&&m!==M.ROOF,'Clay cover above open timber at '+[k,u,v])
     if(m===M.PLANK)wood++
    }
    assert(wood>20,'Missing pergola timbers')
   }
  }
 }
 console.log({rooms:suites.length,faces})
}
