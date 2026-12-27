import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch,bounds} from '../src/mesh.js'
import {building} from '../src/block.js'
import {setPrinter} from '../src/atlas.js'
import {commerce} from '../src/commerce.js'
import {barrelRoof} from '../src/alma999.js'
import {Walker} from '../src/walker.js'
setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data,null),g=w.nav
let walked=0,tris=0
function clear(x,z,X,Z,r=.286){
 const n=Math.ceil(Math.hypot(X-x,Z-z)/.039)
 for(let i=0;i<=n;i++){
  const u=x+(X-x)*i/n,v=z+(Z-z)*i/n
  assert(!g.inside(u,v)&&!g.occupied(u,v,r),'Door, aisle or walk blocked at '+[u,v])
  assert(Number.isFinite(g.floor({x:u,z:v})))
  walked++
 }
}
// A former residential parcel must not silently regain a porch or a yard.
for(let id of Object.keys(commerce)){
 const record=data.b.find(t=>t[0]===Number(id))
 assert(record&&(record[1]===2||record[1]===3),'Commercial parcel '+id)
 assert(!record[11],'Redundant residential walls at '+id)
 const [xmin,zmin,xmax,zmax]=bounds(record[4])
 for(let l of [0,1,2]){
  const b=new Batch()
  b.unsurveyed=[]
  building(b,record,l)
  assert(!b.unsurveyed.length&&b.ii>90,id)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite),id)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi),id)
  let peak=-1
  for(let i=0;i<b.vi*5;i+=5){
   const x=b.v[i],z=b.v[i+2]
   peak=Math.max(peak,b.v[i+1])
   assert(x>=xmin-9&&x<=xmax+9&&z>=zmin-9&&z<=zmax+9,id+' stray vertex '+[x,z])
  }
  if(Number(id)===64495){
   // The rooftop service panels are omitted in the far mesh.
   assert(Math.abs(peak-(l?12.641:12.245))<.004)
   const coursed=new Set()
   for(let j=0;j<b.vi;j++)if(b.n[j*4+3]===79&&b.v[j*5+3]< -68)coursed.add(b.v[j*5+3])
   assert.deepEqual([...coursed].sort(),[-70,-73])
  }
  if(Number(id)===64486)assert(Math.abs(peak-12.3735)<.005)
  if(Number(id)===51711)assert(peak>8.562&&peak<8.74)
  if(Number(id)===51714)assert(peak>11.429&&peak<11.566)
  if(Number(id)===51634)assert(peak>8.01&&peak<8.57)
  if(Number(id)===51571)assert(peak>4.61&&peak<5.65)
  tris+=b.ii/3
 }
}
for(let z of [770.945,771.673,772.73])clear(-161.471,z,-143.037,z)
for(let x of [-155.911,-155.657,-155.391])clear(x,771.273,x,767.498)
for(let x of [-150.914,-152.13])clear(x,713.269,x,757.515)
clear(-143.023,718.005,-143.023,757.882)
clear(-138.33,709.353,-138.33,717.68)
for(let [x,z]of [[-138,739],[-155.641,764.169],[-145.378,765.748],[-141,770.574],[-134,759.133]])assert(g.inside(x,z))
for(let x of [-156.4,-154.96])assert(g.occupied(x,769.819,.12))
// Exercise the stair with player movement from the paver court. The sweep
// should pass the balustrade but stay outside the glazed front door.
const k=new Walker(w)
Object.assign(k.p,{x:-155.673,z:771.621,a:-Math.PI*.5,b:0,cut:null})
k.follow.enabled=true
const heights=new Set()
for(let i=0;i<168;i++){
 k.stepFrame(1/60,0,1,false,1,false)
 heights.add(g.floor(k.p).toFixed(3))
}
assert(k.p.z>=767.218&&k.p.z<=767.781,'Stair climb '+k.p.z)
assert.equal(heights.size,7)
assert(Math.abs(k.height-1.134)<.003)
// Keep both sidewalks, the 999 entry and the raised split entrance
// of 105 clear. Check the crown at the center and away from the apex.
for(let [x,z,u,v]of [[-162.862,664.33,-162.862,695.45],[-163.106,664.1,-163.106,696],[-161.62,695.27,-128.84,695.27],[-143.024,695.72,-143.024,692.53],[-139.083,695.31,-139.083,692.59],[-152.82,695.51,-152.82,692.493]])clear(x,z,u,v)
for(let [x,z,y]of [[14.5,14.07,7.737],[19,9.21,7.313],[9,6.5,6.63],[26,13.1,7.12]])
 assert(Math.abs(barrelRoof(x,z)-y)<.234,'Vault profile '+[x,z,y,barrelRoof(x,z)])
assert(g.inside(-160.955,680.693))
// 819 Ramona. Follow three lines up the five flared steps, stop at the
// locked entrance, and turn through a full circle under the porch.
clear(92.132,450.731,92.132,489.47)
clear(92.166,462.742,110.94,462.742)
clear(92.145,478.126,107.22,478.126)
for(let z of [467.782,468.263,469.028]){
 clear(92.166,z,96.781,z)
 const walker=new Walker(w)
 Object.assign(walker.p,{x:92.167,z,a:0,b:0,cut:null})
 walker.follow.enabled=true
 walker.follow.reset()
 const rises=new Set()
 for(let i=0;i<176;i++){
  walker.stepFrame(1/60,0,1,false,1,false)
  let y=g.floor(walker.p)
  if(y>.155)rises.add(y.toFixed(3))
 }
 assert.deepEqual([...rises],['0.309','0.467','0.624','0.782','0.939'])
 assert(walker.p.x>96.92&&walker.p.x<97.169)
 assert(Math.abs(walker.height-.9394)<.005)
 for(let i=0;i<180;i++){
  walker.p.a=Math.PI*i/90
  walker.stepFrame(1/60,0,0,false,1,false)
  let c=walker.follow.camera
  assert(!g.inside(c.x,c.z)&&!g.occupied(c.x,c.z,.155))
  assert(Number.isFinite(c.y)&&c.y>g.floor(c)+.18)
 }
}
assert(g.inside(97.616,468.24))
// 260 Homer. Two lines along each sidewalk at full player width, the
// open paved court beside the laundry, behind the benches and service-side.
for(let path of [
 [93.334,433.66,93.334,460.64],
 [94.068,433.7,94.068,454.92],
 [95.3,431.843,114.89,431.843],
 [128.314,431.32,128.314,451.28],
 [129.617,431.43,129.617,451.22],
 [131.431,431.91,131.431,451.246],
 [129.617,437.176,134.281,437.176],
 [162.57,432.13,162.57,465.795],
 [124.831,469.275,124.831,461.39],
 [91.521,431.312,164.272,431.312],
 [93.314,430.892,162.612,430.892],
 [128.711,435.945,144.807,435.945],
 [144.879,435.9,145.089,430.378],
 [162.553,430.489,162.553,459.38],
 [160.632,447.561,160.632,452.991],
 [128.391,442.105,145.916,442.105],
 [124.36,473.612,112.392,473.612],
 [132.018,433.114,134.737,433.108],
 [130.162,441.807,132.019,441.947],
 [157.677,431.38,161.169,435.09],
 [161.169,435.09,162.511,447.329]
])clear(...path)
for(let x of [128.314,129.617,131.431]){
 const p=new Walker(w)
 Object.assign(p.p,{x,z:431.912,a:Math.PI*.5,b:0,cut:null})
 p.follow.enabled=true
 p.follow.reset()
 for(let i=0;i<610;i++)p.stepFrame(1/60,0,1,false,1,false)
 assert(p.p.z>451.296&&p.p.z<451.491&&Math.abs(p.p.x-x)<.03)
 assert(!g.inside(p.follow.camera.x,p.follow.camera.z))
}
for(let [x,z]of [[111,436],[123.585,432.414],[118,469],[135.9,437.11],[149,434],[145.41,440],[153,440],[137.646,437.406]])
 assert(g.inside(x,z),'Missing wall or planter at '+[x,z])
// 200–248 Homer. Walk the storefronts, the loft on Emerson, the two
// service alleys, and both ways past the chairs inside the bakery patio.
for(let path of [
 [7.923,430.342,78.226,430.342,.315],
 [7.423,431.792,7.424,468.334,.351],
 [25.586,429.694,25.586,466.24,.369],
 [26.207,429.693,26.207,466.24,.354],
 [6.905,465.156,46.438,465.156,.365],
 [44.625,463.243,47.206,463.243,.32],
 [47.206,463.243,47.206,465.32,.32],
 [60.829,456.174,60.829,461.509,.337],
 [60.829,461.509,78.927,461.509,.337],
 [78.938,430.118,78.938,463.077,.352]
])clear(...path)
for(let [x,z]of [[23.975,444.471],[24.001,448.181],[32.713,437.137],[15.006,458.916],[47.639,439],[62.844,433.217],[70.39,435]])
 assert(g.inside(x,z))
// 820 Ramona closes the blind end of the service lane behind the
// plating works. Test each side independently and check the new wall.
for(let path of [
 [78.947,462,78.947,479.24,.34],
 [48.043,476.327,78.819,476.327,.332],
 [48.038,478.539,78.895,478.539,.34],
 [48.077,477.44,78.842,477.44,.36],
 [78.839,465.226,77.729,465.226,.32]
])clear(...path)
for(const [x,z] of [[51.552,463.084],[61.241,467.737],[46.744,471.873],[75.865,465.223]])
 assert(g.occupied(x,z,.31)||g.inside(x,z))
const customers=w.life.crowd.static.filter(p=>p.x>23.8&&p.x<24.12&&p.z>442.7&&p.z<448.57)
assert.equal(customers.length,3)
for(let p of customers)assert(Math.abs(p.y-.151)<.001&&g.inside(p.x,p.z))
assert(data.t.some(t=>t[0]===80.314&&t[1]===468.945&&t[8][0]===14))
assert(w.light.lamps.some(([x,z])=>Math.abs(x-83.42155)<.01&&Math.abs(z-474.17496)<.01))
console.log({buildings:Object.keys(commerce).length,walked,tris})
