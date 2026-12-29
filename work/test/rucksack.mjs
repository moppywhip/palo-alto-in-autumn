// Compare shoulder attachment, movement of the base and floor contact
// using the very same joint palette as the two render passes.
import assert from 'node:assert/strict'
import {pack} from '../src/rucksack.js'
import {player} from '../src/player.js'
import {Batch} from '../src/mesh.js'
import {pose,Stride,transform,walk,seated} from '../src/pose.js'

const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
const joints=new Float32Array(Stride)
const toe=[-.18,.949,0],top=[-.138,1.353,0]
const actor={floor:()=>0,bank:0,head:0,pitch:.046,jog:0}
const triangles=[]
for(let l of [0,1,2]){
 const b=new Batch(32000)
 pack(b,l,15)
 triangles.push(b.ii/3)
 assert(b.v.subarray(0,5*b.vi).every(Number.isFinite))
 assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
 const pieces=[]
 for(let i=0;i<b.vi;i++){
  const k=i*5
  assert(b.v[k+3]===15&&b.v[k+4]===15)
  pieces.push(b.v.subarray(k,k+3))
 }
 for(const side of [-1,1]){
  pose(joints,0,seated,3,0,0,0,5302,.617,0,1.5,1,actor,{side,foot:0,raise:0,rail:0})
  let low=2
  for(const p of pieces){
   const [x,y,z]=transform(joints,15,p)
   low=Math.min(low,y)
   assert(side*z>.182&&x>.238&&y>=0)
  }
  assert(low<.0031,'floor contact')
 }
}
// Test both sides against the vertices of the shins, shoes, cuffs and
// insteps. Keep a little space even when the right foot is farther out.
const full=player(64,2),grid=new Map(),h=.025
const key=(x,y,z)=>x*65536+y*256+z
const cell=a=>a.map(x=>Math.floor(x/h))
let clearance=h
for(const side of [1,-1]){
 grid.clear()
 pose(joints,0,seated,3,0,0,0,5302,.617,0,1.5,1,actor,{side,foot:0,raise:0,rail:0})
 const bag=[]
 for(let i=0;i<full.vi;i++){
  const k=i*5,j=full.v[k+3],tail=full.v[k+4],mix=tail%1
  const p=full.v.subarray(k,k+3)
  if(j===15){bag.push(transform(joints,15,p));continue}
  if(!((j>=3&&j<=5)||(j>=9&&j<=11)))continue
  const a=transform(joints,j,p),b=transform(joints,Math.floor(tail),p)
  const v=a.map((x,d)=>x+(b[d]-x)*mix)
  if(v[0]<.19||v[1]>.56||side*v[2]<.148)continue
  const index=key(...cell(v))
  if(!grid.has(index))grid.set(index,[])
  grid.get(index).push(v)
 }
 assert(grid.size>48)
 for(const p of bag){
  if(side*p[2]>.27)continue
  const [x,y,z]=cell(p)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
   const near=grid.get(key(x+i,y+j,z+k))
   if(near)for(const v of near)clearance=Math.min(clearance,distance(v,p))
  }
 }
}
assert(clearance>.013&&clearance<h)
let peak=0
for(let jog of [0,.5,1]){
 let last,drift=0,end=0
 actor.jog=jog
 for(let i=0;i<260;i++){
  const amplitude=i<192?1:(259-i)/68
  pose(joints,0,walk,i/120,i/65,amplitude,i/24,5302,.617,2.18+jog*3,1.634,1,actor)
  const shift=p=>distance(transform(joints,15,p),transform(joints,0,p))
  const pin=shift(top)
  drift=Math.max(drift,pin)
  peak=Math.max(peak,shift(toe))
  end=shift(toe)
  if(last!=null)assert(Math.abs(end-last)<.0043,'abrupt displacement')
  last=end
 }
 assert(drift<.0114&&end<.0001)
}
assert(peak>.005&&peak<.038,'pack should move but stay snug')
console.log({triangles,clearance,peak})
