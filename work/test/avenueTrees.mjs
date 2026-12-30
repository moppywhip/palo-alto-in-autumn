import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {sprout,plant} from '../src/forest.js'
import {identity} from '../src/botany.js'
import {stringLights} from '../src/breeze.js'
import {registerCrowns,firstMeasured,avenueRoot,trunkProfile,avenueRecords,alongProfile} from '../src/avenueSurvey.js'
import {smallRecords} from '../geo/avenueCrowns.js'
import {prepareWorld} from '../src/world.js'

const d=JSON.parse(readFileSync('geo/world.json'))
const before=structuredClone(d.t)
registerCrowns(d)
const survey=JSON.stringify(d.t)
registerCrowns(d)
assert.equal(JSON.stringify(d.t),survey)
const trees=d.t.filter(t=>t[10]).sort((a,b)=>a[10]-b[10])
assert.equal(trees.length,116)
assert.equal(trees.filter(t=>t[2]===0).length,114)
assert.deepEqual(trees.filter(t=>t[2]===5).map(t=>t.slice(0,2)),[[-114.24,-.11],[-107.95,-.06]])
assert.equal(avenueRecords.length,trees.length)
assert.equal(smallRecords.length,9)
for(let i=0;i<before.length;i++)if(!d.t[i][10]||d.t[i][2]===0)assert.deepEqual(d.t[i].slice(0,2),before[i].slice(0,2))
for(const [x,z,r,kind] of smallRecords){
 const row=d.t.find(t=>t[0]===x&&t[1]===z)
 assert.equal(identity(row),kind)
 assert.equal(row[4],r)
}
let count=0,lamps=0,lit=0,welds=0
for(let i=0;i<trees.length;i++){
 const t=trees[i],id=t[10],spec=plant(t,.142),pr=trunkProfile(id)
 const {height,width,radius,fork,line}=pr
 assert.equal(id,i+firstMeasured)
 assert.deepEqual(spec.slice(0,5),[t[0],t[1],t[2],id,0])
 assert(spec.every(Number.isFinite))
 assert(height>=5&&height<19&&width>2&&width<10)
 assert(fork>2.4&&fork<6&&fork<height*.6)
 assert.equal(radius,t[5]*.5)
 assert.equal(spec[13],avenueRoot(t,.142))
 assert.deepEqual(spec.slice(14),[0,0,0,0])
 const records=avenueRecords[i][8]
 assert(records.length>=16)
 count+=records.length
 for(let lod=0;lod<=2;lod++){
  const b=sprout(t[2],id,lod)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  assert(b.ii%3===0&&b.i.subarray(0,b.ii).every(k=>k<b.vi))
  let sprays=0
  const ends=new Map()
  const key=(x,y,z)=>Math.round(x*10)+'/'+Math.round(y*10)+'/'+Math.round(z*10)
  for(let j=0;j<b.vi;j++){
   const m=b.n[4*j+3],p=5*j
   let nx=b.n[4*j],ny=b.n[4*j+1],nz=b.n[4*j+2]
   const length=nx*nx+ny*ny+nz*nz
   assert(length>124*124&&length<128*128,'normal at '+[id,j,m])
   if(m===(t[2]===0?M.LEAF:M.OAK))sprays++
   if(m!==(t[2]===0?M.PLANE:M.BARK))continue
   if(m===M.PLANE)assert(b.v[p+3]>=24)
   if(lod!==2)continue
   const x=b.v[p],y=b.v[p+1],z=b.v[p+2],k=key(x,y,z)
   if(!ends.has(k))ends.set(k,[])
   ends.get(k).push([x,y,z])
  }
  assert.equal(sprays,records.length*4*[2,4,9][lod])
  // Coarse and near stems have the same top and bottom rings.
  const n=[8,13,24][lod]+1
  for(let j=0;j<line.length;j++)assert(Math.abs(b.v[5*j*n+1]-line[j][0][1])<.061)
  if(lod!==2)continue
  assert.equal(b.terminals.length,records.length*7)
  assert(b.terminals.every(Number.isFinite))
  for(let j=0;j<records.length;j++){
   for(let k=0;k<4;k++)assert(Math.abs(b.terminals[7*j+k]-records[j][k]*.01)<.00001)
   const [a,h,c]=records[j].map(q=>q*.01)
   // Test the end faces themselves, independently of the tip data.
   let r=Infinity
   for(let x of [a-.1,a,a+.1])for(let y of [h-.1,h,h+.1])for(let z of [c-.1,c,c+.1]){
    const near=ends.get(key(x,y,z))
    if(near)for(const [u,v,w]of near)r=Math.min(r,(a-u)**2+(h-v)**2+(c-w)**2)
   }
   if(r<.045*.045)welds++
  }
 }
 const lampsMesh=new Batch()
 stringLights(lampsMesh,t,2)
 if(!lampsMesh.vi)continue
 lit++
 for(let j=0;j<lampsMesh.vi;j++){
  const m=lampsMesh.n[j*4+3],k=j*5,p=lampsMesh.v
  const y=p[k+1]-avenueRoot(t)
  const [dx,dz,r]=alongProfile(line,y)
  const gap=Math.hypot(p[k]-t[0]-dx,p[k+2]-t[1]-dz)-r
  assert(gap>-.014&&gap<.078&&y<fork&&y>.28,'wrap on '+[id,gap,y])
  if(m===73)lamps++
 }
}
assert.equal(welds,count)
assert(count>9000&&lit>80&&lamps>100000)
// Require a unique matching measured model on the full playable map,
// after every other survey and street alignment has also run.
const prepared=JSON.parse(readFileSync('geo/world.json'))
prepareWorld(prepared)
assert.deepEqual(prepared.t.filter(t=>t[10]&&t[10]<firstMeasured+avenueRecords.length).map(t=>t[10]).sort((a,b)=>a-b),trees.map(t=>t[10]))
assert(avenueRecords.find(r=>r[0]===12.86)[8].every(a=>a[0]>-560))
console.log(trees.length,'individual crowns,',count,'shoots,',welds,'close wood contacts,',lit,'strings of lights,',lamps/24,'bulbs.')
