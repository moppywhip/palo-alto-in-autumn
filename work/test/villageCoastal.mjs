import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {cornerSuites,mamahuhu,peets,coastalLights} from '../src/villageCoastalPlan.js'
import {pinwheel,claySquares} from '../src/villageCoastalFloor.js'
import {checkFronts} from './villageFronts.js'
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

checkFronts(cornerSuites,coastalLights,{
 6:[[92.38-62.65,96.86-62.65],[117.52-62.65,121.783-62.65]],
 7:[[83.83-75.21,83.83-67.33]]
},(s,level,{stamp})=>{
 if(s===peets&&level)assert.equal(stamp,4,'The logo must move on the door')
})
