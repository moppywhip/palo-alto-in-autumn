// Run in work/. Exercise the final vertex buffers, including the same
// surfaces that flashed on the approach to University at Emerson.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {separatePanels} from '../src/panels.js'
import {World} from '../src/world.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
setPrinter(()=>[0,0,1,1])
let checked=0
for(let z of [-113,0,853.125,1416.31])for(let i=0;i<61;i++){
 const b=new Batch(),f=new Frame(b,-416.685,z,i*.103)
 // Author in the wrong order, include two independent joints and a
 // flush return, and a separate overlaid glass reflection interface.
 f.front(0,2,0,5,2,0x342315,M.PLANK)
 f.front(0,2,0,6,2,0xffffff,M.STUCCO)
 f.front(0,2,0,1,.667,0xeedddb,M.GLASS)
 f.front(0,2,0,2,.814,0xefddec,M.SIGN,[.133,.217,.226,.253])
 f.front(4,2,0,2,2,0x23cc11,M.STUCCO)
 f.front(0,4,0,6,2,0x772222,M.BRICK)
 f.front(0,2,.01,4,1.5,0xdddddd,M.METAL)
 f.front(0,2,0,5,2,0x202020,78)
 const copy=b.v.slice()
 assert.equal(separatePanels(b),3)
 const offset=i=>{
  let k=i*20
  return (b.v[k+2]-copy[k+2])*f.u-(b.v[k]-copy[k])*f.v
 }
 assert(offset(0)>.00049&&offset(0)<.00081)
 assert(offset(2)>offset(0)+.00043&&offset(3)>offset(2)+.00043)
 assert.equal(Math.abs(offset(1)),0)
 assert.deepEqual(copy.subarray(80),b.v.subarray(80))
 assert.equal(separatePanels(b),0)
 checked++
}
// Sloping ramp with a nearly flush frame and an applied strip already
// sitting 0.5 mm in front of the frame. A single blind offset would
// leave the frame closer than the strip or touching it. Include a rake
// that shares a sloping seam and a separate, moving door leaf.
for(let z of [-850,-.009,1413.68])for(let a=0;a<6.2;a+=.151){
 const b=new Batch(),f=new Frame(b,-277.225,z,a)
 b.quad(f.p(-3,0,0),f.p(3,.2,0),f.p(3,3,0),f.p(-3,1,0),0xeee0cf,M.STUCCO,[-f.v,0,f.u])
 f.front(0,1,0,1.2,1,0x882614,M.STUCCO)
 f.front(0,1,.0005,.312,.72,0x77380f,M.METAL)
 b.quad(f.p(-3,1,0),f.p(3,3,0),f.p(3,3.5,0),f.p(-3,1.5,0),0x559988,M.STUCCO,[-f.v,0,f.u])
 f.front(0,1,0,.073,1,0x663600,M.METAL)
 for(let j=80;j<100;j+=5){b.v[j+3]=4096+f.x;b.v[j+4]=4096+z}
 const before=b.v.slice(0,b.vi*5)
 assert.equal(separatePanels(b),2)
 const depth=i=>(b.v[i*20+2]-f.z)*f.u-(b.v[i*20]-f.x)*f.v
 assert(depth(1)-depth(0)>.00046)
 assert(depth(2)-depth(1)>.00046)
 assert.deepEqual(b.v.slice(60,100),before.slice(60))
 assert.equal(separatePanels(b),0)
 checked++
}

// A tread over a block, an inlaid stripe above it, and a second
// tread touching at one edge. Their plan bounds can overlap at yaw.
for(let a=0;a<6.23;a+=.083){
 const b=new Batch(),q=new Frame(b,578.834,1204.531,a)
 q.flat(0,1.371,0,1,5,0x5d4723,M.BRICKWALK)
 q.flat(0,1.371,0,4,5,0xa0947c,M.STONE)
 q.flat(0,1.37116,0,.092,4,0x6c5e49,M.METAL)
 q.flat(1,1.371,0,1,5,0xa0947c,M.STONE)
 q.flat(.57,1.371,0,.13,4,0xa0947c,M.STONE)
 const before=b.v.slice()
 assert.equal(separatePanels(b),2)
 assert(b.v[1]>1.37119&&b.v[1]<1.37124)
 assert.equal(b.v[21],before[21])
 assert(b.v[41]>b.v[1]+.00018)
 assert.deepEqual(b.v.slice(60),before.slice(60))
 assert.equal(separatePanels(b),0)
 checked++
}
let w=new World(JSON.parse(readFileSync('geo/world.json')),null)
w.batch.growth=[]
// Axis, plane, tangent, height, expected surface closer to the viewer.
for(let [id,axis,d,t,y,color,side] of [
 [1001,2,-11.445,11.373,5.21,0xd78967,1],
 [1001,0,9.16,-13.648,5.21,0xd78967,-1],
 [64449,0,304.087,50.695,.611,0x695244,-1],
 [59624,0,-44.9635,-16.274,1.314,0xece6da,-1],
]){
 let cell=[...w.blocks.values()].find(c=>c.list.some(([fn,p])=>fn.name==='building'&&p[0]===id))
 assert(cell)
 let b=w.emit(cell,2),{v,c}=b,hits=[]
 for(let j=0;j+5<b.ii;j+=3){
  let k=b.i[j],a=k*5
  if(b.i[j+1]!==k+1||b.i[j+5]!==k+3||b.i[j+3]!==k)continue
  if(Math.abs(v[a+axis]-d)>.0165||Math.abs(v[a+axis+5]-d)>.0165)continue
  if((v[a+2-axis]-t)*(v[a+7-axis]-t)>=0||v[a+1]>=y||v[a+16]<=y)continue
  hits.push([side*(v[a+axis]-d),c[k*4]*65536+c[k*4+1]*256+c[k*4+2]])
 }
 hits.sort((a,b)=>b[0]-a[0])
 assert(hits.length>=2,id+' expected two layers')
 assert.equal(hits[0][1],color,id+' applied finish')
 assert(hits[0][0]-hits[1][0]>.00042,id+' depth margin')
 checked++
}
console.log('Facade tests passed on',checked,'elevations and angles')
