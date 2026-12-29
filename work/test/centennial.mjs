import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {centennial} from '../src/centennial.js'
import {garage,garageGuests} from '../src/garagePlan.js'
import {visit} from './shopVisit.js'
import {g,w,report} from './eastWalks.js'

function checkBlock(id,x0,x1){
 const mesh=new Batch()
 for(let i=0;i<3;i++){
  mesh.vi=mesh.ii=0
  centennial[id](mesh,null,i)
  console.log(id,i,mesh.vi,mesh.ii/3)
  for(let v=0;v<mesh.vi*5;v+=5){
   const x=mesh.v[v],y=mesh.v[v+1],z=mesh.v[v+2]
   if(!(x>x0&&x<x1&&y>-.15&&y<18&&z>8&&z<43.75))assert.fail('Bad geometry '+[id,x,y,z])
  }
 }
}
// A remodel must retire the old window shoppers. Their locations are
// valid city coordinates even if a new rack is standing there.
function population(t,visit){
 const expected=[],inside=w.life.crowd.patrons.filter(p=>t.contains(p.x,p.z))
 const count=(q,k)=>expected.push({x:q.x,z:q.z,k})
 visit(count,count)
 assert.equal(inside.length,expected.length)
 for(let {x,z,k} of expected){
  assert(inside.some(a=>a.k===k&&Math.hypot(a.x-x,a.z-z)<.002))
  assert(g.inside(x,z)||g.occupied(x,z,.231),'Walkable guest at '+[x,z,k])
 }
}
population(garage,garageGuests)
checkBlock(59404,142,162)
visit(centennial[59404],59404,garage,[
 [[garage.door,-1.714],[garage.door,1.253],[-2.601,3.01],[-2.677,7.737],[-2.743,10.426],[-2.603,12.607],[-.86,12.716],[.231,13.769],[.438,15.108]],
 [[-2.601,1.712],[1.735,1.914],[2.444,4.107],[2.696,7.57],[2.371,9.259],[1.953,11.443],[1.937,13.648],[3.731,13.55],[4.321,15.37]],
 [[-2.677,7.737],[-.243,8.524],[2.371,9.259]],
 [[-.117,13.769],[-.107,12.983],[-2.632,12.698]]
])
report()
