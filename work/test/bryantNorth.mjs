import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {bryantRoofs} from '../geo/bryantRoofs.js'
import {house} from '../src/house.js'
import {entry,finishes} from '../src/houseform.js'
import {setPrinter} from '../src/atlas.js'
import {M} from '../src/palette.js'
import {studioCar} from '../src/bryant215.js'

setPrinter(()=>[0,0,1,1])
const d=JSON.parse(readFileSync('geo/world.json'))
const w=new World(d,null),g=w.nav
const tests=[
 [57476,-1.863,.869], [57674,2.705,.559], [57518,-1.836,.782], [57520,-.667,1.283], [57509,1.008,.359],
 [57508,-5.348,.511],[57512,-3.126,.332],[57525,-2.019,.353]
]
let steps=0,windows=0
for(const [id,x,y]of tests){
 const row=d.b.find(a=>a[0]===id)
 const {f,d:run,depth,dx,top}=entry(null,row,finishes(row))
 assert.equal(dx,x)
 assert.equal(top,y)
 const [width,p]=row[11][3]
 // Test across the entrance as well as at the centre of the gate.
 for(let k=2;k<p.length;k+=2){
  const X=p[k]-p[k-2],Z=p[k+1]-p[k-1],n=Math.ceil(Math.hypot(X,Z)/.08)
  for(let j=0;j<=n;j++)for(let u of [-.238,0,.238]){
   const v=p[k-1]+Z*j/n
   if(v<run+.468)continue
   let [a,,b]=f.p(p[k-2]+X*j/n+u,0,v)
   assert(!g.occupied(a,b,.263)&&!g.inside(a,b),JSON.stringify([id,u,v,a,b]))
   steps++
  }
 }
 if(bryantRoofs[id]){
  const [angle,outline,model]=bryantRoofs[id]
  assert(Math.abs(angle-f.a)<.00001)
  assert(Math.hypot(model[0]-f.x,model[1]-f.z)<.008)
  assert.equal(outline.length,model[4].length*2)
  for(const [A,B,...loops]of model[3])for(const loop of loops){
   assert(loop.length>=3&&loop.every(i=>i>=0&&i*3<model[2].length))
  }
 }
 for(let level of [2,1,0]){
  const b=w.batch
  b.vi=b.ii=0
  house(b,row,level)
  assert(b.vi>30&&b.ii>120)
  let glazing=0
  for(let i=0;i<b.vi;i++){
   const X=b.v[5*i]-f.x,Z=b.v[5*i+2]-f.z,Y=b.v[5*i+1]
   const u=f.u*X+f.v*Z,v=f.u*Z-f.v*X
   if(![M.GLASS,M.WINDOW,M.BLINDS].includes(b.n[4*i+3]))continue
   // No mirrored end windows hanging in the air ahead of the front wall.
   if(id===57509)assert(v<.22&&v> -17.537,JSON.stringify([u,v,Y]))
   if(Y>.894&&v> -3.03)glazing++
  }
  assert(glazing>=8)
  windows+=glazing
 }
}
assert.equal(g.aprons.filter(a=>a[7]===57509).length,2)
const garage=g.aprons.find(a=>a[7]===57525)
assert(garage&&Math.abs(garage[1]+373.232)<.05&&garage[4]-garage[6]>2.18)
assert.equal(g.aprons.filter(a=>a[7]===57512).length,0)
assert(d.t.some(p=>p[0]===176.9&&p[1]===-397.3&&p[6]===1))
assert(w.lotCars.some(car=>car[0]===studioCar[0]&&car[1]===studioCar[1]))
assert(g.occupied(studioCar[0],studioCar[1],.225)||g.inside(studioCar[0],studioCar[1]))
console.log({homes:tests.length,steps,glassVertices:windows})
