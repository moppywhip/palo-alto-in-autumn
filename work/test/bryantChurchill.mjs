// Compare the fitted houses and trees with the walk down Bryant from
// Churchill. Check the emitted triangles, not just the frontage plan.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch} from '../src/mesh.js'
import {building} from '../src/block.js'
import {World} from '../src/world.js'
import {facing} from '../src/porchFrame.js'
import {checkMesh,checkPaving,follow} from './siteSurvey.js'
import {M} from '../src/palette.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data),g=world.nav
const homes=new Map(data.b.map(b=>[b[0],b]))
function site(id,box,height,budget,labels=[]){
 const row=homes.get(id)
 const f=facing(null,row)
 checkMesh(id,building,row,box,height,budget,labels)
 const place=(x,z)=>{const [a,,b]=f.p(x,0,z);return [a,b]}
 const paving=checks=>checkPaving(g,[[building,row]],
  checks.map(([x,z,m,e])=>[...place(x,z),m,e]),y=>y+.218)
 const walk=(points,limit=.168)=>follow(g,points.map(p=>place(...p)),.337,limit)
 return {place,paving,walk}
}

const palms=data.t.filter(([x,z,k])=>x>163&&x<166&&z>1444&&z<1460&&k===7)
assert.equal(palms.length,3)
for(const [x,z] of palms)assert(g.occupied(x,z,.3))
for(const x of [162.38,162.78,163.21]){
 const y=follow(g,[[x,1419],[x,1462]])
 assert(y.every(h=>h===.139),'broken sidewalk at '+x)
}

{
 const {walk,paving,place}=site(50946,[130,1434,167,1461],[7.152,7.26,7.26],17800)
 const cuts=g.aprons.filter(c=>[50945,50946].includes(c[7])&&c[0]>163)
 assert.equal(cuts.length,2)
 const [[x,z,,,w],[X,Z,,,W]]=cuts
 assert(Math.hypot(x-X,z-Z)>w+W+.32,'garage shares a cut with the house next door')
 const head=g.aprons.find(c=>c[7]===50946)
 assert(Math.abs(head[0]-165.284)<.05&&Math.abs(head[1]-1440.859)<.05)
 assert(g.occupied(...place(1.913,9.79),.25),'cart on the road')
 for(const points of [[[3.04,1.08],[5,5.69]],[[5.9,1.14],[7.31,5.69]],
     [[-.91,1.02],[4.67,5.71]]])assert(walk(points).every(v=>v===.133))
 // One end of the double driveway meets the sidewalk about 4 cm sooner.
 for(const [x,z] of [[5,5.76],[7.31,5.72]]){
  assert.deepEqual(walk([[x,z-.01],[x,z]]),[.133,.139])
 }
 const step=walk([[5.96,6.76],[5.96,5.54],[0,1.49],[0,.548]])
 assert.deepEqual([...new Set(step)],[.139,.133,.249])
 paving([[0,1,M.AGGREGATE],[3.126,2.032,M.AGGREGATE],[7.862,2.41,M.AGGREGATE],
  [4.339,5.67,M.AGGREGATE],[.014,.432,M.STONE]])
}

{
 const {paving,walk}=site(50950,[177,1442,222,1461],[7.885,7.885,8.137],11100)
 const path=[[.461,14.06],[.461,13.2],[.74,8.389],[0,3.257],[0,.508]]
 for(const offset of [-.351,0,.351]){
  const y=walk(path.map(([x,z])=>[x+offset,z]))
  assert.deepEqual([...new Set(y.map(h=>Math.round(h*1000)))],[139,144,305,466,628])
 }
 paving([[.46,12.91,M.AGGREGATE],[.72,8.38,M.AGGREGATE],[0,2.54,M.AGGREGATE],
  [.22,1.402,M.BRICKWALK],[.22,.942,M.BRICKWALK],[.727,.714,M.BRICKWALK]])
}

{
 const {place,walk,paving}=site(50945,[130,1409,166,1438],8.27,24500)
 const [side]=g.aprons.filter(c=>c[7]===50945&&c[1]<1411)
 assert(side&&Math.abs(side[0]-138)<.2&&side[4]>3.38)
 assert(g.occupied(149.228,1414.92,.18),'trunk missing on Churchill')
 assert(g.occupied(...place(10.598,-17.287),.25),'side gate missing')
 for(const z of [1411.87,1412.35,1412.97]){
  const y=follow(g,[[131.53,z],[162.61,z]])
  assert(y.every(h=>h===.139),'broken Churchill sidewalk at '+z)
 }
 for(const offset of [-.43,0,.43]){
  const path=[[-1.036,7.89],[-1.036,4.925],[-1.212,2.15],[-1.212,-1.196]]
  const y=walk(path.map(([x,z])=>[x+offset,z]))
  assert.deepEqual([...new Set(y.map(h=>Math.round(h*1000)))],[139,144,310,477,644,811])
 }
 // Pass between posts and siding across the full recessed porch.
 for(const direction of [-1,1]){
  const ends=[[-8.137,-.955],[5.736,-.955]]
  assert(walk(direction<0?ends.reverse():ends).every(h=>Math.abs(h-.811)<.001))
 }
 assert(g.inside(...place(-1.201,-1.932)),'walk through the front door')
 assert(g.occupied(...place(-5.71,.504),.26),'walk through the balustrade')
 assert(g.inside(...place(7.067,-.504)),'missing enclosed end of the porch')
 paving([[-1.099,5.647,M.BRICKWALK],[-1.157,2.704,M.BRICKWALK],
  [-1.212,1.232,M.BRICKWALK],[-1.167,.519,M.PLANK],[-1.171,-.771,M.PLANK],
  [9.065,-16.916,M.AGGREGATE]])
}

for(const [id,start,end,top,back] of [[50946,.5,-1.521,.249,-2.163],[67012,4.11,-.565,.6,-1.249]]){
 const f=facing(null,homes.get(id))
 const point=z=>{const [x,,y]=f.p(0,0,z);return [x,y]}
 const path=[point(start),point(end)]
 assert(follow(g,path).every(h=>Math.abs(h-top)<.001))
 assert(g.inside(...point(back)),'no back wall at the inset door of '+id)
}

{
 const {walk,place,paving}=site(50951,[179,1413,222,1443],[9.761,9.797,9.797],51000,['1501'])
 assert(!g.aprons.some(c=>c[7]===50951),'driveway through the front hedge')
 for(const offset of [-.352,0,.314]){
  const y=walk([13.27,10.517,1.43,-1.465].map(z=>[offset,z]))
  assert.deepEqual([...new Set(y.map(h=>Math.round(h*1000)))],[139,144,299,454])
 }
 assert(g.occupied(...place(1.167,10.517),.25),'missing gate post')
 assert(g.occupied(...place(-.821,9.63),.25),'open iron gate has no collision')
 assert(g.inside(...place(.08,-2.409)),'no front door')
 paving([[.17,4.725,M.STONE],[.22,9.785,M.STONE],[.17,1.041,M.STONE],[.174,.756,M.STONE],[11.86,2.06,M.STONE],[-12.22,.81,M.STONE],[.11,-1.013,M.STONE]])
 // The windows in the Churchill elevation face the hedge. Reversing
 // that frame used to leave them hanging in the middle of the lawn.
 const row=homes.get(50951),f=facing(null,row)
 for(const level of [0,1,2]){
  const b=new Batch()
  b.growth=[]
  building(b,row,level)
  let side=0
  for(let i=0;i<b.vi;i++)if(b.n[4*i+3]===M.WINDOW){
   const dx=b.v[i*5]-f.x,dz=b.v[i*5+2]-f.z
   const x=dx*f.u+dz*f.v,z=dz*f.u-dx*f.v
   if(x< -8.07){
    assert(z<-.47&&z> -9.28,'window off the Churchill elevation at '+[x,z])
    side++
   }
  }
  assert(side>=24,'missing side windows')
 }
}

{
 const {place,walk,paving}=site(50952,[213,1413,222,1436],[3.661,3.734,3.734],4100)
 const apron=g.aprons.find(c=>c[7]===50952)
 assert(apron&&Math.abs(apron[0]-217.239)<.1&&Math.abs(apron[1]-1410.074)<.1)
 assert(g.occupied(...place(.717,9.535),.27),'drive gate')
 for(const x of [-.41,.713,1.719]){
  const y=walk([[x,15.34],[x,10.151]])
  assert.deepEqual([...new Set(y)],[.139,.133])
 }
 paving([[.68,10.928,M.CONCRETE],[.24,13.49,M.CONCRETE]])
 for(const z of [1411.92,1412.46,1413]){
  assert(follow(g,[[183.27,z],[219.26,z]]).every(h=>h===.139),'sidewalk across garage at '+z)
 }
}

{
 const {walk,place,paving}=site(50934,[177,1457,241,1475],[7.016,7.137,7.137],17000)
 const joint=g.aprons.filter(c=>[c[7],c[9]].includes(50934))
 assert.equal(joint.length,1)
 assert(joint[0].includes(50950)&&Math.abs(joint[0][1]-1458.39)<.1)
 // Follow the strip next to the car, then the paved curve around
 // the young tree. Crossing the grass would hide a gap in the paving.
 const path=[[-2.456,13.208],[-2.45,10.134],[-2.497,8.403],[-2.184,7.305],[-1.856,6.42],[-1.556,5.847],[-1.065,4.724],[-0.151,3.177],[-0.151,-0.953]]
 for(const offset of [-.091,0,.091]){
  const y=walk(path.map(([x,z])=>[x+offset,z]),.184)
  assert.deepEqual([...new Set(y.map(h=>Math.round(h*1000)))],[139,130,144,327,502,678,854,1029,1205])
 }
 assert(g.inside(...place(-.151,-1.772)),'missing rear porch wall')
 assert(g.inside(...place(-4,8.2))&&g.occupied(...place(-3.12,8.2),.14),'missing driveway car')
 assert(g.occupied(...place(2.613,1.884),.26),'walk through the stone railing')
 paving([[-2.456,11.12,M.AGGREGATE],[-2.78,7.306,M.AGGREGATE],[-.19,3.61,M.AGGREGATE],
  [-.187,2.364,M.STONE],[-.094,1.697,M.STONE],[-.032,.38,M.STONE],[-.04,-.73,M.STONE]])
 for(const z of [-10,-1]){
  const y=walk([[-4.315,z],[-4.392,z-5]])
  assert(y.every(h=>h===.13),'broken driving strip toward the rear garage')
 }
}
