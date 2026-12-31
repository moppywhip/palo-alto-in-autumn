import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {emersonRoofs} from '../geo/emersonWalk.js'
import {Batch,Frame,edge} from '../src/mesh.js'
import {M,pi} from '../src/palette.js'
import {emersonCottages} from '../src/lincolnNorth.js'
import {lincolnRoofs} from '../geo/lincoln.js'
import {roofProfile,clearance} from '../src/roof.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {surface} from './surface.js'
import {follow,checkSite,checkPaving,checkMesh} from './siteSurvey.js'

const data=JSON.parse(readFileSync('geo/world.json'))
setPrinter(()=>[0,0,1,1])
const {nav:g}=new World(data,null)
const north=67633,south=51617
for(const id of [north,south])assert(!data.b.find(row=>row[0]===id)[11]?.[3],`duplicate path at ${id}`)
const labels=[[north,['934','936']],[south,['938','944']]]
checkSite(data,north,[-42.42,637.67,-8.717,654.8],[4.348,4.454,4.454],22400,labels[0][1])
checkSite(data,south,[-42.42,648.92,-8.861,659.26],[5.155,5.372,5.372],14600,labels[1][1])

// Preserve every crease at the two lean-tos and the garage step.
let sections=0
for(let [key,[walls,[,,verts,faces,profile,edge]]] of Object.entries(emersonRoofs)){
 assert.equal(profile.length*2,walls.length)
 const count=new Map()
 function trace(loop){
  assert.equal(new Set(loop).size,loop.length)
  for(let [i,a] of loop.entries()){
   let b=loop[(i+1)%loop.length]
   const id=[Math.min(a,b),Math.max(a,b)].join('/')
   count.set(id,(count.get(id)??0)+1)
  }
 }
 trace(edge)
 for(let [u,v,...loops] of faces){
  const heights=loops.flat().map(i=>verts[3*i+2]-(u*verts[3*i]+v*verts[3*i+1])/1000)
  assert(Math.max(...heights)-Math.min(...heights)<2.5,'nonplanar pitch at '+key)
  loops.forEach(trace)
  sections++
 }
 for(let [id,n]of count)assert.equal(n,2,'open edge at '+key+' '+id)
}

const cut=g.aprons.find(p=>p[7]===north)
assert(cut&&Math.abs(cut[1]-648.331)<.02&&cut[4]>1.63)
assert(g.height(cut[0],648.331)<.038)
let samples=0
for(let [x,z,X,Z] of [
 [-7.49,635.7,-7.49,661.91],[-4.653,648.33,-36.572,648.33],
 [-7.28,642.487,-11.986,642.487],[-7.28,654.121,-12.066,654.121],
 [-11.765,642.471,-11.765,648.334],[-11.457,654.131,-11.457,648.33],
 [-34.414,644.975,-34.414,651.466],
 [-32.446,647.213,-40.16,647.213],[-32.446,648.823,-40.16,648.823],
 [-28.14,648.08,-28.14,644.548],[-27.233,648.15,-27.233,651.933]
]){
 for(let s of [-.145,0,.145]){
  const dx=x===X?s:0,dz=z===Z?s:0
  const heights=follow(g,[[x+dx,z+dz],[X+dx,Z+dz]],.339,.036)
  if(Math.max(x,X)<-8.87)assert(heights.every(h=>h===.146),'gap in court at '+[x,z,X,Z])
  samples+=heights.length
 }
}
for(let p of [[-9.146,640.703],[-9.15,653.041],[-37.24,647.969],[-12.267,651.5],[-29.48,652.089]]){
 assert(g.occupied(...p,.184)||g.inside(...p),'missing obstacle at '+p)
}

const row=id=>data.b.find(k=>k[0]===id)
const locations=[
 [-10.153,642.478],[-11.701,645.556],[-10.45,654.084],[-11.424,651.55],
 [-9.183,648.342],[-18.573,648.083],[-25.709,647.88],[-28.634,645.884],
 [-27.501,650.981],[-34.647,644.98],[-34.441,651.451],[-38.119,648.774]
]
checkPaving(g,[[building,row(north)],[building,row(south)]],locations.map(p=>[...p,M.HERRINGBONE]))

// Verify the four physically separate fronts, localized to their own
// porches. The closest surface at toe level must be the bottom tread.
let entrances=0
for(let [id,x,z,d] of [
 [north,-15.068,642.45,2.617],[south,-15.023,654.028,2.485],
 [north,-37.371,644.978,2.300],[south,-37.371,651.472,2.395]
]){
 const f=new Frame(null,x,z,-pi/2)
 assert(g.inside(x-.405,z))
 assert(g.inside(x+d-.117,z))
 for(let l of [0,1,2]){
  const b=new Batch()
  b.growth=[]
  building(b,row(id),l)
  const door=surface(b,f,0,1.789,.338)
  assert(door>.123&&door<.221,'missed door '+[id,z,door])
  const toe=surface(b,f,0,.221,d+.21)
  assert(Math.abs(toe-d)<.061,'missed step '+[id,z,toe])
  entrances++
 }
}

// 1027 has a central entry behind the white fence. The next house has
// central steps with a left-hand door in the shade of the arch.
let windows=0,paving=locations.length*3
for(const [id,x,z,door,toe,kind,box,top,budget,words]of [
 [50531,21.432,770.996,0,3.112,M.HERRINGBONE,[8.75,765.68,41.12,778.43],8.049,31700,['1027','1904']],
 [50533,21.224,787.52,-1.728,3.164,M.BRICKWALK,[8.75,777.88,40.98,796.4],8.925,36500,['1035']]
]){
 const draw=emersonCottages[id],r=row(id)
 checkMesh(id,draw,r,box,top,budget,words)
 for(let dz of [-.374,0,.374]){
  const walk=follow(g,[[7.921,z+dz],[x-toe-.482,z+dz]],.339,.041)
  samples+=walk.length
 }
 const pavement=[9.153,10.268,14.275,16.888,x-toe-.411].map(X=>[X,z,kind])
 checkPaving(g,[[draw,r]],pavement)
 paving+=pavement.length*3
 assert(g.inside(x-toe+.23,z))
 const [p,survey]=lincolnRoofs[id]
 for(let l=0;l<=2;l++){
  const b=new Batch(),f=new Frame(null,x,z,pi/2)
  b.growth=[]
  draw(b,r,l)
  const step=surface(b,f,0,.186,toe+.229)
  assert(Math.abs(step-toe)<.018,'misaligned treads at '+id)
  const leaf=surface(b,f,door,2.117,2.4)
  assert(leaf>.139&&leaf<.285,'entry hidden at '+id)
  entrances++
  // A casing that sits too near the front of the side wall can pass
  // through the roof. Compare the packed mesh to each side profile.
  for(const side of [1,5]){
   const e=edge(p,side),dir=side===1?1:-1
   const profile=roofProfile({10:survey},side,e.w)
   let panes=0
   for(let j=0;j<b.vi;j++){
    const u=dir*(b.v[5*j]-e.cx),y=b.v[5*j+1],v=dir*(b.v[5*j+2]-e.cz),m=b.n[j*4+3]
    if(v<0||v>.236||y<4.01||Math.abs(u)>e.w/2)continue
    if(m===M.WINDOW||m===M.BLINDS)panes++
    else if(m!==M.PLANK)continue
    assert(y<clearance(profile,u)-.133,'trim through the roof at '+[id,side,u,y])
   }
   assert(panes>=4)
   windows++
  }
 }
}
for(let z of [770.061,771.932])assert(g.occupied(9.114,z,.128))
console.log({cottages:4,lincolnFronts:2,sections,samples,entrances,windows,paving})
