import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame,Batch,inside} from '../src/mesh.js'
import {building} from '../src/block.js'
import {setPrinter} from '../src/atlas.js'
import {ground} from '../src/land.js'
import {M} from '../src/palette.js'
import {specs} from '../src/motors.js'
import {firstGarden} from '../src/firstGarden.js'
import {cowperCourt} from '../src/cowperCourt.js'
import {firstSite} from '../src/firstPresbyterian.js'
import {Walker} from '../src/walker.js'
import {sharedFaces} from './sharedFaces.js'
setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync('geo/world.json'))
const city=new World(data,null),g=city.nav
const row=id=>data.b.find(x=>x[0]===id)
const snapshot=()=>[data.t.length,data.s.length,data.surveyedAprons.length,data.features.bench.length]
const before=snapshot()
firstSite(data)
cowperCourt(data)
assert.deepEqual(snapshot(),before)
assert.equal(g.aprons.filter(x=>x[7]===51065).length,3)
assert.equal(row(50998)[4].length,16)
assert.equal(row(50999)[4].length,44)
assert(data.t.some(([x,z,k])=>x===445.196&&z===950.153&&k===7))

// Cowper and Lincoln entrances, the two internal crossings, the
// covered passage, corner benches, drive aisles, then all three sidewalks.
const lines=[
 [[504.363,871.041],[493.734,870.712]],
 [[497.697,851.614],[497.745,862.011],[493.929,866.978],[493.707,869.003]],
 [[504.11,896.617],[497.26,896.64],[496.962,895.737]],
 [[504.479,914.618],[497.831,914.691],[494.108,916.274],[487.469,916.759]],
 [[487.758,924.417],[487.893,912.461],[487.739,897.719],[487.56,885.773],[487.496,880.896]],
 [[487.524,906.484],[462.641,906.494],[462.623,924.707]],
 [[488.29,916.854],[484.492,917.223]],
 [[473.331,899.658],[473.389,911.318],[473.035,914.3],[462.401,914.31]],
 [[500.25,875],[494.56,879.041],[494.491,883.421]],
 [[496.152,877.831],[493.539,881.873],[490.611,883.922],[490.611,884.12]],
 [[484.201,882.455],[487.445,882.465],[490.924,882.24],[492.82,881.73]],
 [[473.199,916.336],[472.083,924.013],[467.943,924.344],[462.637,924.339]],
 [[481.351,851.491],[481.298,857.406],[483.123,861.278],[487.572,860.689]],
 [[445.45,861.852],[455.732,861.862],[458.282,864.146],[460.158,864.25]],
 [[459.137,877.485],[463.132,877.642],[463.14,883.694],[473.792,883.768]],
 [[435.51,980],[435.51,934.104]],
 [[435.51,934.104],[443.794,931.368]],
 [[443.794,931.368],[444.555,914.218]],
 [[444.555,914.218],[437.603,913.921]],
 [[437.603,913.921],[437.766,846.28]],
 [[435.51,957.58],[508.823,957.632]],
 [[461.699,963.093],[461.699,952.991]],
 [[427.729,975.945],[503.161,975.945]],
 [[504.246,973.12],[504.246,854.754]],
 [[437.245,851.352],[501.399,851.359]]
]
let samples=0,metres=0
for(const p of lines){
 for(let i=1;i<p.length;i++){
  let [x,z]=p[i-1],[X,Z]=p[i]
  const len=Math.hypot(X-x,Z-z),n=Math.ceil(len/.03)
  metres+=len
  for(let j=0;j<=n;j++){
   const u=x+(X-x)*j/n,v=z+(Z-z)*j/n
   assert(!g.inside(u,v)&&!g.occupied(u,v,.32),'obstruction '+[u,v])
   samples++
  }
 }
}
for(let [x,z]of [[470,872],[468.36,861.561],[488.471,878.292],[492.359,909.01],
 [453.982,910.091],[477.338,916.425],[466.13,902.522],[488.398,930.147],
 [474.654,928.419],[432.412,918.163],[461.917,947.151]])assert(g.inside(x,z),[x,z]+' missing wall')
for(let [x,z]of [[487.638,917.264],[487.675,899.013],[495,883.308],[472.711,906.118],[464.409,914.062]]){
 assert.equal(g.skin(x,z),3,[x,z]+' missing paving')
 assert(!g.occupied(x,z,.29)&&!g.inside(x,z))
}
const seats=[...new Set([...city.benches.values()].flat())].filter(s=>s.site==='cowper1140')
assert.equal(seats.length,4)
const p=new Walker(city)
for(const s of seats)for(let d of [.755,.807,.93,1.089,1.224,1.378]){
 const x=s.x+s.u*d,z=s.z+s.v*d
 assert(!g.inside(x,z)&&!g.occupied(x,z,.281))
 p.go({x,z,a:s.center+Math.PI,b:-.07})
 assert.equal(p.bench,s)
 assert(p.sit())
 p.stepFrame(.015,0,0)
 assert(p.seat.x===s.x&&p.seat.z===s.z&&p.seat.site===s.site)
 p.sit()
 p.stepFrame(.015,0,0)
 assert(!p.seat&&Math.hypot(p.p.x-x,p.p.z-z)<.001)
}

const cars=city.lotCars.filter(([x,z])=>x>428.99&&x<503.231&&z>852&&z<975)
assert.equal(cars.length,17)
for(let [x,z,a,k]of cars){
 const [w,d]=specs[k],f=new Frame(null,x,z,a)
 for(let i of [-1,1])for(let j of [-1,1]){
  let [u,,v]=f.p(i*w*.5,0,j*d*.5)
  assert(![50999,50998,51065].some(id=>inside(u,v,row(id)[4])),'parking '+[x,z,u,v])
 }
}

const b=new Batch(512)
let triangles=0
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 for(let [id,lo,hi]of [[50998,4.298,4.498],[50999,12.76,12.994],[51065,14,14.28]]){
  let start=b.vi
  building(b,row(id),l)
  let top=0,ridge=0,glass=0
  for(let i=start;i<b.vi;i++){
   top=Math.max(top,b.v[5*i+1])
   if(b.n[4*i+3]===M.ROOF)ridge=Math.max(ridge,b.v[5*i+1])
   assert(Math.hypot(b.n[4*i],b.n[4*i+1],b.n[4*i+2])>20)
   if([M.GLASS,M.WINDOW].includes(b.n[4*i+3]))glass++
  }
  assert(top>=lo&&top<hi,'height '+[id,l,top])
  if(id===50999)assert(ridge>10.945&&ridge<11.147,'ridge below two chimney caps')
  assert(glass>6)
 }
 firstGarden(b,null,l)
 assert(b.v.subarray(0,5*b.vi).every(Number.isFinite))
 assert.deepEqual(sharedFaces(b).slice(0,5),[])
 triangles+=b.ii/3
}
b.vi=b.ii=0
for(let p of data.s)if(p[0]===3&&p[1][0]>428&&p[1][0]<504&&p[1][1]>850&&p[1][1]<974)ground(b,p)
assert(b.ii>140)
assert.deepEqual(sharedFaces(b,{same:true}).slice(0,3),[])
console.log({samples,metres,triangles,seats:seats.length,cars:cars.length})
