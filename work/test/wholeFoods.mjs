// Validate both entrances to the parking loop, the through aisle, the
// pedestrian connection and the store against the same world used to render.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch,Frame,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import {specs} from '../src/motors.js'
import {wholeCars,wholeShelter,lotBays,picnicGuests} from '../src/wholeFoodsLot.js'
import {Paths} from '../src/walk.js'
import {places} from '../src/places.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {location} from '../src/sidewalk.js'
import {fixtures} from '../src/wholeFoodsLayout.js'
import {wholeFoods} from '../src/wholeFoodsShell.js'
import {wholeStock,wholeGuests} from '../src/wholeFoodsStock.js'
import {prepareWhole,wholeGrid,wholeLevel,wholeFaces,storeEdge,homerEntrance,emersonEntrance} from '../src/wholeFoodsPlan.js'
import {crossX} from '../src/wholeFoodsStreet.js'
const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav
const {sin,cos,abs,hypot,ceil}=Math
const count=[data.t.length,data.diagonal.length,data.s.length]
prepareWhole(data)
assert.deepEqual([data.t.length,data.diagonal.length,data.s.length],count)
const clear=(x,z,r=.313)=>!g.occupied(x,z,r)&&!g.inside(x,z)
let samples=0
function walk(points,r=.313){
 for(let j=2;j<points.length;j+=2){
  const x=points[j-2],z=points[j-1],u=points[j]-x,v=points[j+1]-z,n=ceil(hypot(u,v)/.054)
  for(let k=0;k<=n;k++){
   const X=x+u*k/n,Z=z+v*k/n
   assert(clear(X,Z,r),'route blocked '+[X,Z])
   samples++
  }
 }
}
const cars=wholeCars()
assert.equal(cars.length,53)
assert.equal(lotBays.filter(b=>b.type==='pickup').length,2)
assert.equal(lotBays.filter(b=>b.type==='accessible').length,3)
for(let [x,z,a,k,c,h]of cars){
 const q=new Frame(null,x,z,a),[w,d]=specs[k]
 const near=g.footprints.filter(p=>abs(p[0]-x)<9&&abs(p[1]-z)<9)
 assert.equal(world.life.list.filter(v=>v[0]===x&&v[1]===z).length,1,'duplicate car '+[x,z])
 assert.equal(g.skin(x,z),6)
 assert(abs(g.height(x,z)+.003-h)<.002)
 assert.equal(near.filter(p=>inside(x,z,p)).length,1)
 for(let i=-5;i<=5;i++)for(let j=-2;j<=2;j++){
  const [X,,Z]=q.p((w/2+.036)*i/5,0,(d/2+.066)*j/2)
  assert.equal(g.skin(X,Z),6,'tire outside lot '+[X,Z])
  assert(!near.some(p=>!inside(x,z,p)&&inside(X,Z,p)),'overlap at '+[X,Z])
 }
}
walk([-36.512,443,-35.349,431.38,crossX,431.38,crossX,416.28])
walk([-78.894,469.23,-55,469.284,-36.301,469.388,-34.479,482,-34.03,512.47,-27.367,512.55,-20.231,516.501,-4.326,516.237])
walk([-53.568,427.166,-53.532,465.722,-51.471,469.306,-36.74,469.319,-36.71,427.717])
assert.equal(data.surveyedAprons.filter(t=>t[7]===51709).length,4)
assert(data.diagonal.some(([x,z])=>abs(x-crossX)<.013&&abs(z-417.48)<.013))
assert(data.diagonal.some(([x,z])=>abs(x-crossX)<.013&&abs(z-428.38)<.013))
assert(world.life.crowd.ways.filter(t=>t.tag==='market').length>=4)
let diners=0
picnicGuests((q,x,z,a,m)=>{assert.equal(m,5);diners++})
assert.equal(diners,3)
const outside=samples
// Sweep the center and shoulders of each door. Room assignment, walking
// height and the city barriers must agree all the way through both leaves.
const room=rooms.findIndex(r=>r.name==='Whole Foods Market')
assert(room>=0)
for(let {anchor,door} of wholeFaces){
 const f=new Frame(null,...anchor).sub(door,0)
 for(let d of [-.581,0,.581])for(let u=-2.713;u<2.713;u+=.042){
  const [x,,z]=f.p(d,0,u)
  assert(clear(x,z),'door blocked at '+[x,z])
  if(u<0){
   assert.equal(roomAt(x,z),room)
   assert.equal(g.floor({x,z}),wholeLevel)
  }else assert.equal(roomAt(x,z),-1)
 }
}
walk([crossX,416.28,homerEntrance,415.419,homerEntrance,360.208])
walk([-6.549,emersonEntrance,-36.813,emersonEntrance])
// Explicit lanes through both rows of groceries, produce and kitchen,
// the cashier chutes and the center of the self-service bank.
for(let x of [-24.958,-19.674,-17.358,-14.354,-11.252])walk([x,362.237,x,384.159])
walk([-22.29,362,-22.005,363,-22.011,364.32,-22.27,366,-22.27,384.235])
for(let x of [-26.423,-24.21,-21.949,-19.634,-17.387,-15.219,-12.932])walk([x,403.417,x,407.519])
walk([-37.461,374.164,-37.457,386.271,-33.056,388.381,-33.116,402.827])
for(let f of fixtures)assert(g.inside(f.x,f.z),'unblocked display '+JSON.stringify(f))
const dims=fixtures.map(({kind,x,z,a,w,d})=>{
 const c=abs(cos(a)),s=abs(sin(a))
 return [kind,x,z,(c*w+s*d)/2,(s*w+c*d)/2]
})
for(let i=0;i<dims.length;i++){
 let [kind,x,z,u,v]=dims[i]
 for(let j=0;j<i;j++){
  let [other,X,Z,U,V]=dims[j]
  assert(abs(x-X)>=u+U||abs(z-Z)>=v+V,'overlapping '+kind+' and '+other+' at '+[x,z])
 }
}
const patrons=[]
wholeGuests((q,x,z,a,mode,k,h)=>{
 const f=q.sub(x,z,a)
 if(roomAt(f.x,f.z)!==room)return
 assert(h>.84&&h<1.168&&k>=20&&k<64)
 if(mode<4)assert(clear(f.x,f.z,.298),'person in fixture '+[f.x,f.z])
 else assert(fixtures.some(o=>o.kind===(mode===4?'stool':'chair')&&hypot(o.x-f.x,o.z-f.z)<.044))
 for(let other of patrons)assert(hypot(other.x-f.x,other.z-f.z)>.743)
 patrons.push(f)
})
assert(patrons.length>=70)
let moving=0
for(let {path,walkers,tag} of world.life.crowd.ways){
 if(tag!=='wholeFoods')continue
 moving+=walkers.length
 for(let t=0;t<=path.len;t+=.125)for(let d of [-.776,0,.776]){
  let [x,y,z]=location(path,t,d)
  assert(roomAt(x,z)===room&&clear(x,z,.277),'walking track '+[x,z])
  assert(abs(y-wholeLevel)<.0001)
  for(let f of patrons)assert(hypot(f.x-x,f.z-z)>.591,'walkers overlap '+[x,z,f.x,f.z])
 }
}
assert(moving>=9)
// The route planner builds one reverse tree from the Homer threshold.
// Audit every grid point with 33.1 cm of walking clearance, then generate
// guided walks from a spaced sample to check each smoothed segment.
const paths=new Paths(g),[X,Z,W,H]=wholeGrid
assert(paths.fromStore([homerEntrance,360.164],room))
let cells=0,routes=0
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 const x=X+roomStep*i,z=Z+roomStep*j
 if(roomAt(x,z)!==room||!clear(x,z,.331))continue
 cells++
 assert(paths.exits[room][j*W+i],'stranded room cell '+[x,z])
 if((i+2*j)%67)continue
 const route=paths.fromStore([x,z],room)
 assert(route&&roomAt(...route.at(-1))===-1,'no route from '+[x,z])
 for(let n=1;n<route.length;n++)assert(paths.clear(route[n-1],route[n],.277),'unsafe guided walk from '+[x,z])
 routes++
}
assert(cells>48000&&routes>650)
for(let [id,lo,hi] of [['theatre',392,800],['paly',770,1550]]){
 let walk=paths.build({x:-24.123,z:373.662},places.find(p=>p.id===id))
 assert(walk&&walk.total>lo&&walk.total<hi,'route from the groceries to '+id)
}
const labels=new Set()
setPrinter((id,w,h)=>{assert(w>0&&h>0);labels.add(id);return [0,0,1,1]})
const b=new Batch()
function checkGlass(){
 const pair=[[14336,homerEntrance,storeEdge.south],[18432,storeEdge.east,emersonEntrance]]
 for(let [tag,x,z] of pair){
  const count=[0,0],glass=[0,0]
  for(let i=0;i<b.vi;i++){
   const u=b.v[i*5+3],v=b.v[i*5+4]
   if(abs(v-(tag+z))>.002)continue
   assert(abs(abs(u)-(tag+x))<.002)
   const s=tag===14336?b.v[i*5]-x:b.v[i*5+2]-z
   assert(s*Math.sign(u)>=-.001,'door must open outward')
   const k=u>0?1:0
   count[k]++
   if(b.n[i*4+3]===78)glass[k]++
  }
  assert(count[0]>120&&count[1]===count[0]&&glass[0]>0&&glass[0]===glass[1],'missing glass or moving door '+tag)
 }
}
const emit=(x,z,make,p)=>{
 for(let l=0;l<3;l++){
  b.vi=b.ii=0
  make(b,p,l)
  checkCell({x,z,extra:0,k:make.name},b)
  if(make===wholeFoods)checkGlass()
  assert.equal(b.ii%3,0)
  for(let i=0;i<b.ii;i++)assert(b.i[i]<b.vi)
 }
}
emit(-31,437,wholeShelter,null)
emit(-25.121,383.387,wholeFoods,null)
wholeStock({light:{add(){}}},emit)
const countLabels=prefix=>[...labels].filter(t=>t.startsWith('whole.'+prefix+'.')).length
assert(countLabels('wrapper')>=155)
assert.equal(countLabels('buffet'),28)
assert.equal(countLabels('bin'),8)
assert(countLabels('butcher')>=6)
assert(labels.size>500)
console.log({wholeFoodsParking:cars.length,lotBays:lotBays.length,picnicTables:2,walkChecks:samples,
 indoorWalkChecks:samples-outside,fixtures:fixtures.length,labels:labels.size,patrons:patrons.length,moving,cells,routes})
