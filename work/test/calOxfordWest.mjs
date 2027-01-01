// Follow the west El Camino curb around Oxford, including the
// narrowest points by the two street trees and the service door.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {M} from '../src/palette.js'
import {localSites} from '../src/localSites.js'
import {checkCell} from '../src/verify.js'
import {checkSiteFaces} from './planeFaces.js'
import {calOxfordWest} from '../src/calOxfordWest.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {front,ledge} from '../src/calOxfordWestPlan.js'
import {oxfordRamps} from '../src/calCaminoPaint.js'
import {setPrinter} from '../src/atlas.js'
import {Batch} from '../src/mesh.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const w=new World(data),g=w.nav,f=ash(null)
// The structural glass pass is separate from baked window material.
const glass=78
const rows=[59447,59448,44439]
const art=new Set(),totals=[0,0,0]
const triangles=checkSiteFaces(calOxfordWest,data,localSites,(id,b,l)=>{
 const r=data.b.find(t=>t[0]===id)
 checkCell({k:id,x:r[4][0],z:r[4][1],extra:0},b)
 totals[l]+=b.ii/3
 const materials=new Set()
 for(let i=0;i<b.vi;i++)materials.add(b.n[i*4+3])
 if(rows.includes(id)){
  if(l)assert(materials.has(M.SIGN),'Missing sign at '+[id,l])
  for(let m of [glass,M.FABRIC,M.METAL])
   assert(materials.has(m),'Missing material '+[id,l,m])
 }
})
setPrinter((key,width,height)=>{
 assert(width>0&&height>0)
 art.add(key.split('/')[0])
 return [0,0,1,1]
})
for(let id of rows)localSites[id].draw(new Batch(),data.b.find(t=>t[0]===id),2)
for(let name of ['2098 Premier window card','JALILI RUG GALLERY','RUGS','2080 Sleepworld','2080 Finance window'])
 assert(art.has(name),'Missing lettering '+name)
const ramp=f.sub(...oxfordRamps[0][0])
let steps=0
const at=(x,z)=>atAsh(x,z).map(c=>Number(c.toFixed(3)))
function walk(...route){
 for(let dir of [route,route.slice().reverse()]){
  const p={x:dir[0].x,z:dir[0].z}
  g.stream.spawn(p,false)
  for(let j=1;j<dir.length;j++){
   const {x,z}=dir[j-1],dx=dir[j].x-x,dz=dir[j].z-z
   const n=Math.ceil(Math.hypot(dx,dz)/.053)
   for(let k=1;k<=n;k++){
    g.move(p,dx/n,dz/n)
    assert(Math.hypot(p.x-x-k*dx/n,p.z-z-k*dz/n)<.015,'Blocked at '+at(p.x,p.z))
    const h=g.floor(p),onRamp=Math.hypot(p.x-ramp.x,p.z-ramp.z)<2.31
    assert(h>(onRamp?.017:.132)&&h<.159,'Broken pavement at '+[at(p.x,p.z),h])
    assert(!g.inside(p.x,p.z),'Enters a wall at '+at(p.x,p.z))
    steps++
   }
  }
 }
}
for(let i=0;i<rows.length;i++){
 const r=front(f,i),x=[0,.521,2.251][i],d=[.89,.373,.518][i]
 const threshold=r.sub(x,.021)
 assert.equal(g.floor(threshold),ledge)
 walk(r.sub(x,1.12),r.sub(x,.37-d))
 const glass=r.sub(x,-d-.14),recess=r.sub(x,-d+.211)
 assert(g.inside(glass.x,glass.z)&&!g.inside(recess.x,recess.z),'Wrong recess at '+rows[i])
}
const wall=front(f,0)
for(let d of [.682,1.018,1.274]){
 const from=wall.sub(-7.554,d),to=wall.sub(41.15,d)
 walk(from,to)
}
const turning=wall.sub(-7.661,1.037)
for(let z of [-316.398,-316.773,-317.091]){
 walk(f.sub(-208.64,z-.179),f.sub(-159.853,z),f.sub(-155.173,-317.06),
   f.sub(-153.168,-317.877),turning)
}
for(let [x,z]of [[-192.58,-315.58],[-163.56,-315.59],[-159.217,-315.485],[-146.729,-336.176],
 [-144.806,-344.091],[-140.11,-362.498]]){
 const p=f.sub(x,z)
 assert(g.occupied(p.x,p.z,.124),'Missing obstacle at '+[x,z])
}
// Each car stays on the north curb of Oxford. Keep both axles on
// the carriageway and retain the clear walking strip behind them.
const cars=[]
localSites[65918].extra({lotCars:cars})
assert.equal(cars.length,6)
for(let [x,z,a,k,color,y]of cars){
 const car=new Frame(null,x,z,a),[length,width,,axle]=specs[k]
 assert(w.lotCars.some(([u,v])=>u===x&&v===z))
 for(let s of [-1,1])for(let t of [-1,1]){
  const p=car.sub(.5*s*axle,.443*t*width)
  assert(g.skin(p.x,p.z)===1&&Math.abs(g.height(p.x,p.z)+.003-y)<.005,'Raised wheel at '+at(p.x,p.z))
 }
 const nose=car.sub(length*.5+.335,0)
 assert(g.inside(x,z)&&!g.inside(nose.x,nose.z),'Collision bounds at '+at(x,z))
}
console.log({steps,triangles,totals,cars:cars.length,art:art.size})
