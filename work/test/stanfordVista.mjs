// Check the actual packed horizon. The obsolete shopping center shell
// used to appear inside the working district once the eye was 28 m away.
import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {atAvenue} from '../src/stanfordCenter/avenues.js'
import {appleFrame} from '../src/stanfordCenter/anchors.js'
import {point} from '../src/stanfordMall/axis.js'
import {inside} from '../src/mesh.js'

const courtyard=appleFrame(null)
const old=JSON.parse(readFileSync('assets/outlook.json'))
const roofs=old.roofs.filter(([,,,p])=>atAvenue(p[0],p[1]))
assert(roofs.some(([,,,p])=>inside(...point(courtyard,0,-5),p)))
const path=(process.env.AUTUMN_READY||'build/ready')+'/vista.mesh'
if(existsSync(path)){
 const b=readFileSync(path)
 assert.equal(b.toString('ascii',0,4),'VIEW')
 const n=b.readUInt32LE(4),start=16+32*n,idx=start+16*b.readUInt32LE(8)
 let near=0
 for(let j=0;j<n;j++){
  const t=16+j*32,x=b.readFloatLE(t),z=b.readFloatLE(t+4)
  if(x< -1150||x> -216||z>36||z< -1024)continue
  const k=b.readUInt32LE(t+12),end=k+b.readUInt32LE(t+16)
  for(let i=k;i<end;i++){
   const v=start+b.readUInt32LE(idx+4*i)*16
   const X=x+b.readInt16LE(v)/25,Z=z+b.readInt16LE(v+4)/25
   const u=courtyard.u*(X-courtyard.x)+courtyard.v*(Z-courtyard.z)
   const d=courtyard.u*(Z-courtyard.z)-courtyard.v*(X-courtyard.x)
   if(u< -28||u>28||d< -32||d>17)continue
   near++
   assert.equal(b[v+15],0,'overlapping distant geometry at '+[X,Z])
  }
 }
 assert(near>48,'pavilion absent from long view')
 console.log(near,'pavilion indices without overlapping legacy geometry')
}else console.log('Bake mac/vista.mjs to check the binary')
