import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {M} from '../src/palette.js'
const b=new Batch(384),f=new Frame(b)
for(const fill of [M.SIGN,M.LIT]){
 const start=b.vi
 for(const draw of [
  ()=>f.front(0,0,0,.123,.741,0xffffff,fill),
  ()=>f.pole(0,0,0,.126,.045,0xa95944,fill),
  ()=>f.ball(0,0,0,.219,0xeed364,fill),
  ()=>b.tri([0,0,0],[.5,.2,0],[.02,0,.11],0x123456,fill)
 ])assert.throws(draw,/artwork coordinates/)
 assert.equal(b.vi,start)
 f.front(0,0,0,1,.655,0x999999,fill,[.022,.134,.553,.354])
 assert.equal(b.vi,start+4)
}
f.box(0,0,0,.162,.193,.184,0xf1e8d4,M.GLOW)
assert.equal(b.vi,32)
