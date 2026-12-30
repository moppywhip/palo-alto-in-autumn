// Rehearse the native letterpress. Skia can reserve a perfectly plausible
// width for a missing character, so checking the measured run isn't enough.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {World} from '../src/world.js'
import {setPrinter,textFit} from '../src/atlas.js'
import {printFaces} from '../mac/fonts.mjs'

test('Mac sign artwork has ink for every non-ASCII character',{skip:process.platform!=='darwin'},()=>{
 printFaces()
 const {createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
 const canvas=createCanvas(160,168),pen=canvas.getContext('2d')
 const ink=(font,k)=>{
  pen.clearRect(0,0,160,168)
  pen.font=font
  pen.fillText(k,21,125)
  const pixels=pen.getImageData(0,0,160,168).data
  return Buffer.from(pixels.filter((_,i)=>i%4===3))
 }
 const ctx=createCanvas(32,32).getContext('2d')
 const seen=new Map(),missing=new Map(),art=new Map()
 let image='script samples',runs=0,count=0
 const inspect=label=>{
  runs++
  const font=ctx.font
  if(font.includes(' 96px '))assert(ctx.measureText('A').actualBoundingBoxAscent<122,font)
  if(!seen.has(font))seen.set(font,new Set())
  const chars=seen.get(font)
  for(const k of String(label)){
   if(k.codePointAt(0)<128||!k.trim()||chars.has(k))continue
   if(!missing.has(font))missing.set(font,ink(font,'\uffff'))
   const alpha=ink(font,k)
   assert(alpha.some(x=>x)&&!alpha.equals(missing.get(font)),
    JSON.stringify({image,label,k,font}))
   chars.add(k)
   count++
  }
 }
 ctx.fillText=ctx.strokeText=inspect
 setPrinter((id,w,h,draw)=>{
  if(!art.has(id))art.set(id,{w,h,draw})
  return [0,0,1,1]
 })
 for(const f of ['Sans','Narrow','Fraunces']){
  for(const k of ['太陽先生','日替わり','영업 중','CƠM','O₂','← EXIT ↑','◆ ✦']){
   textFit(ctx,k,16,16,30,12,f)
  }
 }
 // Some art is drawn on objects, some on reduced-detail city blocks.
 // Match the collection bounds in mac/print.mjs, without the light bake.
 const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
 for(const key of world.life.catalog)world.life.model(key,2)
 for(const cell of world.blocks.values()){
  for(const l of [2,1,0])world.emit(cell,l)
 }
 // Check the west end as well as the previously visible block.
 for(const name of ['NORDSTROM','ORDER PICKUP'])
  assert([...art.keys()].some(k=>k.includes(name)),name+' absent from the sign atlas')
 for(const [id,{w,h,draw}] of art){
  image=id
  ctx.save();draw(ctx,w,h);ctx.restore()
 }
 assert(runs>10000&&count>200)
 console.log(art.size,'designs,',runs,'runs,',count,'non-ASCII glyph and font pairs')
})
