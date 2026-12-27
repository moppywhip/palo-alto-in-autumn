// Offline simplifier. Keep the original normal splits and material boundaries.
// meshoptimizer 1.3 is a tool dependency only for rebuilding the source meshes.
import {readFileSync,writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {resolve} from 'node:path'
const {MeshoptSimplifier:S,MeshoptEncoder:E}=createRequire(resolve('build/fleet/tools.cjs'))('meshoptimizer')
await Promise.all([S.ready,E.ready])
const src=readFileSync(process.argv[2]),bytes=src.buffer
let offset=src.byteOffset
function array(T,n){
 const a=new T(bytes,offset,n);offset+=n*T.BYTES_PER_ELEMENT;return a
}
const parts=[]
while(offset<src.byteOffset+src.length){
 const [n,m,material,tier]=array(Uint32Array,4)
 parts.push({n,m,material,tier,p:array(Float32Array,n*3),a:array(Float32Array,n*6),tags:array(Uint32Array,n),i:array(Uint32Array,m)})
}
const pack=[]
const header=(...a)=>Buffer.from(new Uint32Array(a).buffer)
for(let level=0;level<3;level++){
 const budget=[1990,8440,process.argv[2].endsWith('xmodel1.buffer')?45200:54500][level],error=[.19,.059,.0142][level]
 let sum=0
 for(const q of parts){
  // A silhouette and its glazing survive farther than a fastener or a seat.
  const importance=[.054,.43,.92,1.49,2.96,4.11][q.tier]
  const tire=q.material===18&&q.tags[0]>255
  q.weight=Math.pow(q.m,.545)*importance*(q.material===58?1.73:q.material===78?1.163:tire?[2.36,1.37,1][level]:1)
  if(level===0&&q.tier<=1||level===1&&q.tier===0)q.weight=0
  sum+=q.weight
 }
 let n=0,m=0
 const verts=[],indices=[]
 for(let q of parts){
  if(!q.weight)continue
  let count=3*Math.max(Math.min(6,q.m/3),Math.round(budget*q.weight/sum))
  let ix=q.i.slice()
  if(ix.length>count){
   const w=[.009,.017,.034][level]*(q.material===58?2.1:1)
   const weights=[w,w,w,w*.4,w*.4,w*.4]
   const tire=q.material===18&&q.tags[0]>255
   const flags=level===2&&q.material===58?['Permissive','PreserveFolds']:
    tire?['Permissive','RegularizeLight']:['Permissive','Prune','RegularizeLight']
   ;[ix]=S.simplifyWithAttributes(ix,q.p,3,q.a,6,weights,null,count,error,flags)
  }
  if(!ix.length)continue
  const [remap,num]=E.reorderMesh(ix,true,false)
  const packed=Buffer.alloc(num*16)
  for(let j=0;j<remap.length;j++){
   let k=remap[j]
   if(k>=num)continue
   for(let t=0;t<3;t++){
    packed.writeInt16LE(Math.round(q.p[j*3+t]*10000),16*k+t*2)
    packed.writeInt8(Math.round(q.a[j*6+t]*126),16*k+6+t)
    packed[16*k+10+t]=Math.round(q.a[j*6+t+3]*255)
   }
   packed[16*k+9]=q.material
   packed.writeUInt16LE(q.tags[j],16*k+13)
  }
  verts.push(packed)
  for(let j=0;j<ix.length;j++)ix[j]+=n
  indices.push(Buffer.from(new Uint16Array(ix).buffer))
  n+=num;m+=ix.length
 }
 if(n>=65536||!m)throw Error('Vertex count '+n+' with '+m+' indices')
 pack.push(header(n,m),...verts,...indices)
 console.log('  level',level,n,'vertices',m/3,'triangles')
}
writeFileSync(process.argv[3],Buffer.concat(pack))

