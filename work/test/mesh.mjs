import {World} from '../src/world.js'
import {readFileSync} from 'node:fs'
import {checkCell} from '../src/verify.js'
import {setPrinter} from '../src/atlas.js'
import assert from 'node:assert/strict'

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

