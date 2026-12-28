import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {companions,handlers,rigs,leadKey} from '../src/canineRig.js'
import {dogPose,leadPose} from '../src/caninePose.js'
import {Stride,transform,Bones} from '../src/pose.js'
import {M} from '../src/palette.js'
import {World} from '../src/world.js'
const {life}=new World(JSON.parse(readFileSync('geo/world.json')),null)
assert.equal(new Set(life.catalog).size,life.catalog.length)
let meshes=0,steps=0,stance=0,segments=0
for(const k of [...companions,...handlers]){
 assert(life.catalog.includes(k))
 for(let l=0;l<=2;l++){
  const b=life.model(k,l)
  assert(b.ii>300&&b.ii%3===0&&b.vi>100)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  assert(b.i.subarray(0,b.ii).every(j=>j<b.vi))
  let fur=0
  for(let j=0;j<b.vi;j++){
   const bone=b.v[j*5+3],blend=b.v[j*5+4]
   assert(Number.isInteger(bone)&&bone>=0&&bone<Bones&&blend>=0&&blend<Bones)
   if(b.n[j*4+3]===M.FUR)fur++
  }
  if(k<leadKey)assert(fur>b.vi*.46)
  else assert.equal(fur,0)
  meshes++
 }
}
function close(p,q,e=.00001){
 assert(Math.hypot(...p.map((x,i)=>x-q[i]))<e,p+' ≠ '+q)
}
for(const [i,g] of rigs.entries()){
 const a=new Float32Array(Stride),b=new Float32Array(Stride)
 const stride=[.741,.723,.66,.416][i]
 const hand=[.28,.859,-.517]
 let prev=[]
 for(let t=0;t<720;t++){
  const dist=t*stride/120,run=t<480?1:0,sniff=run?0:(.5-.5*Math.cos(t*Math.PI/60))
  const floor=(x,z)=>.028*x-.032*z
  const clip=dogPose(a,i,t/72,dist,run,0,floor,sniff)
  assert(a.every(Number.isFinite))
  if(sniff===1){
   const h=transform(a,3,g.nose)[1]
   assert(h>.024&&h<.086)
  }
  for(let k=0;k<4;k++){
   const rear=k>=2,leg=rear?g.back:g.front,d=k%2?1:-1
   const bone=[6,9,13,17][k],ankle=[...leg.at(-1),d*g.z]
   for(let j=1;j<leg.length;j++){
    const row=bone+j-leg.length,p=[...leg[j],d*g.z]
    close(transform(a,row,p),transform(a,row+1,p))
    const stretch=Math.hypot(a[row*12],a[row*12+1])
    assert(stretch>.9999&&stretch<1.09)
    segments++
   }
   const [x,y,z]=transform(a,bone,ankle)
   const r=y-ankle[1]-floor(x+.022*g.size,z)
   assert(r>-.00003)
   if(run&&r<.000001){
    if(prev[k]!==undefined){assert(Math.abs(prev[k]-x-dist)<.00001);stance++}
    prev[k]=x+dist
   }else prev[k]=undefined
   steps++
  }
  leadPose(b,hand,clip,0)
  assert(b.every(Number.isFinite))
  close(transform(b,0,[0,0,0]),hand)
  close(transform(b,19,[0,0,0]),clip)
  for(let j=0;j<20;j++)assert(b[12*j+7]>.06)
 }
}
assert(stance>3500)
console.log({meshes,steps,stance,segments})
