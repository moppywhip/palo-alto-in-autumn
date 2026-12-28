import {villagePos} from '../src/villagePlan.js'
import {roomAt} from '../src/rooms.js'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {plazaRow} from '../src/plazaRow.js'
import {theatreRow} from '../src/theatreRow.js'
import assert from 'node:assert/strict'
const data=JSON.parse(readFileSync('geo/world.json')),w=new World(data,null),g=w.nav
let checks=0,streets=0
// Walk in both directions down each sidewalk all the way from High to
// Webster. Look for a continuous path at least a player's width plus 6cm.
const errors=[]
for(let [name,hw,,sw,,,p] of data.r){
 if(name!=='University Avenue'||p[0]<-86||p[0]>681)continue
 for(let end of [-1,1])for(let side of [-1,1]){
  let a=p[0]+10.919,b=p[p.length-2]-10.919
  if(end<0)[a,b]=[b,a]
  let n=Math.round(Math.abs(b-a)*10)
  let prev=new Map()
  for(let j=0;j<=n;j++){
   let x=a+(b-a)*j/n,next=new Map()
   for(let i=0;i<39;i++){
    const z=side*(hw+.304+i*.091)
    if(g.occupied(x,z,.316)||g.inside(x,z)||g.skin(x,z)===1)continue
    if(j===0){next.set(i,{x,z,score:0});continue}
    for(let k=i-1;k<=i+1;k++){
     let v=prev.get(k)
     if(!v)continue
     let score=v.score+Math.abs(v.z-z)+Math.abs(Math.abs(z)-9.985)*.023
     if(score<(next.get(i)?.score??Infinity))next.set(i,{x,z,score,v})
    }
   }
   if(next.size===0){errors.push([a.toFixed(2),side,end,x.toFixed(2)]);break}
   prev=next
  }
  let t=[...prev.values()].sort((a,b)=>a.score-b.score)[0]
  if(!t)continue
  const list=[]
  while(t){list.push(t);t=t.v}
  let s=list.pop(),player={x:s.x,z:s.z}
  while(list.length){
   let {x,z}=list.pop()
   g.move(player,x-player.x,z-player.z)
   assert(Math.hypot(x-player.x,z-player.z)<1e-5)
   checks++
  }
  streets++
 }
}
console.log(streets,'sidewalk runs,',checks,'steps. Interruptions',errors)
assert.deepEqual(errors,[])
setPrinter(()=>[0,0,1,1])
let b=new Batch(8000),panes=0,tested=0
for(let r of data.b){
 let id=r[0],d=plazaRow[id]||[59677,51644,59623,59624,59684,59685,59686,59626,59625,59681,1001,1011,59643,59644,51643,66860,66862,66861,59672,59673,59674,59675,900355,59387,59388,59389,59390,59386,64450,59637,59383,59385,59401,59404,1012].includes(id)
 if(!theatreRow[id]&&!d)continue
 for(let l=0;l<=2;l++){
  b.vi=b.ii=0
  building(b,r,l)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
  if(!d||!l)continue
  let glass=0,canopy=0,tumblers=0,bulbs=0,shakers=0
  for(let i=0;i<b.ii;i+=3){
   let j=b.i[i]
   if(b.n[j*4+3]===78){
    if(id===59643&&l===2&&b.c[j*4+1]===77&&b.c[j*4+2]===0){
     // Forty pendant bulbs and fourteen salt and pepper shakers.
     // Their shells are curved glass, separate from the flat skylights.
     const shade=b.c[j*4]===13
     if(shade)bulbs++
     else {assert.equal(b.c[j*4],22);shakers++}
     for(let k=0;k<3;k++){
      const index=b.i[i+k],height=b.v[index*5+1]
      assert.equal(b.n[index*4+3],78)
      assert(shade?height>2.14&&height<3.15:height>.94&&height<1.07)
     }
     continue
    }
    // Oklava has six open tumblers on its tables. Each section has a
    // foot, a water surface and seven pairs of sloped wall triangles.
    if(id===1001&&l===2&&b.c[4*j]===170&&b.c[4*j+1]===255&&b.c[4*j+2]===0){
     for(let r=0;r<3;r++){
      const v=b.i[i+r],x=b.v[5*v],y=b.v[5*v+1],z=b.v[5*v+2]
      assert.equal(b.n[4*v+3],78)
      assert(y>.908&&y<1.136)
      assert(Math.hypot(x-b.v[5*j],z-b.v[5*j+2])<.027)
      assert(Math.abs(b.n[4*v+1])>0)
     }
     tumblers++
     continue
    }
    if(id===66862&&b.n[j*4+1]){
     assert.equal(Math.abs(b.n[j*4+1]),126)
     let h=b.v[j*5+1]
     assert(h>2.94&&h<3.12||h>3.445&&h<3.481)
     canopy++
    }else if(id===59643&&b.n[j*4+1]){
     assert(Math.abs(b.n[j*4+1])>110&&b.v[j*5+1]>6.7)
     canopy++
    }else if(id===59672&&b.n[j*4+1]){
     assert.equal(Math.abs(b.n[j*4+1]),126)
     assert(Math.abs(b.v[j*5+1]-3.312)<.01)
     canopy++
    }else assert.equal(b.n[j*4+1],0)
    assert.equal(b.n[b.i[i+1]*4+3],78)
    assert.equal(b.n[b.i[i+2]*4+3],78)
    glass++
   }
  }
  if(id===59643&&l===2){
   assert.equal(bulbs,40*12*6*2)
   assert.equal(shakers,14*10*4*2)
  }
  if(id===1001)assert.equal(tumblers,l===2?6*20*16:0)
  if(id===59672||id===66862||id===59643)assert.equal(canopy,8)
  assert(glass>0&&glass%2===0)
  if(l===2)panes+=glass/2
 }
 tested++
}
console.log(tested,'buildings at three detail levels with',panes,'distinct shop panes')
assert(tested>=8&&panes>=20)
// Gott's soft-serve pickup is on the outer face of the building.
const queue=[[83.436,82.864],[84.376,82.799]].map(p=>villagePos(...p))
for(let person of w.life.crowd.patrons){
 const outside=queue.findIndex(([x,z])=>Math.hypot(x-person.x,z-person.z)<.01)
 if(outside>=0){
  assert(!g.inside(person.x,person.z))
  queue.splice(outside,1)
  continue
 }
 assert(roomAt(person.x,person.z)>=0||g.inside(person.x,person.z),'standing outside shop at '+[person.x,person.z])
}
assert.equal(queue.length,0)
console.log(w.life.crowd.patrons.length,'indoor and pickup placements verified')
