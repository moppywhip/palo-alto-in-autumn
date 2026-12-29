import {World} from '../src/world.js'
import {readFileSync} from 'node:fs'
import {checkCell} from '../src/verify.js'
import {setPrinter} from '../src/atlas.js'
import assert from 'node:assert/strict'

// A far mesh or a late-emitted vertex must fail the same way as the
// first pane of the close storefront. Leave the rest of the IDs intact.
const pane={v:new Float32Array(10),n:new Int8Array(8),vi:2}
for(const material of [16,23,24,25,41,49,50,51,52,53,54,55,56,57,58,78]){
 pane.n[7]=material
 const verify=()=>checkCell({x:0,z:0,extra:0,k:'test'},pane)
 if(material===24||material>=50&&material<=57)assert.throws(verify,/retired shop material/)
 else assert.doesNotThrow(verify)
}
setPrinter(()=>[0,0,1,1])
const w=new World(JSON.parse(readFileSync('geo/world.json')),null)
let verts=0,idx=0,count=0
for(let cell of w.blocks.values())for(let l of [0,1,2]){
 const b=w.emit(cell,l)
 checkCell(cell,b)
 for(let j=0;j<b.ii;j++)if(b.i[j]>=b.vi)assert.fail([cell.k,b.i[j],b.vi].join(', '))
 verts+=b.vi;idx+=b.ii;count++
}
console.log(count,'meshes',verts,'vertices',idx/3,'triangles')
