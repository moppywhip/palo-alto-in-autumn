// Measure what the game draws, including the ends of the turn arrows,
// against the street surface and the live car splines in both directions.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {caminoPaint,avenueRamps,oxfordRamps} from '../src/calCaminoPaint.js'
import {caminoStops,oxfordIslands} from '../src/calCamino.js'
import {approach} from '../src/calCaminoLanes.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert(data.oldPaloAlto)
const world=new World(data),g=world.nav,f=ash(null)
const {hypot,abs,ceil,max}=Math
const art=new Set(),bikeBands=[[],[]],dividers=[]
const avenues=world.life.traffic.filter(t=>t.name==='El Camino Real')
setPrinter(id=>{art.add(id);return [0,0,1,1]})
let marks=0,oxford=0,steps=0,worst=0,positions=0
caminoPaint(world,(x,z,draw,row,radius)=>{
 const b=new Batch()
 draw(b,row,2)
 if(Array.isArray(row)&&row.length===4){
  // Match every actual lane divider to the independent track sampled
  // by moving vehicles, including through the bend at Cambridge.
  const side=row[1],road=avenues.find(t=>t.side===side)
  for(let j=0;j<b.vi;j+=4){
   const i=j*5,x=(b.v[i]+b.v[i+10])/2,z=(b.v[i+2]+b.v[i+12])/2
   const w=hypot(b.v[i+15]-b.v[i],b.v[i+17]-b.v[i+2])
   if(abs(w-.12)<.0004){
    const [,,gap]=road.street.project(x,z)
    assert(abs(gap-1.6)<.235,'Car off lane at '+atAsh(x,z)+' gap '+gap)
    dividers.push(gap)
   }
   if(b.c[j*4]===0x68&&b.c[j*4+1]===0xa7&&b.c[j*4+2]===0x54){
    const [u,v]=atAsh(x,z)
    if(v< -317)bikeBands[side===1?0:1].push(v)
    assert(!g.occupied(x,z,.419),'Occupied green bike lane at '+[u,v])
   }
  }
 }
 for(let j=0;j<b.vi*5;j+=5){
  const X=b.v[j],Z=b.v[j+2],[u,v]=atAsh(X,Z)
  if(v< -210.9)oxford++
  else if(v> -178&&v<approach[0][0]-.001)continue
  assert(hypot(X-x,Z-z)<=radius,'paint escaped its streaming radius at '+[u,v])
  assert(g.skin(X,Z)===1&&g.height(X,Z)<.036,'paint left road at '+[u,v])
  marks++
 }
})
for(const key of ['Camino left','Camino right','Caltrans lane cycle','stopline'])assert(art.has(key),key)
assert(marks>1000)
assert(oxford>550,'Missing Oxford markings')
assert(dividers.length>156)
for(const row of bikeBands){
 row.sort((a,b)=>a-b)
 assert(row[0]<-379&&row.at(-1)>-321,'Green bars missing at the Oxford approaches')
 for(let j=1;j<row.length;j++)
  assert(abs(row[j]-row[j-1]-3.651)<.015,'Green bike lane discontinuity at '+row[j])
}
for(const [u,v]of [...caminoStops,...oxfordIslands]){
 const {x,z}=f.sub(u,v)
 assert(g.occupied(x,z,.01),'missing post at '+[u,v])
 assert(g.height(x,z)>.085&&!g.acrossLanding(x,z,.235),'sign post in roadway or ramp at '+[u,v])
}
for(const v of [-303.51,-302.85,-302.15]){
 for(let u=-100;u<=-86;u+=.087){
  const q=f.sub(u,v)
  assert(!g.occupied(q.x,q.z,.4)&&g.height(q.x,q.z)<.031,'Oxford filter at '+[u,v])
 }
}
function landing([u,v]){
 const row=data.diagonal.find(([x,z])=>{
  const [U,V]=atAsh(x,z)
  return hypot(U-u,V-v)<.002
 })
 assert(row,'Missing ramp at '+[u,v])
 const [,,a,h]=row
 return [u-Math.sin(a-f.a)*h,v+Math.cos(a-f.a)*h]
}
for(const pair of [...avenueRamps,...oxfordRamps])for(const [a,b]of [pair,[...pair].reverse()]){
 const start=landing(a),stop=landing(b),p=f.sub(...start)
 const player={x:p.x,z:p.z}
 g.stream.spawn(player,false)
 for(const point of [a,b,stop]){
  const q=f.sub(...point),x=player.x,z=player.z
  const n=ceil(hypot(q.x-x,q.z-z)/.041)
  const dx=(q.x-x)/n,dz=(q.z-z)/n
  for(let i=1;i<=n;i++){
   const y=g.floor(player)
   g.move(player,dx,dz)
   assert(abs(g.floor(player)-y)<.033,'curb lip at '+atAsh(player.x,player.z))
   assert(hypot(x+i*dx-player.x,z+i*dz-player.z)<.015,'blocked at '+atAsh(player.x,player.z))
   steps++
  }
 }
}
for(const road of avenues){
 // The through lanes continue across Page Mill. Anchor this check
 // to the painted approach and sample back to the first taper.
 const k=road.side>0?1:2,last=approach.at(-1),q=f.sub(last[k],last[0])
 const end=road.street.project(q.x,q.z)[0]
 for(let d=end-.003;d>end-200;d-=.23){
  const [u,v]=atAsh(...road.point(d))
  if(v<approach[0][0])break
  const j=approach.findIndex(p=>p[0]>=v)
  assert(j>0,'through traffic past the paint at '+[u,v])
  const a=approach[j-1],b=approach[j]
  const middle=a[k]+(b[k]-a[k])*(v-a[0])/(b[0]-a[0])
  worst=max(worst,abs(u-middle))
  positions++
 }
}
assert(positions>1200&&worst<.093)
console.log({marks,steps,positions,worst,dividers:dividers.length,minimumGap:Math.min(...dividers)})
