import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {carTrim,specs} from '../src/motors.js'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
setPrinter(()=>[0,0,1,1])

const credits=readFileSync('CREDITS.md','utf8')
let triangles=[0,0,0],windows=0,maxError=0,maxGap=0
for(let [id,[length,width]] of specs.entries()){
 const name=String(id).padStart(2,'0')+'.car'
 const data=readFileSync('assets/cars/'+name)
 assert(credits.split('\n').some(t=>t.includes(name)&&t.includes('sketchfab.com')&&t.includes('creativecommons.org')))
 assert.equal(data.toString('utf8',0,4),'PA01')
 assert.equal(data.readUInt32LE(4),id)
 const hubs=[8,12,16,20].map(i=>data.readFloatLE(i))
 assert(hubs[0]<-1&&hubs[2]>1&&hubs.every(Number.isFinite))
 let pos=24,previous=0
 for(let l=0;l<3;l++){
  const trim=carTrim(id,l)
  for(let j=0;j<trim.vi*5;j++)assert(Number.isFinite(trim.v[j]))
  const n=data.readUInt32LE(pos),m=data.readUInt32LE(pos+4)
  assert(n>500&&n<65536&&m%3===0&&m>previous)
  assert(m/3<[3200,11000,59000][l])
  previous=m;triangles[l]+=m/3;pos+=8
  const wheels=[[],[],[],[]],mats=new Set()
  for(let j=0;j<n;j++){
   let at=pos+16*j
   let x=data.readInt16LE(at)/1e4,y=data.readInt16LE(at+2)/1e4,z=data.readInt16LE(at+4)/1e4
   assert(Math.abs(x)<length/2+.02&&Math.abs(z)<width/2+.24&&y>-.009&&y<2.5,name+' outside footprint '+[x,y,z])
   const norm=Math.hypot(...[6,7,8].map(k=>data.readInt8(at+k)))
   assert(Math.abs(norm-126)<1)
   const axle=data[at+14],mat=data[at+9];mats.add(mat)
   assert(axle<=2&&data[at+13]>0)
   if(!axle)continue
   assert(mat!==60&&mat!==61,'lamps cannot spin')
   const pivot=(axle-1)*2
   wheels[pivot+(z>0?1:0)].push([x-hubs[pivot],y-hubs[pivot+1]])
  }
  assert(mats.has(58)&&mats.has(61))
  if(l)assert(mats.has(60))
  if(l===2&&mats.has(78))windows++
  for(let [i,loop] of wheels.entries()){
   const radius=hubs[i<2?1:3]
   assert(loop.length>=5)
   // Every rigid spoke, rotor and sidewall must remain inside the tire.
   const extent=loop.reduce((r,[x,y])=>Math.max(r,Math.hypot(x,y)),0)
   const error=Math.abs(extent-radius)
   assert(error<[.021,.009,.004][l],name+' wheel '+i+' radial error '+error)
   if(l===2){
    maxError=Math.max(maxError,error)
    for(let j=0;j<72;j++){
     const a=j*Math.PI/36,c=Math.cos(a),s=Math.sin(a)
     const gap=loop.reduce((r,[x,y])=>Math.min(r,radius+c*y-s*x),radius)
     maxGap=Math.max(gap,maxGap)
     assert(gap<.012,name+' tire lost floor contact '+gap)
    }
   }
  }
  const start=pos+16*n
  for(let j=0;j<m;j+=3){
   let k=data.readUInt16LE(start+j*2),v=pos+k*16
   for(let i=0;i<3;i++){
    const index=data.readUInt16LE(start+(j+i)*2)
    assert(index<n)
    assert.equal(data[v+9],data[pos+index*16+9])
    assert.equal(data[v+14],data[pos+index*16+14])
   }
  }
  pos=start+2*m
 }
 assert.equal(pos,data.length)
}
console.log(specs.length,'vehicles,',triangles,'faces by distance,',windows,'with transparent glass')
console.log('Largest wheel radius error',maxError.toFixed(4),'m, tyre contact gap',maxGap.toFixed(4),'m')

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
let holding=0,crossed=0,turns=0
const street=world.life.traffic.filter(l=>l.name==='University Avenue')
assert.equal(street.length,2)
const history=new Map()
for(let i=1;i<=1450;i++){
 const time=i*.063
 world.life.move(.063,time,9999,9999)
 for(const l of street)for(const c of l.tracks){
  const last=history.get(c)
  if(last){
   const d=c.odometer-last.odometer
   assert(d>=0&&d<=.063*c.v+1.e-6)
   if(c.v===0&&last.v===0){holding++;assert.equal(d,0);assert(c.braking)}
   if(Math.abs(c.at-last.at)>l.len*.5)crossed++
  }
  history.set(c,{at:c.at,odometer:c.odometer,v:c.v})
 }
}
for(let i=0;i<145;i++){
 const time=91.35+i*.066
 const [count,d]=world.life.frame(99,-8,time)
 const stopped=[]
 for(let j=0;j<count*16;j+=16){
  if(d[j+7]!==2)continue
  assert(d[j+13]>.6&&Math.abs(d[j+12])<=.257)
  if(Math.abs(d[j+12])>.01)turns++
  if(d[j+10]<.01)stopped.push([j,d[j+11],d[j+9]])
 }
 // Pausing the simulation for a still must not reset angle or brake lights.
 world.life.frame(99,-8,time)
 for(const [j,angle,brake] of stopped){
  assert.equal(d[j+11],angle)
  assert.equal(d[j+9],brake)
 }
}
console.log(holding,'stopped samples,',crossed,'lane wraps,',turns,'steered front axles')
assert(holding>0&&crossed>0&&turns>0)
