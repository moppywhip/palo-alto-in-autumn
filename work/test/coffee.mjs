import assert from 'node:assert/strict'
import {Frame,Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {transform,pose,Stride,collect} from '../src/pose.js'
import {machine,server,barista,brewState,marker,cartJoints,spout170} from '../src/coffee.js'

setPrinter(()=>[0,0,1,1])
const b=new Batch()
machine(new Frame(b,-35.76,11.445,Math.PI,.162),2)
const seq=Array.from({length:cartJoints},()=>[])
for(let i=0;i<b.vi;i++){
 let [x,y,z,s,t]=b.v.subarray(i*5,i*5+5)
 if(t===marker)seq[s-marker].push([x,y,z])
}
const worker=new Float32Array(Stride)
const mat=new Float32Array(12*cartJoints)
let min=Infinity,max=-Infinity
for(let j=0;j<=42*90;j++){
 const t=j/90
 assert.equal(barista(mat,t),mat.length)
 assert(mat.every(Number.isFinite))
 const {grip,cup,spin,e,w,fill}=brewState(t)
 const mist=transform(mat,6,spout170)
 assert(Math.hypot(mist[0]-cup[0],mist[2]-cup[1],mist[1]-1.355-cup[2])<.00001)
 for(let k=1;k<4;k++){
  const p=[-34.029+[0,.252,.444,.582][k],1.482,24.258]
  const [x,,z]=transform(mat,k,p),[X,Z]=[null,e,w,grip][k]
  assert(Math.hypot(x-X,z-Z)<1e-5)
 }
 if(t<=28)assert(Math.hypot(cup[0]-grip[0],cup[1]-grip[1])<.0001)
 if(t>28&&t<30.46)assert(cup[2]===0&&cup[0]<-34.5)
 if(t>30.46&&t<33.96){
  pose(worker,0,collect,t,0,0,0,0,0,0,1.35,1.063)
  const p=transform(worker,14,[0,.754,.194*1.063])
  assert(Math.hypot(server[0]-p[2]-cup[0],p[1]+.162-1.185-.103-cup[2],server[1]+p[0]-cup[1])<.05)
  const elbow=transform(worker,13,[0,.843,.194*1.063]),wrist=transform(worker,14,[0,.843,.194*1.063])
  assert(Math.hypot(...elbow.map((x,i)=>x-wrist[i]))<.029)
 }
 assert(fill<.13)
 if(j%6)continue
 for(let k=0;k<11;k++){
  assert(seq[k].length>0,'Missing joint '+k)
  for(let p of seq[k]){
   const [x,y,z]=transform(mat,k,p)
   if(k>0&&k<6)min=Math.min(y,min)
   max=Math.max(y,max)
   assert(x>-34.74&&x< -33.346&&z>(k===6||k===7?22.51:22.64)&&z<25.934,'Track limits '+[t,k,x,y,z])
   if(x> -33.579&&k<6)assert(y<1.459,'Dispenser gap '+[t,k,x,y,z])
  }
 }
}
assert(min>1.199&&max<2.01)
console.log('42 s on the rail',seq.map(v=>v.length).reduce((x,y)=>x+y,0),'animated vertices. Height',min,max)
