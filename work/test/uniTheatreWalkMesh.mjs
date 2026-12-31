// Verify geometry and collision together. A closed party wall would cut
// off both galleries even if the route planner still reported success.
import assert from 'node:assert/strict'
import {d,g} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {building} from '../src/block.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import {playhouse,entryAxes,entryDepth,entrySpan} from '../src/uniTheatreWalkPlan.js'
import {entry,theatreHeight} from '../src/uniTheatreWalkHousePlan.js'
import {archiveTitles} from '../src/uniTheatreWalkPrints.js'

const names=new Set(),b=new Batch(),f=playhouse(null)
const {abs,cos,sin,min,max,hypot}=Math
const counts=[],leaves=[[],[]]
setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})

// Traverse a standing player's sight line at several heights, intersecting
// each triangle with the actual passage. Coordinates in local metres.
function passageClear(b){
 const v=b.v
 for(let j=0;j<b.ii;j+=3){
  if(abs(v[b.i[j]*5+3])>2048)continue
  const a=b.i[j]*5,c=b.i[j+1]*5,d=b.i[j+2]*5
  if(max(v[a],v[c],v[d])<f.x+1.523||min(v[a],v[c],v[d])>f.x+9.714)continue
  if(max(v[a+1],v[c+1],v[d+1])<f.y+.431||min(v[a+1],v[c+1],v[d+1])>f.y+1.895)continue
  for(let z of [f.z-18.6,f.z-19.1,f.z-19.6]){
   const points=[]
   for(let [u,w]of [[a,c],[c,d],[d,a]]){
    if((v[u+2]>z)===(v[w+2]>z))continue
    const t=(z-v[u+2])/(v[w+2]-v[u+2])
    points.push([v[u]*(1-t)+v[w]*t,v[u+1]*(1-t)+v[w+1]*t])
   }
   if(points.length===2){
    const [[x,y],[X,Y]]=points
    assert(max(x,X)<f.x+1.523||min(x,X)>f.x+9.714||max(y,Y)<f.y+.431||min(y,Y)>f.y+1.895,
     'partition in passage at '+[x,y,z])
   }
  }
 }
}

for(let id of [1003,1004,1005]){
 const rec=d.b.find(a=>a[0]===id)
 const triangles=[]
 for(let l=0;l<3;l++){
  b.vi=b.ii=0
  building(b,rec,l)
  triangles.push(b.ii/3)
  checkCell({k:id,x:rec[4][0],z:rec[4][1],extra:0},b)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi),'missing vertex')
  const hinges=new Set()
  let high=0
  for(let i=0;i<b.vi;i++){
   const [x,y,z,u,v]=b.v.subarray(5*i,5*i+5)
   high=max(high,y)
   if(abs(u)>2048&&v>2048){
    const h=abs(u)-4096,k=v-4096
    hinges.add(h)
    const back=abs(k-entry.z)<.001
    const axes=back?[-entry.axis,entry.axis]:entryAxes
    const w=back?entry.opening:entrySpan
    assert(back||abs(k-(f.z-entryDepth))<.001)
    assert(axes.some(t=>abs(h-(f.x+t+Math.sign(u)*w/2))<.001))
    if(l===2)leaves[back?1:0].push([h,k,x-h,z-k,Math.sign(u)])
   }else if(y-(theatreHeight(x,z)??f.y)>.19&&y-(theatreHeight(x,z)??f.y)<1.943)assert(g.inside(x,z)||g.occupied(x,z,.221),
    'missing collision on fixture at '+[id,x,y,z])
  }
  assert.equal(hinges.size,id===1003?10:0)
  if(id!==1005)passageClear(b)
  assert(id===1003?high>12.8&&high<13.5:high>5.9&&high<8.1,'unexpected height '+[id,high])
 }
 assert(triangles[0]<triangles[1]&&triangles[1]<=triangles[2])
 counts.push(triangles)
}
// Shared service-door kits can leave a canopy translated into an
// adjoining room. Check the full height of the two public side walls.
for(let id of [1002,1005]){
 b.vi=b.ii=0
 building(b,d.b.find(a=>a[0]===id),2)
 for(let i=0;i<b.vi;i++){
  const x=b.v[5*i],y=b.v[5*i+1],z=b.v[5*i+2]
  if(z< -38.51||z> -12.67||y<.17||y>5.86)continue
  assert(x<=47.467||x>=62.323,'neighbour projects through party wall at '+[id,x,y,z])
 }
}
for(let k of archiveTitles)assert(names.has('221 print '+k),'unused artwork '+k)
for(let k of ['221 Top Hat and Roberta','221 Nov 2026 calendar','221 box office admission','221 Stanford enamel',
 '221 terracotta octagons','221 figured wool','221 sweets 2','227 index hat','221 insert shop',
 '227 waterfall','221 pierced brass','221 refreshments','227 caption arret','227 caption italy',
 'THE TAP ROOM','MILLS FLORIST','GALLERY','235 florist relocation','233 beam','235 Ramona brick scars'])assert(names.has(k),k)

const clear=[9,9]
// Check the same opening curve that the native shader applies to both
// the glass and the woodwork. Keep separate angles at adjacent hinges.
for(let j of [0,1])for(let x=47.92;x<54.37;x+=.067)for(let dz=-2.008;dz<2.54;dz+=.049){
 const z=(j?entry.z:f.z-entryDepth)+dz
 if(g.inside(x,z)||g.occupied(x,z,.287))continue
 for(let [u,w,a,b,d]of leaves[j]){
  const v=min(1,max(0,(hypot(x-u,z-w)-2.775)/2.249)),r=d*(1-v*v*(3-2*v))*1.559
  clear[j]=min(clear[j],hypot(x-u-a*cos(r)-b*sin(r),z-w-b*cos(r)+a*sin(r)))
 }
}
for(let d of clear)assert(d>.255&&d<.49,'door sweep clearance '+clear)
console.log({counts,clear,prints:archiveTitles.length})
