// Pre-press: collect every storefront, map plaque and traffic sign at build time.
// Packing the atlas once keeps glyph rasterization off the player's critical path.
import {readFileSync,writeFileSync,mkdirSync,openSync,closeSync,renameSync} from 'node:fs'
import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {createRequire} from 'node:module'
import {checkCell} from '../src/verify.js'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
const require=createRequire(import.meta.url)
import {paintShopLight} from './shopLight.mjs'
import {printFaces} from './fonts.mjs'
const {createCanvas}=require('@napi-rs/canvas')
printFaces()
mkdirSync('build/ready',{recursive:true})
const arts=new Map()
const empty=[0,0,1,1]
setPrinter((id,w,h,draw)=>{
 if(!arts.has(id))arts.set(id,{id,w,h,draw})
 return empty
})
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
console.time('Compile signs')
for(let key of world.life.catalog)world.life.model(key,2)
// Stream the highest-detail blocks in each region to the indirect light
// pass. Wait for each batch before letting World reuse the typed arrays.
let tot=0
const [cols,bands,width,heightPx,step,x0,z0]=execFileSync('build/bounce',{encoding:'utf8'}).trim().split(/\s+/).map(Number)
const regions=Array.from({length:cols*bands},(_,i)=>{
 const x=x0+((i%cols)+.5)*width*step,z=z0+(Math.floor(i/cols)+.5)*heightPx*step
 const file='build/ready/field'+i+'.lzfse'
 const fd=openSync(file+'.tmp','w')
 const bake=spawn('build/bounce',[String(i)],{stdio:['pipe',fd,'inherit']})
 closeSync(fd)
 const energy=once(bake,'exit')
 function send(src,count=src.length){
  let bytes=Buffer.from(src.buffer,src.byteOffset,count*src.BYTES_PER_ELEMENT)
  return new Promise((ok,fail)=>bake.stdin.write(bytes,err=>err?fail(err):ok()))
 }
 return {bake,energy,send,x,z,file}
})
for(let cell of world.blocks.values()){
 // geometry further from the player occasionally uses smaller labels
 if(Math.abs(cell.x)>950||cell.z< -1060||cell.z>1635)continue
 for(let lev of [2,1,0]){
  let b=world.emit(cell,lev)
  checkCell(cell,b)
  tot+=b.vi*28+b.ii*4
  if(lev===2&&b.vi)for(let {send,x,z}of regions){
   // Include sources from both sides of the region boundary.
   if(Math.abs(cell.x-x)>width*step*.5+68+cell.extra||Math.abs(cell.z-z)>heightPx*step*.5+68+cell.extra)continue
   await send(new Uint32Array([b.vi,b.ii]))
   await send(b.v,b.vi*5);await send(b.c,b.vi*4);await send(b.n,b.vi*4)
   await send(b.i,b.ii)
  }
 }
}
// Close a few pipes at a time. Once the geometry is complete, each
// process expands its grid into several hundred MB of temporary data.
const queue=[...regions].sort((a,b)=>b.bake.stdin.bytesWritten-a.bake.stdin.bytesWritten)
const lighting=Promise.all(Array.from({length:4},async()=>{
 while(queue.length){
  let {bake,energy,file}=queue.shift()
  bake.stdin.end()
  if((await energy)[0]!==0)throw Error('Could not create '+file)
  renameSync(file+'.tmp',file)
 }
}))
let A=[...arts.values()].sort((a,b)=>b.h-a.h||b.w-a.w)
const size=8192,rows=[]
let cursor=0
for(let q of A){
 let row=rows.find(e=>e.h>=q.h&&e.x+q.w+12<size)
 if(!row){row={x:6,y:cursor+6,h:q.h};cursor+=q.h+12;rows.push(row)}
 q.x=row.x;q.y=row.y;row.x+=q.w+12
}
let atlas=Object.create(null),height=Math.ceil(cursor/64)*64
// Fit on the 2D Metal texture without halving every letter if one row
// tips us over the budget. Both dimensions are multiples of 64 here.
const factor=Math.min(2,Math.floor(16*Math.min(12600/size,15872/height,Math.sqrt(149e6/(size*height))))/16)
if(factor<1)throw Error('Divide sign atlas before adding more labels')
let canvas=createCanvas(size*factor,height*factor),c=canvas.getContext('2d')
c.scale(factor,factor)
for(let {x,y,w,h,id,draw}of A){
 c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();draw(c,w,h);c.restore()
 atlas[id]=[(x+.5)/size,1-(y+h-.5)/height,(x+w-.5)/size,1-(y+.5)/height]
}
const base='build/ready/'
writeFileSync(base+'signs.json',JSON.stringify(atlas))
writeFileSync(base+'signs.png',await canvas.encode('png'))
console.log(A.length,'printed images',canvas.width,canvas.height,(tot/1e9).toFixed(2),'GB of geometry created on demand')
console.timeEnd('Compile signs')
// Diffuse light arriving near the ground at 50 cm resolution, paired with
// short-range contact occlusion evaluated at the native render resolution.
console.time('Indirect light')
let ambient=createCanvas(3584,5120),pen=ambient.getContext('2d')
pen.fillStyle='#f90000';pen.fillRect(0,0,3584,5120)
pen.setTransform(2,0,0,2,1408,1920)
pen.strokeStyle='#000';pen.lineCap='round';pen.lineJoin='round'
const dots=[]
const lines=[...new Set([...world.nav.caps.values()].flat())]
pen.beginPath()
for(const e of lines){
 if(e.level)continue
 if(!e.dx&&!e.dz){dots.push(e);continue}
 pen.moveTo(e.x,e.z);pen.lineTo(e.X,e.Z)
}
for(let [d,a] of [[3.3,.087],[1.94,.117],[1.05,.134],[.55,.193]]){
 pen.lineWidth=d;pen.globalAlpha=a;pen.stroke()
}
function halo(x,z,r,k,s){
 let g=pen.createRadialGradient(x,z,.021,x,z,r)
 g.addColorStop(0,s);g.addColorStop(.38,s+'7e');g.addColorStop(.68,s+'26');g.addColorStop(1,s+'00')
 pen.globalAlpha=Math.min(k,1);pen.fillStyle=g;pen.fillRect(x-r,z-r,r*2,r*2)
}
for(let e of dots)halo(e.x,e.z,1+e.r*2.44,.59,'#000000')
for(let [x,z,,,r] of world.data.t)halo(x,z,r*1.27,.222,'#000000')
pen.globalCompositeOperation='lighter'
for(let [x,z,r,k]of world.light.lamps)halo(x,z,r,k,'#00ff00')
paintShopLight(pen)
writeFileSync(base+'ambient.png',await ambient.encode('png'))
console.log(lines.length,'ground contacts',world.light.lamps.length,'lamps')
await lighting
console.timeEnd('Indirect light')
