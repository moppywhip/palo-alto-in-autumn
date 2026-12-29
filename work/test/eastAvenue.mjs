// University Avenue from Waverley to the last modeled storefronts.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {salonDoor,salonW,salonGuests,northDoor,southDoor,courtW} from '../src/university530Plan.js'
import {juiceDoor,width508,guests508} from '../src/university508Plan.js'
import {at490,width490} from '../src/presidentRetailPlan.js'
import {graduateGuests,arrival,valetEntry,doorWidth as graduateW,sideW} from '../src/graduatePlan.js'
import {finalShops} from '../src/university468Plan.js'
import {westPair,shopDoor} from '../src/university460Plan.js'
import {twoRestaurants,entryRestaurant} from '../src/university444Plan.js'
import {valleyAt,door452,doorW as valleyW} from '../src/university452Plan.js'
import {sunAt,entryTea,sunDoorW,somiAt,entrySomi,somiDoorW,sweetGuests} from '../src/university436Plan.js'
import {at432,entry432,doorW as width432} from '../src/university432Plan.js'
import {corner,phoFrame,woodenDoor,woodenWidth,phoDoor,phoW} from '../src/university403Plan.js'
import {at423,doorway,entryW} from '../src/university423Plan.js'
import {door473,doorW as roohW} from '../src/university473Plan.js'
import {at415,entry415,doorW} from '../src/university415Plan.js'
import {studio} from '../src/university499Plan.js'
import {eastAvenue,eastInside,eastSeats} from '../src/eastAvenue.js'
import {World} from '../src/world.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data,null),g=w.nav
const glyphs=new Set()
setPrinter((id,width,height)=>{
 assert(width>0&&height>0)
 glyphs.add(id)
 return [0,0,1,1]
})

const northHinges=[woodenDoor(corner(null)).sub(woodenWidth/2,0),phoDoor(phoFrame(null)).sub(phoW/2,0),entry415(at415(null)).sub(doorW/2,0),
 ...[-1,1].map(s=>doorway(at423(null)).sub(s*entryW/2,0))]
const southHinges=[-1,1].map(s=>entry432(at432()).sub(s*width432/2,0))
const sweetHinges=[entryTea(sunAt()).sub(-sunDoorW/2,0),entrySomi(somiAt()).sub(somiDoorW/2,0),door452(valleyAt()).sub(valleyW/2,0),
 ...twoRestaurants.map(t=>entryRestaurant(null,t).sub(t.hinge*t.dw/2,0))]
const pairHinges=[...westPair,...finalShops].map(t=>shopDoor(null,t).sub((t.hinge||1)*t.dw/2,0))
const expected={1015:sweetHinges,1016:pairHinges,51737:northHinges,59697:southHinges}
expected[59482]=[-1,1].map(s=>studio.frame(null).sub(studio.door+s*studio.opening/2,-studio.offset))
expected[1018]=[...[-1,1].map(s=>arrival().sub(s*graduateW/2,0)),valetEntry().sub(-sideW/2,0),at490().sub(width490/2,0)]
expected[57592]=[-1,1].map(s=>juiceDoor().sub(s*width508/2,0))
expected[59707]=[-1,1].map(s=>salonDoor().sub(s*salonW/2,0))
expected[59718]=[northDoor(),southDoor()].flatMap(q=>[-1,1].map(s=>q.sub(s*courtW/2,0)))
expected[59406]=[-1,1].map(s=>door473().sub(s*roohW/2,0))
let faces=0
for(let [id,fn] of Object.entries(eastAvenue)){
 let row=data.b.find(r=>r[0]===+id)
 assert(row,'missing building '+id)
 const xs=row[4].filter((_,i)=>!(i%2)),zs=row[4].filter((_,i)=>i%2)
 const x=Math.min(...xs),z=Math.min(...zs),X=Math.max(...xs),Z=Math.max(...zs)
 for(let l=0;l<3;l++){
  let b=new Batch()
  fn(b,row,l)
  assert(b.vi>10&&b.ii%3===0,'empty mesh '+id)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi),'bad index '+id)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite),'bad vertex '+id)
  for(let j=0;j<b.vi*5;j+=5){
   const u=b.v[j],y=b.v[j+1],v=b.v[j+2]
   if(u<x-12||u>X+12||v<z-12||v>Z+12||y< -3||y>82)assert.fail([id,'outside bounds',u,y,v])
   if(Math.abs(b.v[j+3])>2048||Math.abs(b.v[j+4])>2048){
    const hx=Math.abs(b.v[j+3])-4096,hz=b.v[j+4]-4096
    assert(expected[id]?.some(q=>Math.hypot(hx-q.x,hz-q.z)<.001)&&Math.hypot(u-hx,v-hz)<1.341,
     'unexpected hinge '+[id,u,y,v,hx,hz])
   }
  }
  if(l===2)faces+=b.ii/3
 }
}
assert(Object.keys(eastAvenue).length>=38)
assert(glyphs.size>190)
console.log(Object.keys(eastAvenue).length,'buildings at three detail levels,',faces,'near triangles,',glyphs.size,'prints')

// These covered passages lie inside the original survey polygons. They
// must remain open, while the adjacent shop, office and tower stay solid.
for(let [x,z] of [[871,-28.63],[542.301,-38.981],[571.837,-14.21],[521.297,18.514],[523.33,15.53],[545.011,14.905]]){
 assert(!g.inside(x,z)&&!g.occupied(x,z,.317),'closed passage '+[x,z])
}
for(let [x,z] of [[872,-21],[556.142,-34.71],[545.011,18.904],[523.33,24.681]]){
 assert(g.inside(x,z),'missing wall '+[x,z])
}

// Surveyed projecting piers on Cowper and a continuous clear sidewalk
// from the start of the curve to the other side of the service drive.
for(let i=0;i<=850;i++){
 const z=-11.5-i*.05
 for(let x of [503.86,504.46,505.07])
  assert(g.skin(x,z)===2&&!g.inside(x,z)&&!g.occupied(x,z,.331),'Cowper sidewalk '+[x,z])
 if(z< -17.3&&z> -47.91)assert(g.inside(502.954,z),'missing Cowper wall at '+z)
}
let steps=0
// The general University test stops at Webster. Check sidewalk continuity
// from Webster to Byron and from Byron to Middlefield in each direction.
for(let [name,hw,,,,,p] of data.r){
 if(name!=='University Avenue'||p[0]<681||p[0]>769)continue
 for(let side of [-1,1])for(let end of [-1,1]){
  let a=p[0]+11,b=p.at(-2)-11
  if(end<0)[a,b]=[b,a]
  let n=Math.round(Math.abs(b-a)*10)
  let prev=new Set()
  for(let j=0;j<=n;j++){
   let x=a+(b-a)*j/n,next=new Set()
   for(let i=0;i<26;i++){
    const z=side*(hw+1.337+i*.094)
    if(g.skin(x,z)!==2||g.occupied(x,z,.316)||g.inside(x,z))continue
    if(!j||prev.has(i-1)||prev.has(i)||prev.has(i+1))next.add(i)
   }
   assert(next.size,'interrupted sidewalk '+[x,side])
   prev=next
   steps++
  }
 }
}
assert(steps>4900)
let seated=0,guests=0
eastInside(q=>{
 assert(g.inside(q.x,q.z),'staff outside shop '+[q.x,q.z])
 guests++
})
eastSeats(q=>{
 assert([q.x,q.z,q.y,q.a].every(Number.isFinite))
 seated++
},()=>{})
sweetGuests((f,x,z,a,p)=>{
 if(p===0||p===5)return
 const q=f.sub(x,z)
 assert(g.inside(q.x,q.z),'unguarded guest '+[q.x,q.z])
 guests++
})
for(let callback of [graduateGuests,guests508,salonGuests])callback((f,x,z,a,p)=>{
 const q=f.sub(x,z)
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.106),'unguarded guest '+[q.x,q.z])
 if(p===0||p===5)seated++
 else guests++
})
assert(seated>54&&guests>23)
console.log(steps,'sidewalk steps,',seated,'seated visitors and',guests,'indoor standing guests')
