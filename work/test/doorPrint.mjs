import assert from 'node:assert/strict'
import {swing} from '../src/doors.js'
import {Batch,Frame} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {plates} from '../mac/letterpress.mjs'

// Rotate the whole test stand, including around the zero axes of the
// map. Check UV precision, direction of rotation and hinge placement.
const pages=plates(Array.from({length:3},(_,i)=>({w:1200,h:900,id:i})))
const {uv}=pages[0].blocks[0]
let vertices=0
for(let page of [0,1,7,15,32,63])for(let edge of [-1,0,1]){
 const b=new Batch(),f=new Frame(b,edge*527,-page*17,.586,.278)
 const w=edge?1.17:1.974,rect=[uv[0]+2*page,uv[1],uv[2]+2*page,uv[3]]
 swing(f,2,null,w,2.212,0x8c602d,0x778190,edge,(q,l,s)=>{
  q.front(0,1.17,.068,.29,.36,0xffffff,s<0?M.SIGN:M.LIT,rect)
 })
 const decals=[]
 for(let i=0;i<b.vi;i++){
  const m=b.n[i*4+3]
  if(m!==M.SIGN&&m!==M.LIT)continue
  const c=b.c.subarray(i*4,i*4+4),p=c[0]|(c[1]<<8)|(c[2]<<16)|(c[3]<<24)
  const x=(p>>>26)*2+(p&8191)/8192,y=((p>>>13)&8191)/8192
  const u=b.v[i*5+3],z=b.v[i*5+4],s=Math.sign(u)
  const hinge=f.sub(s*w/2,0)
  assert.equal(s,m===M.SIGN?-1:1)
  assert(Math.hypot(Math.abs(u)-4096-hinge.x,z-4096-hinge.z)<.00043)
  assert(x===rect[0]||x===rect[2])
  assert(y===rect[1]||y===rect[3])
  decals.push([x,y,s].join('/'))
 }
 assert.equal(new Set(decals).size,edge?4:8)
 vertices+=decals.length
}
console.log(vertices,'moving decal vertices checked on six sign pages')
