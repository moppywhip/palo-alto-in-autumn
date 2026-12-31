// Exercise the entire 400 block at each streaming distance, including
// the joint payload the native renderer reads from both UV channels.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {M,pi} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {Batch} from '../src/mesh.js'
import {checkCell} from '../src/verify.js'
import {calAsh} from '../src/calAsh.js'
import {ash} from '../src/calAshPlan.js'
import {catFront,catFloor} from '../src/calAshCatPlan.js'
import {fineArts} from '../src/calAsh429.js'
import {ashCorner} from '../src/calAsh405.js'
import {surface} from './surface.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const b=new Batch(49152),art=new Set(),totals=[0,0,0]
setPrinter((key,w,h)=>{
 assert(w>0&&h>0)
 art.add(key.split('/')[0])
 return [0,0,1,1]
})
function kittens(){
 const parts=Array.from({length:19},()=>new Set())
 const asleep=new Set([6,9,15,17]),last=parts.map(()=>-1)
 for(let i=0;i<b.vi;i++){
  const k=5*i,u=b.v[k+3],v=-b.v[k+4]
  if(v<1<<23)continue
  assert(Number.isInteger(u)&&Number.isInteger(v)&&u>=0&&u<1<<24&&v<1<<24)
  const part=v&7,id=v>>3&31
  assert(id<parts.length&&part>=1&&part<=6)
  const mat=b.n[4*i+3]
  assert(mat===M.MATTE||mat===M.PLA)
  assert.equal((u>>23)===1,asleep.has(id))
  parts[id].add(part)
  if(part===4){
   const fraction=v>>8&32767
   if(last[id]===-1)assert.equal(fraction,0)
   assert(fraction>=last[id])
   last[id]=fraction
  }
 }
 for(const [id,set]of parts.entries()){
  assert.deepEqual(set,new Set(asleep.has(id)?[1,4,5,6]:[1,2,3,4,5,6]))
  assert.equal(last[id],32767)
 }
}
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
for(const s of calAsh){
 const r=data.b.find(r=>r[0]===s.id)
 assert(r,'Missing geometry for '+s.id)
 for(let l=0;l<3;l++){
  b.vi=b.ii=0
  s.draw(b,r,l)
  checkCell({k:s.id,x:r[4][0],z:r[4][1],extra:0},b)
  quality()
  totals[l]+=b.ii/3
  if(s===fineArts){
   const f=catFront(null),y=catFloor+7.489
   assert(surface(b,f,3.429,y)<-1.9,'Porthole filled in')
   assert(Math.abs(surface(b,f,2.61,y)-.002)<.001,'Porthole missing stucco surround')
   if(l)kittens()
  }
  if(s===ashCorner&&l){
   const f=ash(null).sub(-8.281,13.154,pi)
   const depth=surface(b,f,1.751,5.767)
   assert(Math.abs(depth+.151)<.005,'Recess over Joanie’s at '+depth)
  }
 }
}
for(const id of ['SHOE REPAIR','Terún','JIN SHO','Christian Science Reading Room','MINI CAT TOWN','KITTEN LOUNGE',
 '429 autumn kites','429 rescue skyline','429 check-in instructions','casual chic salon','Joanie’s Cafe'])
 assert(art.has(id),'Missing sign or mural for '+id)
console.log({sites:calAsh.length,triangles:totals,labels:art.size,kittens:19})
