import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
import {Batch,bounds} from '../src/mesh.js'
import {building} from '../src/block.js'
import assert from 'node:assert/strict'

// Use the OSM footway junctions and follow the polygonal chain, including
// the crossing between the Ramona Street and Bryant Street entrances.
const data=JSON.parse(readFileSync('geo/world.json')),w=new World(data,null),g=w.nav
let n=0
const lines=[
 [[134.93,-9.641],[134.93,-25.81]],
 [[117.089,-9.801],[117.089,-11.229]],
 [[125.626,-9.806],[125.626,-11.676]],
 [[129.711,-9.826],[129.711,-11.75]],
 [[92.761,-42.462],[92.671,-9.714],[99.041,-9.601],[104.224,-9.608],[115.786,-10.033]],
 [[180.001,-40.352],[180.188,-10.603],[209.45,-10.534]],
 [[202.935,-9.322],[202.935,-11.429]],
 [[226.883,-9.862],[241.062,-9.751],[249.346,-9.779],[250.002,-13.728],[250.121,-41.156]],
 [[227.389,-9.371],[227.452,-10.807]],
 [[240.67,-9.349],[240.686,-10.793]],
 [[220.085,-9.487],[220.084,-12.682]],
 [[223.953,-9.588],[223.954,-12.704]],
 [[216.315,-9.417],[216.315,-11.216]],
 [[328.459,-9.085],[328.433,-11.078]],
 [[328.683,-10.036],[332.553,-10.048],[333.678,-11.034],[333.632,-17.045],[333.57,-33.805],[333.608,-45.312],[333.633,-54.613]],
 [[313.204,-9.439],[313.262,-11.864]],
 [[322.012,-9.986],[322.12,-11.283]],
 [[285.091,-9.692],[297.966,-9.701],[298.006,-10.857]],
 [[297.958,-8.293],[297.974,-9.423],[308.64,-9.464]],
 [[256.27,-55.85],[261.63,-55.818],[292.45,-55.831],[333.63,-55.422],[342.04,-55.4]],
 [[256.27,-54.616],[263.87,-54.615],[292.811,-54.611],[336.13,-54.166],[342.04,-54.173]],
 [[256.27,-57.015],[263.942,-57.015],[292.946,-57.026],[337.26,-56.61],[342.04,-56.614]],
 [[261.616,-55.973],[261.66,-49.177],[265.04,-49.146],[266.361,-48.747],[266.618,-48],[266.692,-46.913]],
 [[261.615,-41.625],[262.201,-39.094],[264.438,-39.087]],
 [[261.632,-38.146],[261.578,-34.852],[264.474,-34.99]],
 [[271.477,-9.472],[271.473,-12.733],[278.661,-12.753],[278.608,-9.173]],
 [[299.383,10.223],[299.383,12.528]],
 [[306.61,10.113],[306.61,13.16]],
 [[310.129,10.12],[310.129,11.302]],
 [[315.434,10.113],[315.434,11.815]],
 [[333.775,31.87],[333.715,16.43],[333.922,10.24],[321.557,10.01],[266.351,10.043]],
 [[333.865,18.12],[331.937,18.12]],
 [[324.072,10.192],[324.072,11.98]],
 [[318.123,10.151],[318.123,11.69]],
 [[320.468,10.151],[320.468,11.61]],
 [[288.55,10.053],[288.55,11.562]],
 [[270.995,10.083],[270.995,11.654]],
 [[179.63,27.861],[179.64,15.04],[182.20,14.55],[182.935,13.542],[183.41,11.505],[184.329,10.164],[206.611,10.114],[206.883,11.915]],
 [[209.756,10.154],[229.71,10.131],[246.118,10.124],[245.837,11.894]],
 [[212.656,10.002],[212.727,11.917]],
 [[217.509,10.033],[217.523,11.594]],
 [[222.406,10.075],[222.406,11.162]],
 [[227.364,10.056],[227.277,11.538]],
 [[236.097,10.023],[236.099,11.36]],
 [[91.92,43.14],[101.6,43.13],[112.23,43],[125.32,43.13],[127.07,43.04],[162.8,43.09]],
 [[125.91,7.51],[125.84,11.78],[125.81,14.28],[125.32,43.13],[127.07,43.04],[128.22,98.34],[127.93,131.02],[128.63,141.66]],
 [[92.5,9.65],[92.5,132]],
 [[162.62,45.76],[162.62,51.004],[159.236,51.004]],
 [[162.62,59.002],[159.236,58.901]],
 [[136.892,43.11],[136.892,47.431]],
 [[95.822,10.14],[96.91,12.404],[95.127,13.986],[93.326,13.986]]
]
for(let pts of lines)for(let reverse=0;reverse<2;reverse++){
 if(reverse)pts.reverse()
 let p={x:pts[0][0],z:pts[0][1]}
 for(let j=0;j<pts.length-1;j++){
  let [x,z]=pts[j],[X,Z]=pts[j+1]
  let N=Math.ceil(Math.hypot(X-x,Z-z)*16)
  for(let i=0;i<=N;i++){
   let u=x+(X-x)*i/N,v=z+(Z-z)*i/N
   assert(!g.occupied(u,v,.305)&&!g.inside(u,v),'barrier at '+[u,v])
   g.move(p,u-p.x,v-p.z)
   assert(Math.hypot(p.x-u,p.z-v)<1e-5)
   n++
  }
 }
}
// Use the model's five tread heights to check that climbing never clips
// into the next riser. Test the landing, both rails and the glass door.
for(let offset of [-.43,0,.43]){
 let p={x:101.385+offset,z:-9.404}
 let old=g.floor(p)
 for(let i=0;i<300;i++){
  g.move(p,0,-.012)
  let h=g.floor(p)
  assert(h>=old-.02&&h<=old+.021,'rise at '+[old,h,p.z])
  old=h
 }
 assert(p.z>=-12.64&&p.z<-12.35&&Math.abs(old-1.039)<.01,'door '+[p.z,old])
 for(let i=0;i<300;i++)g.move(p,0,.012)
 assert(g.floor(p)<.174&&p.z>-9.404)
}
for(let s of [-1,1]){
 let p={x:101.385,z:-10.879}
 for(let i=0;i<90;i++)g.move(p,s*.019,0)
 assert(Math.abs(p.x-101.385)<.836)
}
console.log(n,'steps on',lines.length,'routes in both directions')
setPrinter(()=>[0,0,1,1])
let b=new Batch(8000)
// Collision volumes are authored separately. Sweep the body through the
// actual triangles too. This catches floating awnings, low beams and walls
// accidentally emitted against the wrong street.
const runs=lines.flatMap(points=>points.slice(1).map(([X,Z],j)=>{
 const [x,z]=points[j],len=Math.hypot(X-x,Z-z)
 return {x,z,X,Z,u:(X-x)/len,v:(Z-z)/len,len}
}))
function verifyMesh(r){
 const [l,t,h,d]=bounds(r[4]),extra=r[0]===66862?7.11:r[0]===59674?6.35:r[0]===900451?13.94:r[0]===1012?6.4:r[0]===59687?8.021:4.78
 const A=b.v
 for(let i=0;i<b.vi;i++){
  const x=A[i*5],z=A[i*5+2]
  assert(x>=l-extra&&z>=t-extra&&x<=h+extra&&z<=d+extra,'out of block '+[r[0],x,z])
 }
 for(let i=0;i<b.ii;i+=3){
  let a=b.i[i]*5,c=b.i[i+1]*5,e=b.i[i+2]*5
  if(Math.min(A[a+1],A[c+1],A[e+1])>2.112||Math.max(A[a+1],A[c+1],A[e+1])<.352)continue
  let x=A[a],z=A[a+2],x2=A[c],z2=A[c+2],x3=A[e],z3=A[e+2]
  const minX=Math.min(x,x2,x3)-.213,maxX=Math.max(x,x2,x3)+.213,minZ=Math.min(z,z2,z3)-.213,maxZ=Math.max(z,z2,z3)+.213
  for(let p of runs){
   if((p.x>maxX&&p.X>maxX)||(p.x<minX&&p.X<minX)||(p.z>maxZ&&p.Z>maxZ)||(p.z<minZ&&p.Z<minZ))continue
   let polygon=[a,c,e].map(k=>[(A[k]-p.x)*p.u+(A[k+2]-p.z)*p.v,(A[k+2]-p.z)*p.u-(A[k]-p.x)*p.v,A[k+1]])
   for(let [j,s,h]of [[2,1,.352],[2,-1,-2.112],[0,1,0],[0,-1,-p.len],[1,1,-.196],[1,-1,-.196]]){
    const clipped=[]
    for(let t=0;t<polygon.length;t++){
     const L=polygon[t],R=polygon[(t+1)%polygon.length],k=s*L[j]-h,K=s*R[j]-h
     if(k>=0)clipped.push(L)
     if((k>0&&K<0)||(k<0&&K>0))clipped.push(L.map((q,a)=>q+(R[a]-q)*k/(k-K)))
    }
    polygon=clipped
    if(!polygon.length)break
   }
   if(polygon.length)assert.fail('Triangle blocks path at '+[r[0],x,z,x2,z2,x3,z3])
  }
 }
}
for(let r of data.b)if([1011,59643,59644,51643,66860,66862,66861,59672,59673,59674,59675,900355,900451,1012,1013,59401,59404,59687,64450,59383,59385,59386,59387,59388,59389,59390].includes(r[0])){
 let counts=[]
 for(let l=0;l<=2;l++){
  b.vi=b.ii=0
  building(b,r,l)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
  verifyMesh(r)
  counts.push(b.ii/3)
 }
 console.log(r[8],r[0],counts)
}
