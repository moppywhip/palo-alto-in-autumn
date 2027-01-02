import {Batch,Frame} from '../src/mesh.js'
import {World} from '../src/world.js'
import {readFileSync} from 'node:fs'
import {M} from '../src/palette.js'
import {checkCell,firstRayCode} from '../src/verify.js'
import {setPrinter} from '../src/atlas.js'
import assert from 'node:assert/strict'

const code=readFileSync('mac/Uniform.inc','utf8')
const id=name=>Number(code.match(new RegExp(name+'\\s*=\\s*(\\d+)'))[1])
assert.equal(M.COATED_GLASS,78,'Metal glass pass reads material 78')
assert.equal(firstRayCode,id('surveyTimber'))
assert.equal(firstRayCode+1,id('surveyPaint'))
assert.equal(id('surveyPaint')+id('campusBanks'),id('reflectedBark'))
for(const bank of ['reflectedBark','reflectedLeaf'])assert.equal(id(bank)%8,0)
assert(id('reflectedBark')+id('groveBanks')<=id('reflectedLeaf'))
assert(id('reflectedLeaf')+id('groveBanks')<=256)
for(const [name,v]of Object.entries(M))assert((v&255)<firstRayCode,'reserved ray code on '+name)

// A far mesh or a late-emitted vertex must fail the same way as the
// first pane of the close storefront. Leave the rest of the IDs intact.
const pane={v:new Float32Array(10),n:new Int8Array(8),vi:2}
for(const material of [16,23,24,25,41,49,50,51,52,53,54,55,56,57,58,78,187,188,192,193,194,firstRayCode-1,firstRayCode,255]){
 pane.n[7]=material
 const verify=()=>checkCell({x:0,z:0,extra:0,k:'test'},pane)
 if(material===24||material>=50&&material<=57)assert.throws(verify,/retired shop material/)
 else if(material>=firstRayCode)assert.throws(verify,/ray-only material/)
 else assert.doesNotThrow(verify)
}
const sample=()=>checkCell({x:0,z:0,extra:0,k:'pitch'},pane)
pane.n[7]=M.QUATREFOIL
pane.n[5]=126
assert.doesNotThrow(sample)
pane.n[5]=108
assert.throws(sample,/decorative floor material/)
pane.n[7]=M.TILE
assert.doesNotThrow(sample)
const wire=new Batch(),support=new Frame(wire)
const checkWire=()=>checkCell({x:0,z:0,extra:0,k:'test wire'},wire)
support.pipe([0,0,0],[0,1,0],.03,0x73726c,M.METAL)
wire.quad([0,.9,0],[1,.9,0],[1,.93,0],[0,.93,0],0x504537,M.CABLE)
assert.doesNotThrow(checkWire)
wire.ii-=3
assert.throws(checkWire,/malformed cable ribbon/)
wire.ii+=3
support.pipe([0,.8,0],[1,.8,0],.021,0x504537,M.CABLE)
assert.throws(checkWire,/malformed cable ribbon/)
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
