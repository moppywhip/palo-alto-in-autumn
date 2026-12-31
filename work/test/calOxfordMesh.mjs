import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {calOxford} from '../src/calOxford.js'
import {setPrinter} from '../src/atlas.js'
import {Batch} from '../src/mesh.js'
import {checkCell} from '../src/verify.js'
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const b=new Batch(49152),art=new Set(),totals=[0,0,0]
setPrinter((key,w,h)=>{
 assert(w>0&&h>0)
 art.add(key.split('/')[0])
 return [0,0,1,1]
})
function quality(){
 const used=new Set()
 for(let i=0;i<b.vi;i++){
  const v=i*4
  assert(Math.abs(Math.hypot(b.n[v],b.n[v+1],b.n[v+2])-126)<3.01)
 }
 for(let i=0;i<b.ii;i+=3){
  const a=b.i[i],c=b.i[i+1],d=b.i[i+2]
  assert(a!==c&&c!==d&&d!==a&&Math.max(a,c,d)<b.vi)
  const m=b.n[a*4+3]
  assert(m===b.n[c*4+3]&&m===b.n[d*4+3])
  const key=[a,c,d].map(j=>b.v.subarray(5*j,5*j+3).join(',')).sort().join(',')
  assert(!used.has(key),'Duplicate triangle at '+key)
  used.add(key)
 }
}
for(const s of calOxford){
 const r=data.b.find(r=>r[0]===s.id)
 assert(r,'Missing geometry for '+s.id)
 for(let l=0;l<3;l++){
  b.vi=b.ii=0
  s.draw(b,r,l)
  checkCell({k:s.id,x:r[4][0],z:r[4][1],extra:0},b)
  quality()
  totals[l]+=b.ii/3
 }
}
console.log(calOxford.length,'sites, triangles per level',totals,art.size,'printed details')
