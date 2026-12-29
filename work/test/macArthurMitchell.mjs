// Public walks from the depot and rear parking through to the existing
// Quarry path. The former Red Cross office is a closed exterior model.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Frame,Batch} from '../src/mesh.js'
import {inset} from '../src/macArthurPaving.js'
import {setPrinter} from '../src/atlas.js'
import {M} from '../src/palette.js'
import {Walker} from '../src/walker.js'
import {Paths} from '../src/walk.js'
import {places} from '../src/places.js'
import {checkCell} from '../src/verify.js'
import {specs} from '../src/motors.js'
import {mitchellHouse,mitchellFront,officeMitchell} from '../src/macArthurMitchell.js'
import {mitchellSurvey,northBays,northCars} from '../src/macArthurMitchellLane.js'
import {soccerPath} from '../src/caminoGreenway.js'
import {parkTrail,parkPaving,parkGate} from '../src/macArthurParkTrail.js'
const {abs,ceil,hypot,atan2,PI,round}=Math
const read=()=>JSON.parse(readFileSync('geo/world.json'))
const d=read(),w=new World(d,null),g=w.nav
const rec=d.b.find(r=>r[0]===51476)
assert(rec)
const before=[d.t.length,d.s.length,d.lots.length]
mitchellSurvey(d)
assert.deepEqual([d.t.length,d.s.length,d.lots.length],before)
const clear=(x,z,r=.337)=>!g.inside(x,z)&&!g.occupied(x,z,r)
const ground=([x,y,z])=>[x,z]
const entry=mitchellFront(null)
const center=mitchellHouse(null)
const at=z=>ground(entry.p(0,0,z))
assert(g.inside(center.x,center.z))
assert(g.inside(-312.644,-174.004))
assert(!g.inside(-315.179,-152.184))
for(let i=-15;i<=15;i++){
 assert(g.inside(...ground(entry.p(i,0,-.521))))
 assert.equal(g.here(entry),'Mitchell Lane')
}
assert.equal(northBays.length,13)
assert.equal(northBays.filter(s=>s[5]).length,1)
assert.equal(northCars.length,4)
for(let [x,z,a,k]of northCars){
 const f=new Frame(null,x,z,a)
 assert(g.inside(x,z))
 assert(w.lotCars.some(([u,v])=>x===u&&z===v))
 for(let i of [-1,1])for(let j of [-1,1]){
  const [X,,Z]=f.p(i*specs[k][0]*.5,0,j*specs[k][1]*.5)
  assert.equal(g.skin(X,Z),6,'wheel at '+[X,Z])
 }
}
for(let [x,z]of d.t)if(x< -269&&x> -326&&z< -134&&z> -326){
 assert(![2,5,6].includes(g.skin(x,z)),'tree on paved route '+[x,z])
}
function checkOutlines(){
 const sample=read()
 const start=sample.s.length-1
 mitchellSurvey(sample)
 // The public El Camino edge now owns the complete park trail.
 sample.s.push([5,parkPaving.flat()])
 let checks=0
 function turn(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
 for(const [,p]of sample.s.slice(start)){
  const r=[]
  for(let i=0;i<p.length;i+=2)r.push([p[i],p[i+1]])
  const n=r.length
  for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){
   const a=r[i],b=r[i+1],u=r[j],v=r[(j+1)%n]
   if(i===0&&j===n-1)continue
   assert(turn(a,b,u)*turn(a,b,v)>=0||turn(u,v,a)*turn(u,v,b)>=0,'crossed outline '+[i,j,...a,...b,...u,...v])
   checks++
  }
 }
 assert(checks>4999)
 return checks
}
const outlines=checkOutlines()
let samples=0
function walk(line,r=.333){
 let y
 for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[X,Z]=line[i],n=ceil(hypot(X-x,Z-z)/.04)
  for(let j=0;j<=n;j++){
   const a=x+(X-x)*j/n,b=z+(Z-z)*j/n
   assert(clear(a,b,r),'obstructed at '+[a,b])
   assert([2,5,6].includes(g.skin(a,b)),'lost hardscape at '+[a,b])
   const h=g.floor({x:a,z:b})
   if(y!=null)assert(abs(h-y)<.038,'high step at '+[a,b])
   samples++;y=h
  }
 }
}
// The parks driveway is across the bike trail. Keep both lanes clear
// of light standards as well as preserving the marked crosswalk itself.
for(let z of [-431.1,-428.86,-424.214])
 for(let x=-319.4;x< -300;x+=.126)assert(clear(x,z,.926),'blocked drive at '+[x,z])
const front=[[-277.49,-108.817],[-277.49,-134.037],[-277.764,-156.266],at(2.283),at(.711)]
const main=[[-273.272,-130.13],[-273.206,-172.77],[-273.464,-194.45],...parkTrail,...soccerPath]
const terminal=[[-251.62,-210.863],[-257.066,-210.962],[-269.52,-212.391],[-274.523,-212.326]]
const lot=[[-273.62,-179.056],[-284.039,-179.293],[-289.088,-182.315],[-291.55,-186.431],[-304.13,-188.245]]
const branch=[[-307.008,-234.085],[-311.713,-231.699],[-314.105,-228.438],[-315.051,-220.487],[-315.006,-204.001],[-314.614,-199.151]]
for(let p of [front,main,terminal,lot,branch,parkGate])walk(p)
for(let s of [-1,1])walk(inset(parkTrail.concat(soccerPath),.571*s))
const routes=new Paths(g)
let guides=0
for(let [x,z]of [front.at(-1),main[3],parkTrail[16],parkTrail.at(-1),soccerPath.at(-1),lot.at(-1)]){
 for(let pin of ['paly','whole','creek','theatre']){
  const guide=routes.build({x,z},places.find(p=>p.id===pin))
  assert(guide&&guide.total>118&&guide.total<1928,'guide at '+[pin,x,z])
  guides++
 }
}
setPrinter(()=>[0,0,1,1])
const vertices=[]
for(let l of [0,1,2]){
 const b=new Batch()
 officeMitchell(b,rec,l)
 checkCell({x:center.x,z:center.z,extra:0},b)
 vertices.push(b.vi)
 for(let i=0;i<b.vi;i++){
  const [x,y,z]=b.v.subarray(5*i,5*i+3)
  assert(x> -315&&x< -277.51&&z> -176.604&&z< -138.615&&y> -.314&&y<5.8)
  if(y< -.011)assert([M.SHRUB,M.MOSS,M.WEED].includes(b.n[i*4+3]))
 }
 for(const cell of w.blocks.values())if(cell.x< -245&&cell.x> -359&&cell.z> -354&&cell.z< -112)checkCell(cell,w.emit(cell,l))
}
assert(vertices[2]>vertices[1]&&vertices[1]>vertices[0])
console.log({samples,guides,vertices,outlines})
const player=new Walker(w),follow=player.follow,p=player.p,dt=1/60
follow.enabled=true
let frames=0,visible=0
function step(go){
 player.stepFrame(dt,0,go,false,1,false)
 const c=follow.camera
 assert(follow.active&&[c.x,c.y,c.z,c.a,c.b].every(Number.isFinite))
 for(let i=1;i<=13;i++){
  const x=p.x+(c.x-p.x)*i/13,z=p.z+(c.z-p.z)*i/13
  assert(!g.occupied(x,z,.112),'camera intersects '+[x,z])
 }
 frames++
 if(follow.visibility>.95)visible++
}
for(let line of [front,main,terminal,lot]){
 for(let path of [line,[...line].reverse()]){
  player.go({x:path[0][0],z:path[0][1],a:0,b:-.012})
  for(let [x,z]of path.slice(1)){
   p.a=atan2(z-p.z,x-p.x)
   const n=round(hypot(x-p.x,z-p.z)/(2.156*dt))
   for(let j=0;j<n+12;j++)step(j<n?1:0)
   assert(hypot(p.x-x,p.z-z)<.242,'missed '+[x,z,p.x,p.z])
  }
 }
}
assert(frames>10400&&visible>frames*.91)
console.log({frames,visible})
