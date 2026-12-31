import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
import {house} from '../src/house.js'
import {facing} from '../src/porchFrame.js'
import {prepareHomes} from '../src/homeSurvey.js'
import {connection} from '../src/aprons.js'
import {surface,roofClearance} from './surface.js'

// These values describe the intended facade, independently of the generated mesh.
export function checkPorches(plan,extra=()=>{},pavement=()=>{}){
 setPrinter(()=>[0,0,1,1])
 const d=JSON.parse(readFileSync('geo/world.json'))
 const {nav,batch:b}=new World(d,null)
 const sites=d.b.filter(row=>plan[row[0]])
 assert.equal(sites.length,Object.keys(plan).length)
 const before=JSON.stringify(sites)
 prepareHomes(d)
 assert.equal(JSON.stringify(sites),before)
 let samples=0,bays=0,drives=0,rays=0
 function open(x,z,r=.301){
  assert(!nav.occupied(x,z,r)&&!nav.inside(x,z),'blocked at '+[x,z])
  samples++
 }
 b.growth=[]
 b.expandGarden=true
 for(const row of sites){
  const id=row[0],edge=facing(null,row)
  const [depth,,,drive]=row[11][2]
  const [dx,B,D,toe,bay,projection,turn,walk]=plan[id]
  const f=turn?edge.sub(turn[0],turn[1],turn[2]):edge
  if(drive){
   assert(connection(drive)>0,'missing curb cut at '+id)
   drives++
  }
  // A repeated eave or face vertex can bridge an open courtyard when
  // triangulated, even if both the elevation and the walk are clear.
  const [,,vertices,faces,,drip]=row[10]
  for(const ring of [drip,...faces.flatMap(face=>face.slice(2))]){
   assert.equal(new Set(ring).size,ring.length,'repeated roof corner '+id)
   assert(ring.length>=3&&ring.every(v=>v>=0&&v<vertices.length/3),'roof index '+id)
  }
  // Walk from the public pavement through each gate as far as the step.
  if(turn)for(let z=depth+1.36;z>turn[4];z-=.067)
   for(let x of [turn[3]-.189,turn[3],turn[3]+.189]){
    const [X,,Z]=edge.p(x,0,z)
    open(X,Z)
   }
  for(let z=turn?(turn[5]??2.381):depth+1.36;z>toe+.421;z-=.067)
   for(let x of [-.189,0,.189]){
    const [X,,Z]=f.p(x+(walk?walk(z):dx),0,z)
    open(X,Z)
   }
  const [x,,z]=f.p(dx,0,toe-.21)
  assert(nav.occupied(x,z,.224)||nav.inside(x,z),'step missed '+id)
  for(let l=0;l<3;l++){
   b.vi=b.ii=b.growth.length=0
   house(b,row,l)
   const blocked=roofClearance(b,f)
   assert(!blocked,JSON.stringify({id,l,blocked}))
   assert(b.vi>500&&b.ii%3===0)
   assert(b.v.subarray(0,5*b.vi).every(Number.isFinite))
   assert(b.i.subarray(0,b.ii).every(j=>j<b.vi))
   // A side-facing door can leave the rear wall blank. It must still be
   // visible beyond both the original facade and the new porch header.
   for(let x of [dx-.172,dx+.082,dx+.219]){
    const hit=surface(b,f,x,B+1.174)
    assert(hit>=-D-.006&&hit<.338-D,JSON.stringify({id,l,x,hit,D}))
    rays++
   }
   const riser=surface(b,f,dx,.224,toe+.181)
   assert(Math.abs(riser-toe)<.064,JSON.stringify({id,l,riser,toe}))
   extra({id,l,row,f,b,nav,data:d})
   if(bay){
    const glass=surface(b,f,bay+.142,2.396,Math.max(1.12,projection+.24))
    assert(glass>projection&&glass<projection+.24,JSON.stringify({id,l,glass}))
    bays++
   }
  }
 }
 pavement(open)
 return {cottages:sites.length,drives,rays,bays,samples}
}
