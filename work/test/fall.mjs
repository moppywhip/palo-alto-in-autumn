// The same species must be recognisable during descent and after landing.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {identity,forms} from '../src/botany.js'
import {fallen,bladeBank,bladeId,lengthOf,widthOf} from '../src/leaf.js'
import {leafCatalog,curl,fallingShape,Breeze} from '../src/breeze.js'
import {Batch} from '../src/mesh.js'
import {rng} from '../src/palette.js'
const load=s=>JSON.parse(readFileSync(s))
const t=load('geo/world.json').t
const names=['Liquidambar','Ginkgo','Magnolia','Eucalyptus','Pistacia','Quercus agrifolia','Cinnamomum','Quercus rubra']
const expected=[1,8,5,11,15,16,17,18]
const catalog=load('assets/blades/botanical.json').maps
const sample=new Map()
for(let r of catalog){
 assert(r.coverage>.13&&r.coverage<.68)
 assert.equal(r.aspect,widthOf(r.id))
 assert.equal(bladeId(r.id),99)
 assert.equal(98+bladeBank(r.id),48+r.id*2)
 for(let j=0;j<2;j++){
  const map=readFileSync('assets/blades/ac'+(r.id*2+j)+'.webp')
  assert.equal(map.toString('ascii',8,12),'WEBP')
 }
}
for(let i=0;i<names.length;i++){
 let rows=t.filter(r=>r[9]?.startsWith(names[i]))
 assert(rows.length>=4)
 for(let row of rows)assert.equal(identity(row),expected[i],row[9])
 sample.set(expected[i],rows.length)
}
assert.equal(t.find(q=>q[0]===349.1&&q[1]===64.6)[9],'Ligustrum lucidum')
for(let k=0;k<forms.length;k++){
 let s=rng(9971+k),size=lengthOf(k)
 if(k===7)continue
 assert(size>=.071&&size<.231)
 for(let i=0;i<17;i++){
  const f=fallingShape(k,s)
  assert(leafCatalog.includes(f))
  const flight=curl(f,2)
  const b=new Batch(32)
  fallen(b,3,.097,7,k,s,0xbf8746,size,true)
  for(let q of [flight,b]){
   assert(q.vi>6&&q.ii>20)
   const v=q.v.subarray(0,q.vi*5)
   assert(v.every(Number.isFinite))
   for(let n=0;n<q.vi;n++){
    const u=v[n*5+3],t=v[n*5+4]
    assert(u>=0&&u<=49&&t>=0&&t<=1)
   }
  }
 }
}
console.log(catalog.length,'botanical maps plus scans,',leafCatalog.length,'falling models,',Array.from(sample.values()).reduce((a,b)=>a+b),'public trees matched by name')

// The shader consumes previous leaf poses through the same float32 buffer
// as cars and people. Check the orientation and exact position through a
// time discontinuity, a jump to Lincoln, and the end of a leaf's descent.
const wind=new Breeze({data:{t},nav:{height:()=>.093}})
let checked=0,reset=0
for(const [x,z,start] of [[43.8,-8.36,41],[43.8,-8.36,7.41],[51.613,851.683,7.41]]){
 let previous=new Set()
 for(let j=0;j<105;j++){
  const now=new Set()
  wind.update({push(...row){
   const [key,X,Y,Z,az,c,size,k,a,b,packed,r,U,V,W,spin]=Float32Array.from(row)
   assert.equal(k,3)
   assert(packed>=0&&packed<2**24)
   const stamp=(x,y,z,w,s,q)=>[key,c,x,y,z,w,s,q].join('/')
   const pose=stamp(U,V,W,spin,r,packed)
   const axes=Math.round((row[8]+2)*1023.75)+Math.round((row[9]+2)*1023.75)*4096
   const current=stamp(X,Y,Z,az,size,axes)
   if(pose!==current){
    assert(previous.has(pose),'Crossed poses '+pose)
    assert(j>0)
    checked++
   }else reset++
   now.add(current)
  }},x,z,start+j/24)
  previous=now
 }
}
assert(checked>17000&&reset>170)
console.log(checked,'leaf poses reprojected,',reset,'new or reset')


// Keep the ground contact through a rebuild of the local tree list.
// A new generation can begin while the older blade lies on the ground.
const street=new Breeze({data:{t},nav:{height:()=>.154}})
const stable=new Map()
let deposited=0,resting=0,multiple=0,peak=0
for(let frame=0;frame<1560;frame++){
 const time=81+frame/24
 let count=0
 street.update({push(...row){
  assert(row.every(Number.isFinite))
  assert(row[2]>=.16)
  count++
 }},43.8+7.1*Math.sin(frame/93),-8.26,time)
 peak=Math.max(peak,count)
 assert(street.down.length<=320)
 for(const e of street.down){
  if(time-e.at<1.e-5)deposited++
  if(time-e.at<.32)continue
  const key=[e.x,e.z,e.y,e.az,e.axes]
  const old=stable.get(e)
  if(old)assert.deepEqual(key,old)
  if(time-e.at>e.cycle)multiple++
  stable.set(e,key)
  resting++
 }
}
assert(deposited>65&&resting>1500&&multiple>90&&peak<700)
street.update({push(){}},43.8,-8.26,1)
assert.equal(street.down.length,0)
console.log(deposited,'landings,',resting,'resting poses,',multiple,'after another cycle,',peak,'leaves at peak')

// The opening tilt on University. The large yellow leaf used to collapse
// above the camera between frames 40 and 60. Follow the same shoots with
// a second observer several metres away. Both must see the same geometry,
// including through a short frame stall and the last 38 cm above the walk.
const observer=()=>new Breeze({data:{t},nav:{height:()=>.157}})
const under=observer(),beside=observer()
let overhead=0,approach=0,contact=0
const rowKey=([k,x,y,z,,c])=>[k,x,y,z,c].join('/')
for(let j=0;j<360;j++){
 const time=47+j/60+(j>=121?.23:0)
 const u=Math.min(j/150,1),x=17.21+.01*u,z=-5.179-.021*u
 const rows=[],center=new Map()
 beside.update({push(...row){rows.push(row)}},x-5,z+1.3,time)
 // Move directly below a low leaf after the tilt to exercise the
 // old height cutoff independently of the foliage survey at this stop.
 const low=j<150?null:rows.find(q=>q[2]>.199&&q[2]<.45&&Math.hypot(q[1]-x,q[3]-z)<3.2)
 const X=low?low[1]:x,Z=low?low[3]:z
 under.update({push(...row){center.set(rowKey(row),row[6])}},X,Z,time)
 for(const row of rows){
  const d=Math.hypot(row[1]-X,row[3]-Z)
  if(d>1.58)continue
  const visible=center.get(rowKey(row))
  assert.equal(visible,row[6],'Leaf size changed over the viewer at '+time)
  if(d<.8&&row[2]>2.2)overhead++
  if(d<.8&&row[2]<.45&&row[2]>.199)approach++
  if(row[2]<.2)contact++
 }
}
assert(overhead>60&&approach>0&&contact>0,[overhead,approach,contact].join(' '))
console.log(overhead,'poses overhead,',approach,'low over the walk,',contact,'at the paving')


// A long stop below two dense crowns used to exhaust the ground pool
// and cut off a fall at the first bounce. Check the peak over 114 s.
for(const [x,z] of [[17,-8],[90.3,785.3]]){
 const canopy=new Breeze({data:{t},nav:{height:()=>.081}})
 let high=0
 for(let i=0;i<912;i++){
  canopy.update({push(){}},x,z,i/8)
  high=Math.max(high,canopy.down.length)
 }
 assert(high>180&&high<320,'Litter peak '+high+' at '+[x,z])
}
