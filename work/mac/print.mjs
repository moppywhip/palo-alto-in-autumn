// Pre-press: collect every storefront, map plaque and traffic sign at build time.
// Packing the atlas once keeps glyph rasterization off the player's critical path.
import './useCampus.mjs'
import {readFileSync,writeFileSync,mkdirSync,openSync,closeSync,renameSync} from 'node:fs'
import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {createRequire} from 'node:module'
import {checkCell} from '../src/verify.js'
import {World} from '../src/world.js'
import {southernEnds,seneca,california} from '../src/oldPaloAltoBounds.js'
import {hang,setPrinter} from '../src/atlas.js'
const require=createRequire(import.meta.url)
import {TableSurvey} from './tableSurvey.mjs'
import {hotSurfaces} from './hot.mjs'
import {FrontLight,frontGrid} from './frontLight.mjs'
import {paintShopLight} from './shopLight.mjs'
import {plates,sheetSize} from './letterpress.mjs'
import {printFaces} from './fonts.mjs'
const {createCanvas,loadImage}=require('@napi-rs/canvas')
hang('Orchids',await loadImage('assets/orchids.webp'))
printFaces()
const base=(process.env.AUTUMN_READY||'build/ready')+'/'
mkdirSync(base,{recursive:true})
const arts=new Map()
const empty=[0,0,1,1]
setPrinter((id,w,h,draw)=>{
 if(!arts.has(id))arts.set(id,{id,w,h,draw})
 return empty
})
const world=new World(JSON.parse(readFileSync('geo/world.json')))
console.time('Compile signs')
for(let key of world.life.catalog)world.life.model(key,2)
// Stream the highest-detail blocks in each region to the indirect light
// pass. Wait for each batch before letting World reuse the typed arrays.
const openings=new FrontLight(),kettles=hotSurfaces()
const tableSurvey=new TableSurvey(world.life.crowd)
let tot=0
const [cols,townBands,width,heightPx,step,x0,z0,maxBands]=execFileSync('build/bounce',{encoding:'utf8'}).trim().split(/\s+/).map(Number)
const bands=world.data.oldPaloAlto?maxBands:townBands
if(world.data.oldPaloAlto&&!(z0+bands*heightPx*step>Math.max(...southernEnds.map(r=>r[3]))))throw Error('Rebuild the light solver for southern Palo Alto')
if(world.data.seneca&&!(x0+cols*width*step>seneca[2]))throw Error('Rebuild the light solver for Seneca')
if(world.data.collegeTerrace&&x0>california[0])throw Error('Rebuild the light solver for College Terrace')
const regions=Array.from({length:cols*bands},(_,i)=>{
 const x=x0+((i%cols)+.5)*width*step,z=z0+(Math.floor(i/cols)+.5)*heightPx*step
 const file=base+'field'+i+'.lzfse'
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
 // Collect lettering in every cell that can be drawn. Only the light
 // solver needs a spatial cutoff. Small labels change with mesh detail.
 for(let lev of [2,1,0]){
  let b=world.emit(cell,lev)
  checkCell(cell,b)
  if(lev===2&&b.vi){
   openings.gather(b)
   tableSurvey.gather(cell,b)
  }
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
writeFileSync(base+'hot.bin',kettles())
writeFileSync(base+'tabletops.json',JSON.stringify(tableSurvey.result()))
const sources=openings.sources()
writeFileSync(base+'windows.bin',frontGrid(sources))
console.log(sources.length,'illuminated openings, including',sources.length-openings.panes.length,'on the street')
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
const atlas=Object.create(null)
const sheets=plates(arts.values())
async function renderSheet({index,blocks}){
 const canvas=createCanvas(sheetSize,sheetSize),c=canvas.getContext('2d')
 for(let {x,y,w,h,W,H,id,draw,uv} of blocks){
  c.save();c.translate(x,y)
  c.beginPath();c.rect(0,0,W,H);c.clip();c.scale(W/w,H/h);draw(c,w,h);c.restore()
  atlas[id]=uv
 }
 writeFileSync(base+'sign-'+index+'.png',await canvas.encode('png'))
}
// Keep a few independent encoders busy without allocating every canvas
// at once while the light solver is still working.
for(let i=0;i<sheets.length;i+=3)await Promise.all(sheets.slice(i,i+3).map(renderSheet))
writeFileSync(base+'signs.json',JSON.stringify(atlas))
writeFileSync(base+'sign-pages.txt',String(sheets.length))
console.log(arts.size,'printed images on',sheets.length,'sheets of',sheetSize,(tot/1e9).toFixed(2),'GB of geometry created on demand')
console.timeEnd('Compile signs')
// Diffuse light arriving near the ground at 50 cm resolution, paired with
// short-range contact occlusion evaluated at the native render resolution.
console.time('Indirect light')
// Preserve the eastern and northern origins. The extra 832 metres of
// contact texture cover the negative street columns west of Cornell.
const shift=world.data.collegeTerrace?1664:0
let ambient=createCanvas((world.data.seneca?5248:4608)+shift,world.data.oldPaloAlto?7936:5120),pen=ambient.getContext('2d')
pen.fillStyle='#f90000';pen.fillRect(0,0,ambient.width,ambient.height)
pen.setTransform(2,0,0,2,2432+shift,1920)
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
writeFileSync(base+'light-bands.txt',bands+' '+cols)
console.timeEnd('Indirect light')
