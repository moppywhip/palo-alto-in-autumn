// The 2025 station view has three tan supports in the central strip.
// The two alignments need independent stationing at the throat. A mast
// placed to either side of the platform would obstruct a doorway.
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {separatePanels} from '../src/panels.js'
import {setPrinter} from '../src/atlas.js'
import {railWalls,railRise,trackX,trackCenter,platform} from '../src/track.js'
import {paloMasts,paloElectrification,wireSpan,lastMast} from '../src/caltrainMasts.js'
import {overhead} from '../src/caltrainCorridor.js'
import {coachPose} from '../src/train.js'
import {trainCamera,railPitch,railYaw} from '../src/caltrainCamera.js'

const {min,abs,hypot}=Math
const {masts,anchors}=paloMasts(trackX)
const inStation=masts.filter(m=>platform(m.z))
assert.deepEqual(inStation.map(m=>m.z),[-89.12,-35.87,27.44])
for(const m of inStation){
 assert.equal(m.kind,'central')
 assert.equal(m.x,trackCenter(m.z,true))
 assert(m.arms.length===2&&m.arms[0]<-5.5&&m.arms[1]>5.5)
}
assert(new Set(masts.map(m=>m.kind)).size===5)
const walls=[],nav={city:{oldPaloAlto:true},barriers:walls,disc(x,z,r){walls.push({x,z,r})},
 wall(x,z,X,Z,r){walls.push({x,z,X,Z,r})},post(){},rect(){}}
railWalls(nav)
for(const {x,z,arms,bridge} of masts){
 assert(walls.some(w=>w.x===x&&w.z===z&&w.r>=.35))
 for(const d of [1,-1])assert(abs(trackX(z,d,true)-x)>2.7)
 for(const arm of arms)assert([1,-1].some(d=>abs(x+arm-trackX(z,d,true))<1e-6))
 if(bridge)assert(masts.some(m=>m.z===z&&abs(x+2*bridge-m.x)<1e-4&&m.bridge===-bridge))
}
for(const {x,z,r} of walls){
 if(r!==.323&&r!==.356)continue
 if(platform(z))assert(abs(x-trackCenter(z,true))<.01)
}

// Follow the feeder, messenger and static lines through the joins to
// the southern corridor. Verify the actual attachment heights in each
// detail tier, including when the middle span crosses the rail bridge.
let pieces=0,smallest=Infinity,frames=0,wires=0
// Read the stream in the order consumed by the native cable pass.
function segments({i,ii,v,n}){
 const rows=[]
 for(let j=0;j<ii;j+=3){
  const k=i[j]
  if(n[k*4+3]!==M.CABLE)continue
  assert.deepEqual([...i.slice(j,j+6)],[k,k+1,k+2,k,k+2,k+3])
  const centre=(a,b)=>[0,1,2].map(d=>(v[5*(k+a)+d]+v[5*(k+b)+d])/2)
  const a=centre(0,3),b=centre(1,2),edge=centre(0,0)
  const r=hypot(...a.map((q,j)=>q-edge[j]))
  assert(r>.0089&&r<.0151)
  assert(hypot(...a.map((q,j)=>q-b[j]))>.15)
  rows.push([a,b,r])
  j+=3
 }
 return rows
}
const spans=[[],[]],mastJobs=[],bounds=new Map()
const add=(x,z,make,args,radius)=>{
 assert(Number.isFinite(x+z+radius))
 bounds.set(args,(X,Z)=>assert(hypot(X-x,Z-z)<=radius,'culling bounds at '+z))
 if(make===wireSpan)spans[args.d>0?0:1].push(args)
 else mastJobs.push({make,args})
}
paloElectrification(add,trackX,railRise)
overhead(add,trackX)
assert.equal(mastJobs.length,masts.length)
setPrinter(()=>[0,0,1,1])
for(const l of [0,1,2]){
 for(const {make,args} of mastJobs){
  const b=new Batch()
  make(b,args,l)
  assert(b.vi>96)
  for(let j=0;j<b.vi;j++){
   const k=5*j,x=b.v[k],z=b.v[k+2],y=b.v[k+1]-args.rise
   assert(Number.isFinite(x+y+z))
   bounds.get(args)(x,z)
   if(y<5.04)for(const d of [1,-1])assert(abs(x-trackX(z,d,true))>2.36)
  }
 }
}
for(let i=0;i<2;i++){
 const rows=spans[i],d=i?-1:1
 assert.equal(anchors[i].at(-1).z,lastMast)
 for(let k=0;k<rows.length;k++){
  const span=rows[k],{a,b}=span
  if(k)assert.deepEqual(a,rows[k-1].b)
  assert(b.z-a.z>17&&b.z-a.z<71)
  assert.equal(a.x,trackX(a.z,d,true))
  const ends=[a,b].flatMap(v=>[[v.x,7.25],[v.staticX,9.711],[v.feedX,8.429]]
   .map(([x,y])=>[x,railRise(v.z,true)+y,v.z]))
  let standard
  for(const l of [0,1,2]){
   const building=new Batch()
   wireSpan(building,span,l)
   const lines=segments(building)
   assert(lines.length>=15)
   if(!l)standard=lines
   // The visible centre and the radius must agree on both sides of
   // every detail transition, including after facade separation.
   separatePanels(building)
   assert.deepEqual(segments(building),standard)
   for(const end of ends)assert(lines.some(line=>line.slice(0,2).some(point=>
    hypot(...point.map((p,j)=>p-end[j]))<.0002)))
   wires+=lines.length
   const hits=ends.map(()=>false)
   for(let j=0;j<building.vi;j++){
    const n=j*5,x=building.v[n],y=building.v[n+1],z=building.v[n+2]
    assert(Number.isFinite(x+y+z))
    bounds.get(span)(x,z)
    if(abs(z-a.z)>.04&&abs(z-b.z)>.04)continue
    for(let k=0;k<hits.length;k++){
     const [X,Y,Z]=ends[k]
     if(hypot(X-x,Y-y,Z-z)<.017)hits[k]=true
    }
   }
   assert(hits.every(Boolean),'wire join '+a.z+' to '+b.z)
   pieces++
  }
 }
 // Camera lens clearance to the mast caps on both grades. Include
 // the vertical change between the carriage and the trailing camera.
 for(let z=-188;z<=lastMast+34;z+=.134){
  const c=coachPose(z,d,false,true)
  const q=trainCamera(c,{a:c.angle+railYaw(d),b:railPitch},64)
  for(const m of masts){
   if(abs(m.z-q.z)>1.4)continue
   const top=railRise(m.z,true)+(m.arms.length===2?9.912:9.745)
   smallest=min(smallest,hypot(q.x-m.x,q.z-m.z,q.y-top))
  }
  frames++
 }
}
assert(smallest>.48)
console.log('Caltrain supports and wire spans',{masts:masts.length,pieces,wires,frames,smallest})
