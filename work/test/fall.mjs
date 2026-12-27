// The same species must be recognisable during descent and after landing.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {identity,forms} from '../src/botany.js'
import {fallen,bladeBank,bladeId,lengthOf,widthOf} from '../src/leaf.js'
import {leafCatalog,curl,fallingShape} from '../src/breeze.js'
import {Batch} from '../src/mesh.js'
import {rng} from '../src/palette.js'
const load=s=>JSON.parse(readFileSync(s))
const t=load('geo/world.json').t
const names=['Liquidambar','Ginkgo','Magnolia','Eucalyptus','Pistacia','Quercus agrifolia','Cinnamomum','Quercus rubra']
const expected=[1,8,5,11,15,16,17,18]
const catalog=load('assets/blades/botanical.json').maps
const sample=new Map()
for(let r of catalog){
 assert(r.coverage>.13&&r.coverage<.68)
 assert.equal(r.aspect,widthOf(r.id))
 assert.equal(bladeId(r.id),99)
 assert.equal(98+bladeBank(r.id),48+r.id*2)
 for(let j=0;j<2;j++){
  const map=readFileSync('assets/blades/ac'+(r.id*2+j)+'.webp')
  assert.equal(map.toString('ascii',8,12),'WEBP')
 }
}
for(let i=0;i<names.length;i++){
 let rows=t.filter(r=>r[9]?.startsWith(names[i]))
 assert(rows.length>=4)
 for(let row of rows)assert.equal(identity(row),expected[i],row[9])
 sample.set(expected[i],rows.length)
}
assert.equal(t.find(q=>q[0]===349.1&&q[1]===64.6)[9],'Ligustrum lucidum')
for(let k=0;k<forms.length;k++){
 let s=rng(9971+k),size=lengthOf(k)
 if(k===7)continue
 assert(size>=.071&&size<.231)
 for(let i=0;i<17;i++){
  const f=fallingShape(k,s)
  assert(leafCatalog.includes(f))
  const flight=curl(f,2)
  const b=new Batch(32)
  fallen(b,3,.097,7,k,s,0xbf8746,size,true)
  for(let q of [flight,b]){
   assert(q.vi>6&&q.ii>20)
   const v=q.v.subarray(0,q.vi*5)
   assert(v.every(Number.isFinite))
   for(let n=0;n<q.vi;n++){
    const u=v[n*5+3],t=v[n*5+4]
    assert(u>=0&&u<=49&&t>=0&&t<=1)
   }
  }
 }
}
console.log(catalog.length,'botanical maps plus scans,',leafCatalog.length,'falling models,',Array.from(sample.values()).reduce((a,b)=>a+b),'public trees matched by name')
